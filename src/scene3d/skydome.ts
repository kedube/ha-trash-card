import {
  AdditiveBlending,
  BackSide,
  CustomBlending,
  DstColorFactor,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  FloatType,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  ZeroFactor,
  type Texture,
  type WebGLRenderer,
} from "three";
import { Sky } from "three/addons/objects/Sky.js";
import { random } from "../scene/world";
import * as tex from "./textures";

/** What the weather does to the sky, under an overcast. */
export interface DeckState {
  /** 0 to 1: how much the deck of cloud hides the sky above it. */
  amount: number;
  /** 0 to 1: how dark its underside is: pale for snow, darker for rain, darkest in a thunderstorm. */
  dark: number;
  /** 0 to 1: how much rain hangs from it toward the horizon. */
  rain: number;
  /** The wind, in metres per second, three.js space: it drifts the cloud and leans the rain. */
  wind: Vector3;
}

/** What the sky is doing. */
export interface SkyState {
  /** Unit vector toward the sun (three.js space). */
  sun: Vector3;
  /** 0 by day, 1 in full night. */
  night: number;
  /** 0 to 1. */
  clouds: number;
  /** 0 to 1: how far the cloud has closed into a grey overcast. */
  overcast: number;
  /** Hazier air: 2 is clear, 10 is murky. */
  turbidity: number;
}

const domeVertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position.z = gl_Position.w;
  }
`;

/**
 * A deck of cloud over the whole sky, for an overcast: its underside lit by the light of the day,
 * which is the haze colour at the horizon, darker where the cloud is thick and paler where it thins,
 * fading into the haze toward the horizon. Rain hangs from it in streaked shafts, leaning with the
 * wind, and lightning lights it from inside, most around the strike.
 */
const deckFragment = /* glsl */ `
  uniform float amount;
  uniform float dark;
  uniform float rain;
  uniform float time;
  uniform vec2 drift;
  uniform float slant;
  uniform vec3 haze;
  uniform float flash;
  uniform vec2 strike;
  varying vec3 vDir;
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      s += a * noise(p);
      p = p * 2.03 + 17.1;
      a *= 0.5;
    }
    return s;
  }
  void main() {
    // No discard: it would stop the GPU skipping the pixels the scene already covers, most of them.
    vec3 d = normalize(vDir);
    float up = max(d.y, 0.0);
    // The cloud base as a ceiling overhead, so its billows shrink toward the horizon.
    vec2 p = d.xz / (up + 0.06) * 0.45 + drift * time;
    float n = fbm(p);
    float m = fbm(p * 2.6 + n * 1.7 - drift * time * 0.5);
    float thick = smoothstep(0.4, 0.74, 0.62 * n + 0.55 * m);
    vec3 c = haze * mix(1.1, 1.0 - dark * 0.85, thick);
    c = mix(c, haze, (1.0 - smoothstep(0.0, 0.14, up)) * 0.45);
    // Shafts of rain under the cloud, streaked, down to the horizon.
    float az = atan(d.x, -d.z);
    float column = fbm(vec2(az * 7.0 + up * slant, 4.0 + time * 0.012));
    float shaft = rain * smoothstep(0.42, 0.66, column) * (1.0 - smoothstep(0.24, 0.36, up));
    float streak = 0.65 + 0.35 * noise(vec2((az + up * slant * 0.14) * 300.0, up * 8.0));
    c = mix(c, haze * (1.0 - dark * 0.75), shaft * streak * 0.9);
    // Lightning, lighting the cloud from inside.
    float near = exp(-pow(length(vec2(az - strike.x, up - strike.y)) * 4.0, 2.0));
    float bright = dot(haze, vec3(0.2126, 0.7152, 0.0722));
    c += vec3(0.82, 0.86, 1.0) * flash * (0.3 + 0.9 * near) * (0.6 + thick) * max(bright, 0.01) * 1.4;
    gl_FragColor = vec4(c, amount);
  }
`;

/** A lightning bolt: its strokes, each with a faint, wide glow, far off behind everything but the sky. */
const boltVertex = /* glsl */ `
  attribute float glow;
  varying float vGlow;
  void main() {
    vGlow = glow;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position.z = gl_Position.w * 0.99999;
  }
