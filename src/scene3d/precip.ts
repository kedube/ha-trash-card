import { BufferGeometry, Color, Float32BufferAttribute, Group, LineSegments, Points, ShaderMaterial, Vector3 } from "three";
import { random } from "../scene/world";
import { v } from "./build";

/** How high the falling volume reaches, and the drops' speeds in metres per second. */
const HEIGHT = 14;
const RAIN_SPEED = 8.5;
const SNOW_SPEED = 1.1;

/**
 * Rain and snow, falling through the part of the street the camera sees. Every drop and flake is
 * placed once; where it is at any moment is worked out on the GPU from the time, so nothing is
 * updated per frame. `amount` thins them out without rebuilding anything.
 */
export class Precipitation {
  readonly group = new Group();
  private rain: LineSegments<BufferGeometry, ShaderMaterial>;
  private snow: Points<BufferGeometry, ShaderMaterial>;
  private wind = new Vector3();

  constructor() {
    const r = random(2024);
    // Spread through the view: wider with distance, thicker close to the camera.
    const spot = () => {
      const z = 2.5 + Math.pow(r(), 1.3) * 36;
      const x = (r() * 2 - 1) * (z * 0.78 + 4);
      return v(x, r() * HEIGHT, z);
    };

    const drops = 9000;
    const pos: number[] = [];
    const end: number[] = [];
    const threshold: number[] = [];
    for (let i = 0; i < drops; i++) {
      const p = spot();
      const t = r();
      for (const e of [0, 1]) {
        pos.push(p.x, p.y, p.z);
        end.push(e);
        threshold.push(t);
      }
    }
    const rain = new BufferGeometry();
    rain.setAttribute("position", new Float32BufferAttribute(pos, 3));
    rain.setAttribute("end", new Float32BufferAttribute(end, 1));
    rain.setAttribute("threshold", new Float32BufferAttribute(threshold, 1));
    this.rain = new LineSegments(rain, new ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        velocity: { value: new Vector3(0, -RAIN_SPEED, 0) },
        amount: { value: 0 },
        color: { value: new Color(1, 1, 1) },
        opacity: { value: 0.3 },
      },
      vertexShader: /* glsl */ `
        uniform float time;
        uniform vec3 velocity;
        uniform float amount;
        attribute float end;
        attribute float threshold;
        varying float vAlpha;
        ${FALL}
        void main() {
          if (threshold > amount) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vAlpha = 0.0; return; }
          vec3 p = fall(position, velocity, time);
          // A streak, as a camera's shutter would draw it.
          p -= velocity * 0.035 * end;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float d = -mv.z;
          vAlpha = smoothstep(1.2, 4.0, d) * (1.0 - smoothstep(22.0, 40.0, d)) * (1.0 - end * 0.75);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 color;
        uniform float opacity;
        varying float vAlpha;
        void main() { gl_FragColor = vec4(color, vAlpha * opacity); }
      `,
      transparent: true,
      depthWrite: false,
    }));

    const flakes = 7000;
    const fpos: number[] = [];
    const fthreshold: number[] = [];
    const phase: number[] = [];
    for (let i = 0; i < flakes; i++) {
      const p = spot();
      fpos.push(p.x, p.y, p.z);
      fthreshold.push(r());
      phase.push(r());
    }
    const snow = new BufferGeometry();
    snow.setAttribute("position", new Float32BufferAttribute(fpos, 3));
    snow.setAttribute("threshold", new Float32BufferAttribute(fthreshold, 1));
    snow.setAttribute("phase", new Float32BufferAttribute(phase, 1));
    this.snow = new Points(snow, new ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        velocity: { value: new Vector3(0, -SNOW_SPEED, 0) },
        amount: { value: 0 },
        color: { value: new Color(1, 1, 1) },
        scale: { value: 500 },
      },
      vertexShader: /* glsl */ `
        uniform float time;
        uniform vec3 velocity;
        uniform float amount;
        uniform float scale;
        attribute float threshold;
        attribute float phase;
        varying float vAlpha;
        ${FALL}
        void main() {
          if (threshold > amount) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vAlpha = 0.0; return; }
          vec3 p = fall(position, velocity, time);
          // Flakes wander as they fall.
          p.x += sin(time * (0.9 + phase) + phase * 6.28) * 0.3;
          p.z += cos(time * (0.7 + phase * 0.6) + phase * 9.0) * 0.22;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float d = -mv.z;
          gl_PointSize = max(1.3, (0.03 + phase * 0.025) * scale / d);
          vAlpha = smoothstep(0.8, 2.5, d) * (1.0 - smoothstep(26.0, 42.0, d));
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 color;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = smoothstep(1.0, 0.35, d) * vAlpha;
          gl_FragColor = vec4(color, a * 0.9);
        }
      `,
      transparent: true,
      depthWrite: false,
    }));

    for (const o of [this.rain, this.snow]) {
      o.frustumCulled = false;
      o.renderOrder = 2;
      o.visible = false;
      this.group.add(o);
    }
  }

  /** How hard it's raining and snowing, 0 to 1; the wind in metres per second; and how bright the air is. */
  set(rain: number, snow: number, wind: Vector3, light: Color): void {
    this.wind.copy(wind);
    const r = this.rain.material.uniforms;
    r.amount.value = rain;
    r.velocity.value.set(wind.x * 0.6, -RAIN_SPEED, wind.z * 0.6);
    r.color.value.copy(light).multiplyScalar(1.25);
    this.rain.visible = rain > 0;
    const s = this.snow.material.uniforms;
    s.amount.value = snow;
    s.velocity.value.set(wind.x * 0.5, -SNOW_SPEED, wind.z * 0.5);
    s.color.value.copy(light).multiplyScalar(1.6);
    this.snow.visible = snow > 0;
  }

  get active(): boolean {
    return this.rain.visible || this.snow.visible;
  }

  tick(seconds: number): void {
    this.rain.material.uniforms.time.value = seconds;
    this.snow.material.uniforms.time.value = seconds;
  }

  /** Pixels across that one metre at one metre away covers, for sizing flakes. */
  setScale(scale: number): void {
    this.snow.material.uniforms.scale.value = scale;
  }

  dispose(): void {
    for (const o of [this.rain, this.snow]) {
      o.geometry.dispose();
      o.material.dispose();
    }
  }
}

/**
 * Where something falling at `velocity` is at `time`: it starts at the top of the volume and loops
 * back there when it reaches the ground, offset by its own height so they don't fall in step.
 */
const FALL = /* glsl */ `
  vec3 fall(vec3 seed, vec3 velocity, float time) {
    float speed = -velocity.y;
    float period = ${HEIGHT.toFixed(1)} / speed;
    float t = mod(time + seed.y / speed, period);
    // Start upwind by half a fall, so the wind carries them across the view rather than out of it.
    vec3 start = vec3(seed.x, ${HEIGHT.toFixed(1)} - 0.5, seed.z) - vec3(velocity.x, 0.0, velocity.z) * period * 0.5;
    return start + velocity * t;
  }
`;
