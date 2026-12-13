import {
  AdditiveBlending,
  Color,
  DepthTexture,
  HalfFloatType,
  LinearFilter,
  NoBlending,
  ShaderMaterial,
  Vector2,
  WebGLRenderTarget,
  type Camera,
  type PerspectiveCamera,
  type Scene,
  type Texture,
  type WebGLRenderer,
} from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";

/** How the picture is finished: like a camera and a grade, not a filter. */
export interface Look {
  exposure: number;
  /** How much the brightest light spills, and from what brightness. */
  bloom: number;
  threshold: number;
  /** Distance in focus, in metres, and the blur far from it, in device pixels. */
  focus: number;
  blur: number;
  vignette: number;
  grain: number;
  /** Display-space grade: shadows lifted toward `lift`, whites tinted by `gain`. */
  lift: Color;
  gain: Color;
  saturation: number;
  /** White balance: a multiply on the scene's light before tone mapping. */
  balance?: Color;
}

const NEUTRAL = new Color(1, 1, 1);

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const LEVELS = 5;

/**
 * Renders the scene into a multisampled HDR target, then finishes it in a few full-screen passes:
 * a mip-chain bloom, depth of field from the scene's own depth buffer, filmic tone mapping, a grade,
 * vignette and grain. Built by hand rather than with EffectComposer so the depth of field can read
 * the resolved depth of alpha-tested leaves, which an override depth material would draw as squares.
 */
export class Post {
  private target: WebGLRenderTarget;
  private mips: WebGLRenderTarget[] = [];
  private quad = new FullScreenQuad();
  private size = new Vector2();

  private bright = new ShaderMaterial({
    uniforms: { tInput: { value: null }, texel: { value: new Vector2() }, threshold: { value: 1 } },
    vertexShader,
    fragmentShader: /* glsl */ `
      uniform sampler2D tInput;
      uniform vec2 texel;
      uniform float threshold;
      varying vec2 vUv;
      void main() {
        vec3 c = 0.25 * (
          texture2D(tInput, vUv + texel * vec2(-1.0, -1.0)).rgb + texture2D(tInput, vUv + texel * vec2(1.0, -1.0)).rgb +
          texture2D(tInput, vUv + texel * vec2(-1.0, 1.0)).rgb + texture2D(tInput, vUv + texel * vec2(1.0, 1.0)).rgb);
        float peak = max(c.r, max(c.g, c.b));
        float knee = threshold * 0.5;
        float soft = clamp(peak - threshold + knee, 0.0, 2.0 * knee);
        soft = soft * soft / (4.0 * knee + 1e-4);
        gl_FragColor = vec4(c * max(soft, peak - threshold) / max(peak, 1e-4), 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false,
  });

  private down = new ShaderMaterial({
    uniforms: { tInput: { value: null }, texel: { value: new Vector2() } },
    vertexShader,
    fragmentShader: /* glsl */ `
      uniform sampler2D tInput;
      uniform vec2 texel;
      varying vec2 vUv;
      void main() {
        gl_FragColor = 0.25 * (
          texture2D(tInput, vUv + texel * vec2(-1.0, -1.0)) + texture2D(tInput, vUv + texel * vec2(1.0, -1.0)) +
          texture2D(tInput, vUv + texel * vec2(-1.0, 1.0)) + texture2D(tInput, vUv + texel * vec2(1.0, 1.0)));
      }
    `,
    depthTest: false,
    depthWrite: false,
  });

  private up = new ShaderMaterial({
    uniforms: { tInput: { value: null }, texel: { value: new Vector2() }, scatter: { value: 0.55 } },
    vertexShader,
    fragmentShader: /* glsl */ `
      uniform sampler2D tInput;
      uniform vec2 texel;
      uniform float scatter;
      varying vec2 vUv;
      void main() {
        vec4 s = texture2D(tInput, vUv) * 4.0;
        s += (texture2D(tInput, vUv + vec2(texel.x, 0.0)) + texture2D(tInput, vUv - vec2(texel.x, 0.0)) +
              texture2D(tInput, vUv + vec2(0.0, texel.y)) + texture2D(tInput, vUv - vec2(0.0, texel.y))) * 2.0;
        s += texture2D(tInput, vUv + texel) + texture2D(tInput, vUv - texel) +
             texture2D(tInput, vUv + vec2(texel.x, -texel.y)) + texture2D(tInput, vUv - vec2(texel.x, -texel.y));
        // Each coarser level adds less, so the glow stays close round the light.
        gl_FragColor = s / 16.0 * scatter;
      }
    `,
    blending: AdditiveBlending,
    depthTest: false,
    depthWrite: false,
  });

  private final = new ShaderMaterial({
    uniforms: {
      tColor: { value: null },
      tDepth: { value: null },
      tBloom: { value: null },
      texel: { value: new Vector2() },
      cameraNear: { value: 0.1 },
      cameraFar: { value: 1000 },
      focus: { value: 15 },
      blur: { value: 0 },
      bloom: { value: 0 },
      vignette: { value: 0 },
      grain: { value: 0 },
      seed: { value: 0 },
      lift: { value: new Color(0, 0, 0) },
      balance: { value: new Color(1, 1, 1) },
      gain: { value: new Color(1, 1, 1) },
      saturation: { value: 1 },
    },
    vertexShader,
    fragmentShader: /* glsl */ `
      #include <packing>
      uniform sampler2D tColor;
      uniform sampler2D tDepth;
      uniform sampler2D tBloom;
      uniform vec2 texel;
      uniform float cameraNear;
      uniform float cameraFar;
      uniform float focus;
      uniform float blur;
      uniform float bloom;
      uniform float vignette;
      uniform float grain;
      uniform float seed;
      uniform vec3 lift;
      uniform vec3 balance;
      uniform vec3 gain;
      uniform float saturation;
      varying vec2 vUv;

      float coc(vec2 uv) {
        float z = -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, cameraNear, cameraFar);
        return blur * min(abs(1.0 - focus / z), 1.5);
      }

      void main() {
        vec3 color = texture2D(tColor, vUv).rgb;
        float radius = coc(vUv);
        if (radius > 0.35) {
          // A disc of taps on a golden-angle spiral; each counts only as far as its own blur reaches,
          // so a sharp edge in front doesn't smear over what's behind it.
          vec3 sum = color;
          float weight = 1.0;
          for (int i = 0; i < 12; i++) {
            float r = sqrt((float(i) + 0.5) / 12.0) * radius;
            float a = float(i) * 2.39996;
            vec2 uv = vUv + vec2(cos(a), sin(a)) * r * texel;
            float w = smoothstep(r - 0.75, r + 0.25, coc(uv));
            sum += texture2D(tColor, uv).rgb * w;
            weight += w;
          }
          color = sum / weight;
        }
        color += texture2D(tBloom, vUv).rgb * bloom;
        color *= balance;

        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>

        vec3 c = gl_FragColor.rgb;
        c = c * gain + lift * (1.0 - c);
        float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(luma), c, saturation);
        vec2 q = (vUv - 0.5) * vec2(1.0, 0.62);
        c *= 1.0 - vignette * smoothstep(0.12, 0.62, dot(q, q) * 2.4);
        float n = fract(sin(dot(gl_FragCoord.xy + seed, vec2(12.9898, 78.233))) * 43758.5453);
        c += (n - 0.5) * grain * (1.0 - luma * 0.6);
        gl_FragColor = vec4(c, 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false,
  });