`;
const boltFragment = /* glsl */ `
  uniform float strength;
  uniform float level;
  varying float vGlow;
  void main() {
    gl_FragColor = vec4(vec3(0.9, 0.93, 1.0) * vGlow * strength * level, 1.0);
  }
`;

/**
 * The sky: Preetham's daylight model with its drifting clouds, a night dome added over it as the
 * sun goes down, stars and the moon. Also lights the scene: the sky is rendered into an environment
 * map, and its colour at the horizon becomes the haze colour so distant woods fade into it.
 */
export class SkyDome {
  readonly group = new Group();
  private sky = new Sky();
  private dome: Mesh<SphereGeometry, ShaderMaterial>;
  private stars: Points<BufferGeometry, ShaderMaterial>;
  private moon: Sprite;
  private deck: Mesh<SphereGeometry, ShaderMaterial>;
  private bolt: Mesh<BufferGeometry, ShaderMaterial>;
  private envScene = new Scene();
  private envGround: Mesh<PlaneGeometry, MeshBasicMaterial>;
  /** Multiplies everything in the lighting scene by a colour, to take the blue out of the skylight. */
  private envFilter: Mesh<SphereGeometry, MeshBasicMaterial>;
  /** How much of the filter each of its vertices takes, by direction. */
  private filterWeight: number[] = [];
  private probe = new WebGLRenderTarget(8, 8, { type: FloatType, depthBuffer: false });
  private probeCamera = new PerspectiveCamera(8, 1, 0.1, 10);
  /** Looks the way the front of the house faces, up a little, to see the sky and ground lighting it. */
  private frontCamera = new PerspectiveCamera(120, 1, 0.1, 1000);
  private env?: WebGLRenderTarget;
  private moonTexture = tex.moon();

  constructor() {
    this.sky.scale.setScalar(4500);
    this.sky.renderOrder = -3;
    const u = this.sky.material.uniforms;
    u.rayleigh.value = 1.6;
    u.mieCoefficient.value = 0.004;
    u.mieDirectionalG.value = 0.82;
    u.cloudScale.value = 0.00016;
    u.cloudSpeed.value = 0.00005;
    u.cloudDensity.value = 0.5;
    u.cloudElevation.value = 0.55;

    this.dome = new Mesh(
      new SphereGeometry(4000, 32, 16),
      new ShaderMaterial({
        uniforms: {
          strength: { value: 0 },
          zenith: { value: new Color("#06102a") },
          horizon: { value: new Color("#1d2a4c") },
          glow: { value: new Color("#3a3446") },
        },
        vertexShader: domeVertex,
        fragmentShader: /* glsl */ `
          uniform float strength;
          uniform vec3 zenith;
          uniform vec3 horizon;
          uniform vec3 glow;
          varying vec3 vDir;
          void main() {
            float h = max(normalize(vDir).y, 0.0);
            vec3 c = mix(horizon, zenith, pow(h, 0.5)) + glow * exp(-h * 14.0);
            gl_FragColor = vec4(c * strength, 1.0);
          }
        `,
        side: BackSide,
        blending: AdditiveBlending,
        depthWrite: false,
        fog: false,
      }),
    );
    this.dome.renderOrder = -2;

    // Stars across the upper sky, fading into the haze at the horizon.
    const r = random(4242);
    const positions: number[] = [];
    const sizes: number[] = [];
    const phases: number[] = [];
    while (positions.length < 1400 * 3) {
      const y = r();
      if (y < 0.03) continue;
      const a = r() * Math.PI * 2;
      const w = Math.sqrt(1 - y * y);
      positions.push(Math.cos(a) * w * 3500, y * 3500, Math.sin(a) * w * 3500);
      const bright = Math.pow(r(), 6);
      sizes.push(0.9 + bright * 1.5);
      phases.push(r() * Math.PI * 2);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    g.setAttribute("size", new Float32BufferAttribute(sizes, 1));
    g.setAttribute("phase", new Float32BufferAttribute(phases, 1));
    this.stars = new Points(
      g,
      new ShaderMaterial({
        uniforms: { strength: { value: 0 }, time: { value: 0 }, scale: { value: 1 } },
        vertexShader: /* glsl */ `
          attribute float size;
          attribute float phase;
          uniform float strength;
          uniform float time;
          uniform float scale;
          varying float vAlpha;
          void main() {
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            gl_Position.z = gl_Position.w * 0.99999;
            gl_PointSize = size * scale;
            float haze = smoothstep(0.02, 0.3, normalize(position).y);
            vAlpha = strength * haze * (0.72 + 0.28 * sin(time * (1.3 + fract(phase) * 1.7) + phase)) * (size - 0.5);
          }
        `,
        fragmentShader: /* glsl */ `
          varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - 0.5) * 2.0;
            float a = exp(-d * d * 5.0) * vAlpha;
            gl_FragColor = vec4(vec3(1.0, 0.96, 0.9) * a * 1.6, 1.0);
          }
        `,
        blending: AdditiveBlending,
        depthWrite: false,
        transparent: true,
        fog: false,
      }),
    );
    this.stars.frustumCulled = false;

    this.moon = new Sprite(new SpriteMaterial({ map: this.moonTexture, depthWrite: false, fog: false, transparent: true }));
    this.moon.position.copy(MOON).multiplyScalar(3400);
    this.moon.scale.setScalar(200);
    this.moon.material.color.setScalar(1.15);

    // The deck goes over the stars and the moon, and under the rain and snow, which don't mark the
    // depth buffer: it draws only where nothing else has.
    this.stars.renderOrder = -1.6;
    this.moon.renderOrder = -1.5;
    this.deck = new Mesh(
      new SphereGeometry(3800, 48, 24),
      new ShaderMaterial({
        uniforms: {
          amount: { value: 0 },
          dark: { value: 0 },
          rain: { value: 0 },
          time: { value: 0 },
          drift: { value: new Vector2() },
          slant: { value: 0 },
          haze: { value: new Color() },
          flash: { value: 0 },
          strike: { value: new Vector2() },
        },
        vertexShader: domeVertex,
        fragmentShader: deckFragment,
        side: BackSide,
        transparent: true,
        depthWrite: false,
        fog: false,
      }),
    );
    this.deck.renderOrder = -1;
    this.deck.visible = false;
    this.bolt = new Mesh(
      new BufferGeometry(),
      new ShaderMaterial({
        uniforms: { strength: { value: 0 }, level: { value: 5 } },
        vertexShader: boltVertex,
        fragmentShader: boltFragment,
        blending: AdditiveBlending,
        transparent: true,
        depthWrite: false,
        fog: false,
      }),
    );
    this.bolt.renderOrder = -0.5;
    this.bolt.frustumCulled = false;
    this.bolt.visible = false;

    this.group.add(this.sky, this.dome, this.stars, this.moon, this.deck, this.bolt);

    // The environment sees the sky and a ground below it, as a surface outdoors would.
    this.envGround = new Mesh(new PlaneGeometry(400, 400), new MeshBasicMaterial({ color: "#000" }));
    this.envGround.rotation.x = -Math.PI / 2;
    this.envGround.position.y = -3;
    // The filter works only on the low sky and the ground in front of the house, where its front
    // gets its light; overhead, the roofs and the road keep the blue that balances the sun on them.
    const filterShape = new SphereGeometry(900, 24, 12);
    const position = filterShape.getAttribute("position");
    const dir = new Vector3();
    for (let i = 0; i < position.count; i++) {
      dir.fromBufferAttribute(position, i).normalize();
      this.filterWeight.push(MathUtils.smoothstep(dir.z, -0.1, 0.55) * (1 - MathUtils.smoothstep(dir.y, 0.3, 0.8)));
    }
    filterShape.setAttribute("color", new Float32BufferAttribute(new Float32Array(position.count * 3).fill(1), 3));
    this.envFilter = new Mesh(
      filterShape,
      new MeshBasicMaterial({
        vertexColors: true,
        side: BackSide,
        blending: CustomBlending,
        blendSrc: DstColorFactor,
        blendDst: ZeroFactor,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
        fog: false,
      }),
    );
    this.envFilter.renderOrder = 10;
    this.envFilter.visible = false;
    this.envScene.add(new Mesh(this.sky.geometry, this.sky.material), new Mesh(this.dome.geometry, this.dome.material), this.envGround, this.envFilter);
    this.probeCamera.lookAt(0, 0.026, -1);
    this.frontCamera.lookAt(0, 0.45, 1);
  }

  set(state: SkyState): void {
    const u = this.sky.material.uniforms;
    u.sunPosition.value.copy(state.sun);
    u.turbidity.value = state.turbidity;
    u.cloudCoverage.value = state.clouds;
    u.cloudDensity.value = 0.5 + state.overcast * 0.9;
    u.showSunDisc.value = state.overcast < 0.6 ? 1 : 0;
    this.dome.material.uniforms.strength.value = state.night * (1 - state.overcast * 0.35);
    this.stars.material.uniforms.strength.value = Math.max(0, state.night * 1.25 - 0.25) * (1 - state.clouds * 0.7) * (1 - state.overcast);
    this.stars.visible = state.night > 0.2 && state.overcast < 0.95;
    this.moon.visible = state.night > 0.35 && state.overcast < 0.7;
    (this.moon.material as SpriteMaterial).opacity = Math.min(1, (state.night - 0.35) * 3);
  }

  /**
   * The weather in the sky: the deck of cloud, the rain under it and the wind on both. haze is the
   * colour of the sky at the horizon, from bake, which lights the deck.
   */
  setDeck(state: DeckState, haze: Color): void {
    const u = this.deck.material.uniforms;
    u.amount.value = state.amount;
    u.dark.value = state.dark;
    u.rain.value = state.rain;
    u.haze.value.copy(haze);
    // Cloud a kilometre up, drifting with the wind; rain leaning with it across the picture.
    u.drift.value.set(state.wind.x, state.wind.z).multiplyScalar(0.0012);
    u.slant.value = MathUtils.clamp(state.wind.x * 0.6, -8, 8);
    this.deck.visible = state.amount > 0.01;
    // The bolt outshines the sky by day as well as by night.
    this.bolt.material.uniforms.level.value = Math.max(5, (haze.r * 0.2126 + haze.g * 0.7152 + haze.b * 0.0722) * 40);
    this.sky.material.uniforms.cloudSpeed.value = 0.00005 * (1 + state.wind.length() / 5);
  }

  /** A new lightning bolt, somewhere in the sky over the house, from the cloud down past the trees. */
  newBolt(): void {
    const r = Math.random;
    const R = 3000;
    const at = (az: number, el: number) => new Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).multiplyScalar(R);
    const positions: number[] = [];
    const glow: number[] = [];
    const segment = (a: [number, number], b: [number, number], width: number, strength: number) => {
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = (-(b[1] - a[1]) / len) * width * 0.5;
      const ny = ((b[0] - a[0]) / len) * width * 0.5;
      const q = [at(a[0] + nx, a[1] + ny), at(a[0] - nx, a[1] - ny), at(b[0] - nx, b[1] - ny), at(b[0] + nx, b[1] + ny)];
      for (const i of [0, 1, 2, 0, 2, 3]) {
        positions.push(q[i].x, q[i].y, q[i].z);
        glow.push(strength);
      }
    };
    const stroke = (az: number, el: number, end: number, steps: number, width: number, strength: number) => {
      let a: [number, number] = [az, el];
      const step = (el - end) / steps;
      for (let i = 0; i < steps; i++) {
        const b: [number, number] = [a[0] + (r() - 0.5) * step * 2.2, a[1] - step * (0.5 + r() * 0.9)];
        segment(a, b, width * 5, strength * 0.12);
        segment(a, b, width, strength);
        if (width > 0.0012 && r() < 0.14) stroke(b[0], b[1], b[1] - (el - end) * (0.2 + r() * 0.2), 6, width * 0.55, strength * 0.55);
        a = b;
      }
    };
    // Over the house, clear of the street sign and the info button in the corners.
    const az = MathUtils.degToRad(-30 + r() * 48);
    stroke(az, 0.3, -0.02, 18, 0.0018, 1);
    this.bolt.geometry.dispose();
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    g.setAttribute("glow", new Float32BufferAttribute(glow, 1));
    this.bolt.geometry = g;
    this.deck.material.uniforms.strike.value.set(az, 0.24);
  }

  /** How bright the lightning is now, 0 when there is none: the bolt and the cloud it lights. */
  strike(flash: number): void {
    this.deck.material.uniforms.flash.value = flash;
    this.bolt.material.uniforms.strength.value = Math.min(1, flash);
    this.bolt.visible = flash > 0.03 && this.bolt.geometry.getAttribute("position") !== undefined;
  }

  /** Moves the clouds and twinkles the stars. */
  tick(seconds: number): void {
    this.sky.material.uniforms.time.value = seconds;
    this.stars.material.uniforms.time.value = seconds;
    this.deck.material.uniforms.time.value = seconds;
  }

  setPixelRatio(ratio: number): void {
    this.stars.material.uniforms.scale.value = ratio;
  }

  /**
   * Renders the sky into a new environment map for lighting. Returns the colour of the sky just above
   * the horizon, straight ahead, for the haze, and the average of the sky and ground the front of the
   * house faces, after neutral has been applied, for the white balance.
   *
   * neutral, 0 to 1, takes that much of the colour cast out of the light the front of the house gets.
   * A clear sky's light is deep blue away from the sun, and a wall in its shade would turn blue with
   * it; outdoors, light bounced off the sunlit ground and the houses around takes much of that out.
   * The sky as seen keeps its colour: only the lighting changes.
   */
  bake(renderer: WebGLRenderer, pmrem: PMREMGenerator, ground: Color, neutral = 0): { environment: Texture; horizon: Color; front: Color } {
    // The sun itself lights the scene as a directional light: left in the environment too, its disc
    // would light everything facing it a second time, and orange when it is low.
    const disc = this.sky.material.uniforms.showSunDisc;
    disc.value = 0;
    this.envFilter.visible = false;
    this.envGround.visible = false;
    const horizon = this.average(renderer, this.probeCamera);
    this.envGround.material.color.copy(horizon).multiply(ground);
    this.envGround.visible = true;
    const seen = this.average(renderer, this.frontCamera);
    const luma = seen.r * 0.2126 + seen.g * 0.7152 + seen.b * 0.0722;
    const filter = (c: number) => MathUtils.clamp(luma / Math.max(c, 1e-5), 0.4, 2.5);
    const tint = new Color(filter(seen.r), filter(seen.g), filter(seen.b));
    const colors = this.envFilter.geometry.getAttribute("color");
    this.filterWeight.forEach((w, i) => {
      const k = w * neutral;
      colors.setXYZ(i, MathUtils.lerp(1, tint.r, k), MathUtils.lerp(1, tint.g, k), MathUtils.lerp(1, tint.b, k));
    });
    colors.needsUpdate = true;
    this.envFilter.visible = neutral > 0;
    const front = neutral > 0 ? this.average(renderer, this.frontCamera) : seen;
    this.env?.dispose();
    this.env = pmrem.fromScene(this.envScene, 0.02, 0.1, 1000);
    disc.value = 1;
    return { environment: this.env.texture, horizon, front };
  }

  /** The average colour of the lighting scene, seen through camera. */
  private average(renderer: WebGLRenderer, camera: PerspectiveCamera): Color {
    renderer.setRenderTarget(this.probe);
    renderer.render(this.envScene, camera);
    const pixels = new Float32Array(8 * 8 * 4);
    renderer.readRenderTargetPixels(this.probe, 0, 0, 8, 8, pixels);
    renderer.setRenderTarget(null);
    const c = new Color(0, 0, 0);
    for (let i = 0; i < 64; i++) c.r += pixels[i * 4] / 64, c.g += pixels[i * 4 + 1] / 64, c.b += pixels[i * 4 + 2] / 64;
    return c;
  }

  dispose(): void {
    this.sky.geometry.dispose();
    this.sky.material.dispose();
    this.dome.geometry.dispose();
    this.dome.material.dispose();
    this.stars.geometry.dispose();
    this.stars.material.dispose();
    (this.moon.material as SpriteMaterial).dispose();
    this.moonTexture.dispose();
    this.deck.geometry.dispose();
    this.deck.material.dispose();
    this.bolt.geometry.dispose();
    this.bolt.material.dispose();
    this.envGround.geometry.dispose();
    this.envGround.material.dispose();
    this.envFilter.geometry.dispose();
    this.envFilter.material.dispose();
    this.probe.dispose();
    this.env?.dispose();
  }
}

/** Where the moon hangs: up and a little left of straight ahead, as in the drawn scene. */
const MOON = new Vector3(-26 / 336, 75 / 336, -1).normalize();