  constructor(samples: number) {
    this.target = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples, depthTexture: new DepthTexture(1, 1) });
    for (let i = 0; i < LEVELS; i++) {
      this.mips.push(new WebGLRenderTarget(1, 1, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false }));
    }
    this.up.blending = AdditiveBlending;
    this.down.blending = NoBlending;
    this.bright.blending = NoBlending;
  }

  /** In device pixels. */
  setSize(width: number, height: number): void {
    this.size.set(width, height);
    this.target.setSize(width, height);
    let w = width;
    let h = height;
    for (const mip of this.mips) {
      w = Math.max(1, Math.round(w / 2));
      h = Math.max(1, Math.round(h / 2));
      mip.setSize(w, h);
    }
  }

  render(renderer: WebGLRenderer, scene: Scene, camera: Camera, look: Look, seed: number): void {
    renderer.setRenderTarget(this.target);
    renderer.render(scene, camera);

    // Bloom: the bright parts, halved again and again, then added back up the chain.
    const bloom = look.bloom > 0;
    if (bloom) {
      this.bright.uniforms.threshold.value = look.threshold;
      this.pass(renderer, this.bright, this.mips[0], this.target.texture, this.size.x, this.size.y);
      for (let i = 1; i < LEVELS; i++) {
        this.pass(renderer, this.down, this.mips[i], this.mips[i - 1].texture, this.mips[i - 1].width, this.mips[i - 1].height);
      }
      for (let i = LEVELS - 1; i > 0; i--) {
        this.pass(renderer, this.up, this.mips[i - 1], this.mips[i].texture, this.mips[i].width, this.mips[i].height);
      }
    }

    const u = this.final.uniforms;
    const cam = camera as PerspectiveCamera;
    u.tColor.value = this.target.texture;
    u.tDepth.value = this.target.depthTexture;
    u.tBloom.value = this.mips[0].texture;
    u.texel.value.set(1 / this.size.x, 1 / this.size.y);
    u.cameraNear.value = cam.near;
    u.cameraFar.value = cam.far;
    u.focus.value = look.focus;
    u.blur.value = look.blur;
    u.bloom.value = bloom ? look.bloom : 0;
    u.vignette.value = look.vignette;
    u.grain.value = look.grain;
    u.seed.value = seed;
    u.lift.value.copy(look.lift);
    u.balance.value.copy(look.balance ?? NEUTRAL);
    u.gain.value.copy(look.gain);
    u.saturation.value = look.saturation;
    renderer.toneMappingExposure = look.exposure;
    renderer.setRenderTarget(null);
    this.quad.material = this.final;
    this.quad.render(renderer);
  }

  private pass(renderer: WebGLRenderer, material: ShaderMaterial, target: WebGLRenderTarget, input: Texture, width: number, height: number): void {
    material.uniforms.tInput.value = input;
    material.uniforms.texel.value.set(1 / width, 1 / height);
    this.quad.material = material;
    renderer.setRenderTarget(target);
    this.quad.render(renderer);
  }

  dispose(): void {
    this.target.depthTexture?.dispose();
    this.target.dispose();
    for (const mip of this.mips) mip.dispose();
    for (const m of [this.bright, this.down, this.up, this.final]) m.dispose();
    this.quad.dispose();
  }
}
