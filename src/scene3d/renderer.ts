import {
  AgXToneMapping,
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  FogExp2,
  Group,
  MathUtils,
  Mesh,
  Object3D,
  PCFShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SpotLight,
  Vector3,
  WebGLRenderer,
} from "three";
import type { Stream } from "../config";
import { WIDTH, spots, walkRoute } from "../scene/actors";
import type { SceneState } from "../scene/index";
import { SKIES } from "../scene/palette";
import { CAMERA_X, CURB_SPOT, EYE, FOCAL, HORIZON_X, LAMP, LAMP_LIGHT_Y, SCENE_HEIGHT, SCENE_WIDTH, TRUCK_FRONT_X, type Sky } from "../scene/world";
import type { SunPosition } from "../sky";
import { cloudDarkness, type Weather } from "../weather";
import { v } from "./build";
import { Post, type Look } from "./post";
import { Precipitation } from "./precip";
import { WHEEL_RADIUS, prop, truck, type Prop, type Truck } from "./props";
import { SkyDome } from "./skydome";
import * as tex from "./textures";
import { PORCH_LIGHT, buildWorld, contactMaterial, disposeObject, type World } from "./world";

export interface View3D extends SceneState {
  sun: SunPosition;
}

/**
 * The compass bearing the camera looks along: across the street at the house, north-northeast. Then
 * the sun rakes across the front from the right in the morning, from behind at noon, and from the
 * left toward evening, so there are always shadows to give things shape.
 */
const HEADING = 25;
const DEG = Math.PI / 180;

/** A unit vector toward something at this elevation and compass azimuth, in three.js space. */
function toward(elevation: number, azimuth: number): Vector3 {
  const b = (azimuth - HEADING) * DEG;
  const e = elevation * DEG;
  return new Vector3(Math.cos(e) * Math.sin(b), Math.sin(e), -Math.cos(e) * Math.cos(b));
}

/** Moonlight comes from behind the camera, over the left shoulder. */
const MOONLIGHT = toward(38, HEADING + 205);
/** The sun's colour once it is well up. */
const HIGH_SUN = new Color("#fff3e2");
/** The sunlight the white balance treats as white: a touch cooler than the high sun. */
const WHITE_SUN = new Color("#fff6ea");

/** A light breeze from the southwest, for when there's no weather entity to say otherwise. */
const BREEZE = { wind: 1.3, windFrom: 235 };

/** How overcast the sky is, 0 to 1: nothing until about half the sky is cloud. */
const overcastOf = (clouds: number) => smooth(0.5, 0.95, clouds);

const smooth = (a: number, b: number, x: number) => {
  const t = MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Exposure here is a nudge on top of the automatic exposure, which follows the sky's brightness.
const LOOKS: Record<Sky, Look> = {
  day: { exposure: 1, bloom: 0.04, threshold: 3, focus: 16, blur: 1.4, vignette: 0.2, grain: 0.018, lift: new Color(0, 0.004, 0.012), gain: new Color(1, 1, 1), saturation: 1.02 },
  dawn: { exposure: 0.9, bloom: 0.12, threshold: 1.6, focus: 16, blur: 1.4, vignette: 0.26, grain: 0.022, lift: new Color(0.02, 0.012, 0.035), gain: new Color(1.02, 0.97, 0.96), saturation: 0.95 },
  dusk: { exposure: 0.9, bloom: 0.12, threshold: 1.8, focus: 16, blur: 1.4, vignette: 0.26, grain: 0.022, lift: new Color(0.025, 0.012, 0.03), gain: new Color(1.04, 0.96, 0.92), saturation: 0.96 },
  night: { exposure: 1, bloom: 0.16, threshold: 1.4, focus: 16, blur: 1.4, vignette: 0.3, grain: 0.03, lift: new Color(0.006, 0.012, 0.03), gain: new Color(0.92, 0.97, 1.08), saturation: 0.78 },
};

const TRUCK_LANE = 10.55;
/**
 * The truck's front bumper on pickup morning (see TRUCK_FRONT_X). Seen from a little ahead, the
 * cab's front face shows too, reaching further right than the drawn truck's side view: it stops
 * 1.1 m further back, so it ends in the same place, beside the garage.
 */
const TRUCK_WAIT = TRUCK_FRONT_X - 1.1;
const TRUCK_CYCLE = 36;

interface Placed {
  key: string;
  prop: Prop;
  /** The soft shadow it stands in. */
  shade: Mesh;
  /** Stands on the spot and turns to face the way it's going. */
  holder: Group;
  /** Tips a cart back onto its wheels while it's wheeled out. */
  tilt: Group;
  move?: { curve: CatmullRomCurve3; start: number; duration: number };
  lid: number;
}

/**
 * The street scene in WebGL: the same place and camera as the drawn scene, lit by the real sun for
 * the time and place, with soft shadows, a sky that's right for the hour, and a filmic finish.
 * Draws only when something changes or moves, and not at all while it's off screen.
 */
export class Scene3D {
  readonly canvas: HTMLCanvasElement;
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(1, SCENE_WIDTH / SCENE_HEIGHT, 0.3, 6000);
  private post: Post;
  private pmrem: PMREMGenerator;
  private sky = new SkyDome();
  private sun = new DirectionalLight("#ffffff", 0);
  private lamp = new SpotLight("#ffc98a", 0, 0, 1.2, 0.75, 2);
  private porch = new PointLight("#ffc98a", 0, 0, 2);
  private beam = new SpotLight("#fff1d6", 0, 60, 0.42, 0.5, 2);
  private work = new PointLight("#fff4e0", 0, 14, 2);
  private contact = tex.contact();
  private precip = new Precipitation();
  private world?: { key: string; world: World };
  /** The wind now, in metres per second, in three.js space. */
  private wind = new Vector3();
  private wetness = 0;
  /** When lightning next strikes, in scene seconds, during a thunderstorm. */
  private nextFlash = 0;
  private lastFlash = -10;
  private placed: Placed[] = [];
  private itemsKey = "";
  private atCurb?: boolean;
  private truck?: Truck;
  /** When the truck's round began: it waits for the containers to get to the curb first. */
  private truckStart = 0;
  private view?: View3D;
  private lighting = "";
  private look: Look = LOOKS.day;
  /** What a camera's meter would set for this sky. */
  private exposure = 1;
  private balance = new Color(1, 1, 1);
  private ready = false;
  private onScreen = true;
  private disposed = false;
  private raf = 0;
  private dirty = true;
  private lastDraw = 0;
  private start = performance.now();
  private resize: ResizeObserver;
  private intersect?: IntersectionObserver;

  /** Throws when WebGL 2 isn't available. `onLost` is called if the GPU drops the context later. */
  constructor(private host: HTMLElement, private onLost: () => void) {
    this.renderer = new WebGLRenderer({ antialias: false, alpha: false, powerPreference: "high-performance" });
    this.canvas = this.renderer.domElement;
    if (!this.renderer.capabilities.isWebGL2) throw new Error("WebGL 2 is needed.");
    this.renderer.toneMapping = AgXToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.post = new Post(4);
    this.pmrem = new PMREMGenerator(this.renderer);

    this.camera.position.set(CAMERA_X, EYE, 0);
    this.scene.add(this.camera, this.sky.group);
    this.scene.fog = new FogExp2("#b8c6d4", 0.0045);

    const sun = this.sun;
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.025;
    sun.shadow.radius = 2.5;
    Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 160 });
    sun.target.position.copy(v(-1, 0, 22));
    this.scene.add(sun, sun.target);

    this.lamp.position.copy(v(LAMP.x, LAMP_LIGHT_Y, LAMP.z));
    this.lamp.target.position.copy(v(LAMP.x + 0.4, 0, LAMP.z + 0.6));
    this.lamp.castShadow = true;
    this.lamp.shadow.mapSize.set(512, 512);
    this.lamp.shadow.bias = -0.0008;
    this.lamp.shadow.radius = 3;
    this.lamp.target.position.copy(v(CURB_SPOT.x, 0, CURB_SPOT.z + 0.3));
    this.porch.position.copy(PORCH_LIGHT);
    // Lights stay in the scene even when off, so switching them never recompiles a shader.
    this.scene.add(this.lamp, this.lamp.target, this.porch, this.beam, this.beam.target, this.work, this.precip.group);

    this.canvas.addEventListener("webglcontextlost", this.onContextLost);
    host.appendChild(this.canvas);
    this.resize = new ResizeObserver(() => this.fit());
    this.resize.observe(host);
    if ("IntersectionObserver" in window) {
      this.intersect = new IntersectionObserver((entries) => {
        this.onScreen = entries[entries.length - 1].isIntersecting;
        if (this.onScreen) this.invalidate();
      });
      this.intersect.observe(host);
    }
    document.addEventListener("visibilitychange", this.invalidate);
    this.fit();
  }

  update(view: View3D): void {
    const previous = this.view;
    this.view = view;
    const now = this.seconds();

    // Snow that's falling outside winter whitens the ground: a different world to build.
    const snowing = (view.weather?.snow ?? 0) >= 0.3 && view.season !== "winter";
    const worldKey = `${view.season}|${snowing}`;
    if (this.world?.key !== worldKey) {
      if (this.world) {
        this.scene.remove(this.world.world.group);
        disposeObject(this.world.world.group);
      }
      this.world = { key: worldKey, world: buildWorld(view.season, snowing) };
      this.scene.add(this.world.world.group);
      this.lighting = "";
      this.ready = false;
    }

    this.light(view);
    this.items(view, now, previous);
    this.setTruck(view.phase === "morning", now + (this.placed.some((p) => p.move) ? 4.5 : 0));
    const look = LOOKS[view.sky];
    this.look = { ...look, exposure: look.exposure * this.exposure, balance: this.balance };
    this.dirty = true;
    this.renderer.shadowMap.needsUpdate = true;

    if (!this.ready) {
      // Compile every shader off the main thread where the browser can, before the first frame.
      this.renderer
        .compileAsync(this.scene, this.camera)
        .catch(() => undefined)
        .then(() => {
          this.ready = true;
          this.invalidate();
        });
    } else {
      this.invalidate();
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.resize.disconnect();
    this.intersect?.disconnect();
    document.removeEventListener("visibilitychange", this.invalidate);
    this.canvas.removeEventListener("webglcontextlost", this.onContextLost);
    if (this.world) disposeObject(this.world.world.group);
    for (const p of this.placed) disposeObject(p.holder);
    if (this.truck) disposeObject(this.truck.root);
    this.contact.dispose();
    this.precip.dispose();
    this.sky.dispose();
    this.post.dispose();
    this.pmrem.dispose();
    this.renderer.dispose();
    // Free the context now rather than whenever the page is collected: browsers allow only a few.
    this.renderer.forceContextLoss();
    this.canvas.remove();
  }

  // ---------- Light ----------

  private light(view: View3D): void {
    const { elevation, azimuth } = view.sun;
    const season = view.season;
    const weather: Weather | undefined = view.weather;
    const key = `${elevation.toFixed(1)}|${azimuth.toFixed(1)}|${view.sky}|${season}|${JSON.stringify(weather ?? "")}|${this.world?.key}`;
    if (key === this.lighting) return;
    this.lighting = key;

    const sunDir = toward(elevation, azimuth);
    const night = smooth(-1.5, -11, elevation);
    // Without a weather entity, a fair day for the season.
    const clouds = weather?.clouds ?? (season === "winter" ? 0.42 : season === "summer" ? 0.28 : 0.36);
    const grey = overcastOf(clouds);
    const rain = weather?.rain ?? 0;
    const snow = weather?.snow ?? 0;
    const fogged = weather?.fog ?? 0;
    const turbidity = (season === "summer" ? 4 : 2.6) + grey * 5 + fogged * 4;
    this.sky.set({ sun: sunDir, night, clouds, overcast: grey, turbidity });
    const { wind, windFrom } = weather ?? BREEZE;
    this.wind.copy(toward(0, windFrom + 180)).setY(0).normalize().multiplyScalar(wind);

    const ground = new Color(season === "winter" ? "#c9cfd6" : season === "autumn" ? "#6d5a3a" : "#4a5a32").multiplyScalar(0.45);
    // By day, take most of the blue out of the skylight on the house (see SkyDome.bake).
    const daylight = smooth(3, 16, elevation);
    const { environment, horizon, front: facing } = this.sky.bake(this.renderer, this.pmrem, ground, 0.8 * daylight);
    // Meter off the sky, but only partly: dusk should still look darker than noon.
    const brightness = Math.max(0.004, horizon.r * 0.2126 + horizon.g * 0.7152 + horizon.b * 0.0722);
    // Snow on the ground fools a meter the other way: hold it down a little so the snow keeps its shape.
    const snowCover = season === "winter" || this.world?.key.endsWith("|true") ? 0.8 : 1;
    this.exposure = MathUtils.clamp((0.8 * snowCover) / Math.pow(brightness, 0.72), 0.2, 5);

    // Direct sun runs about five times the skylight, as it does outdoors. Under the horizon the
    // moon takes over the shadows.
    const up = smooth(-0.5, 7, elevation);
    // The sun turns orange only near the horizon: by 20° up it is close to white.
    const warm = smooth(0, 20, elevation);
    if (up > 0) {
      this.sun.position.copy(sunDir).multiplyScalar(80).add(this.sun.target.position);
      this.sun.color.set("#ff9b54").lerp(HIGH_SUN, warm);
      // Under a full overcast the sun is a bright patch behind the cloud: soft, faint shadows.
      this.sun.intensity = 5.4 * Math.max(brightness, 0.08) * up * (1 - Math.min(clouds, 0.5) * 0.3) * (1 - grey * 0.86);
    } else {
      this.sun.position.copy(MOONLIGHT).multiplyScalar(80).add(this.sun.target.position);
      this.sun.color.set("#90a8d8");
      this.sun.intensity = 0.05 * night * (1 - grey * 0.9);
    }
    this.sun.shadow.radius = 2.5 + grey * 9;

    // White balance, as a phone camera would set it, on the light falling on the front of the house:
    // the sun on it, if it reaches it, and the sky and ground in front of it. The bake has already
    // taken most of the blue out of the skylight, so this mostly cools a low sun's orange where it
    // lights the front. The sun's colour is measured against a near-white sunlight, so midday changes
    // little. Dawn, dusk and night keep their colour.
    const front = new Vector3(0, 0, 1);
    const direct = up > 0 ? (Math.max(0, sunDir.dot(front)) * this.sun.intensity) / Math.PI : 0;
    // A wall sees half sky and half the darker ground below it.
    const skyLuma = 0.55 * (facing.r * 0.2126 + facing.g * 0.7152 + facing.b * 0.0722);
    const falling = new Color(
      (direct * this.sun.color.r) / WHITE_SUN.r + skyLuma,
      (direct * this.sun.color.g) / WHITE_SUN.g + skyLuma,
      (direct * this.sun.color.b) / WHITE_SUN.b + skyLuma,
    );
    const luma = falling.r * 0.2126 + falling.g * 0.7152 + falling.b * 0.0722;
    const correct = (c: number) => MathUtils.lerp(1, MathUtils.clamp(luma / Math.max(c, 1e-4), 0.6, 1.6), daylight);
    this.balance.setRGB(correct(falling.r), correct(falling.g), correct(falling.b));
    // And its exposure: with the front in shade, a camera metering the house opens up, so the shaded
    // front reads as a white house in shade rather than a dim grey one.
    const shaded = MathUtils.clamp(Math.sqrt(0.8 / Math.max(luma / brightness, 1e-3)), 1, 1.5);
    this.exposure *= MathUtils.lerp(1, shaded, daylight);
    this.scene.environment = environment;
    this.scene.environmentIntensity = 1;
    this.world?.world.sky(environment);
    const fog = this.scene.fog as FogExp2;
    // Under heavy cloud the air goes grey with it, so the far trees fade into the cloud behind them.
    const dark = cloudDarkness(weather);
    fog.color.copy(horizon).multiplyScalar(1 - dark * 0.3 * grey);
    fog.density = (season === "winter" ? 0.0036 : 0.0042) * (1 + night * 0.3 + grey * 0.5 + rain * 1.6 + snow * 2.4) + fogged * 0.028;

    // The overcast as a deck of cloud, darker the harder it rains, with rain hanging from it, and
    // paler for snow and fog, lit by the air around it (see SkyDome.setDeck).
    this.sky.setDeck({ amount: grey, dark, rain: Math.min(1, rain + snow * 0.4), wind: this.wind }, fog.color);

    // Rain and snow, lit like the air around them; wet ground while it rains.
    this.precip.set(rain, snow, this.wind, horizon);
    this.wetness = Math.min(1, rain * 1.4 + (rain > 0 ? 0.2 : 0));
    this.world?.world.wet(this.wetness);

    // House lights, the street lamp and the porch lantern: on from dusk to dawn.
    const lit = SKIES[view.sky].lights;
    const w = this.world?.world.lights;
    if (w) {
      w.windows.emissiveIntensity = lit ? 0.5 : 0;
      w.lamp.emissiveIntensity = lit ? 4 : 0;
      w.lamp.opacity = lit ? 1 : 0.35;
      w.porch.emissiveIntensity = lit ? 3 : 0;
      for (const door of w.sideDoor) door.emissiveIntensity = lit ? 0.04 : 0;
    }
    this.lamp.intensity = lit ? 7 : 0;
    this.porch.intensity = lit ? 1.6 : 0;
    this.renderer.shadowMap.needsUpdate = true;
  }

  // ---------- Containers ----------

  private items(view: View3D, now: number, previous: View3D | undefined): void {
    const key = view.items.map((s: Stream) => `${s.kind}:${s.color}:${s.symbol}`).join("|");
    const atCurb = view.atCurb;
    if (key !== this.itemsKey) {
      for (const p of this.placed) {
        this.scene.remove(p.holder);
        disposeObject(p.holder);
      }
      this.placed = view.items.map((stream, i) => {
        const made = prop(stream, i + 1);
        const holder = new Group();
        const tilt = new Group();
        // Tip about the axle, at the back of the cart.
        tilt.position.set(0, 0.15, -0.3);
        made.root.position.set(0, -0.15, 0.3);
        tilt.add(made.root);
        const shade = new Mesh(new PlaneGeometry(WIDTH[stream.kind] * 1.5, 1.15), contactMaterial(this.contact, 0.6));
        shade.rotation.x = -Math.PI / 2;
        shade.position.y = 0.012;
        shade.renderOrder = 1;
        holder.add(tilt, shade);
        this.scene.add(holder);
        return { key: `${i}`, prop: made, shade, holder, tilt, lid: 0 };
      });
      this.itemsKey = key;
      this.atCurb = undefined;
    }

    const targets = spots(view.items, atCurb);
    const moving = this.atCurb !== undefined && this.atCurb !== atCurb && view.animate && previous !== undefined;
    const from = spots(view.items, !atCurb);
    const route = walkRoute().map(([x, y, z]) => v(x, y, z));
    if (!atCurb) route.reverse();
    this.placed.forEach((p, i) => {
      const to = targets[i];
      if (moving) {
        const a = from[i];
        // From its own spot onto the shared path, and off it to its own spot.
        const points = [v(a.x, a.y, a.z), ...route.slice(1, -1), v(to.x, to.y, to.z)];
        const curve = new CatmullRomCurve3(points, false, "centripetal");
        p.move = { curve, start: now + i * 0.55, duration: 2.4 + curve.getLength() * 0.12 };
      } else if (!p.move) {
        p.holder.position.copy(v(to.x, to.y, to.z));
        p.holder.rotation.set(0, 0, 0);
        p.tilt.rotation.set(0, 0, 0);
      }
    });
    this.atCurb = atCurb;

    const collected = view.phase === "collected";
    for (const p of this.placed) {
      if (p.prop.load) p.prop.load.visible = !collected;
      // Bags go with the truck, shadow and all.
      p.shade.visible = !(collected && p.prop.kind === "bags");
      if (!view.animate) p.lid = lidOpen(view) ? 1 : 0;
    }
  }

  /** Moves the containers along; true while any is still on its way or its lid is still swinging. */
  private advanceItems(now: number): boolean {
    let busy = false;
    const open = this.view ? lidOpen(this.view) : false;
    for (const p of this.placed) {
      const m = p.move;
      if (m) {
        const k = MathUtils.clamp((now - m.start) / m.duration, 0, 1);
        const e = ease(k);
        const at = m.curve.getPointAt(e);
        const along = m.curve.getTangentAt(e);
        // Wheeled backward, handle first, then turned to face the street again.
        const settle = Math.min(1, k / 0.14, (1 - k) / 0.14);
        const heading = Math.atan2(-along.x, -along.z);
        p.holder.position.copy(at);
        p.holder.rotation.y = lerpAngle(0, heading, smooth(0, 1, settle));
        if (p.prop.kind === "cart") p.tilt.rotation.x = -0.5 * smooth(0, 1, settle);
        else p.holder.position.y += Math.abs(Math.sin(k * Math.PI * 7)) * 0.025 * settle;
        if (k >= 1) p.move = undefined;
        else busy = true;
      }
      const lidTarget = open ? 1 : 0;
      if (p.lid !== lidTarget) {
        p.lid = Math.abs(lidTarget - p.lid) < 0.02 ? lidTarget : p.lid + (lidTarget - p.lid) * 0.12;
        busy = true;
      }
      if (p.prop.lid) p.prop.lid.rotation.x = -1.95 * ease(p.lid);
    }
    return busy;
  }

  // ---------- The truck ----------

  private setTruck(present: boolean, start: number): void {
    if (present && !this.truck) {
      this.truckStart = start;
      this.truck = truck();
      const t = this.truck;
      // The model heads toward -x; mirrored, it heads right with its detailed side still toward us.
      t.root.scale.x = -1;
      t.root.position.copy(v(TRUCK_WAIT, 0, TRUCK_LANE));
      this.beam.position.set(0, 0, 0);
      t.headlight.add(this.beam);
      t.worklight.add(this.work);
      this.work.position.set(0, 0, 0);
      const aim = new Object3D();
      aim.position.set(-14, -1.1, 0);
      t.headlight.add(aim);
      this.beam.target = aim;
      this.scene.add(t.root);
    } else if (!present && this.truck) {
      this.scene.add(this.beam, this.work);
      this.beam.intensity = 0;
      this.work.intensity = 0;
      this.scene.remove(this.truck.root);
      disposeObject(this.truck.root);
      this.truck = undefined;
    }
  }

  /** Drives in from the left, stops at the neighbour's with its beacons going, drives on past. */
  private advanceTruck(now: number): void {
    const t = this.truck;
    if (!t || !this.view) return;
    const dark = this.view.sky !== "day";
    let x = TRUCK_WAIT;
    let working = true;
    if (this.view.animate) {
      const since = now - this.truckStart;
      const p = since < 0 ? 0.95 : (since % TRUCK_CYCLE) / TRUCK_CYCLE;
      if (p < 0.22) x = MathUtils.lerp(-26, TRUCK_WAIT, 1 - Math.pow(1 - p / 0.22, 3));
      else if (p < 0.7) x = TRUCK_WAIT;
      else if (p < 0.92) x = MathUtils.lerp(TRUCK_WAIT, 48, Math.pow((p - 0.7) / 0.22, 2.2));
      else x = -60;
      working = p >= 0.18 && p < 0.72;
    }
    t.root.position.x = x;
    t.root.visible = x > -40 && x < 47;
    // Mirrored, so the wheels turn the other way in the model's own space.
    for (const wheel of t.wheels) wheel.rotation.z = x / WHEEL_RADIUS;
    const flash = this.view.animate ? (Math.sin(now * Math.PI * 3) > 0.2 ? 1 : 0.08) : 1;
    // Lamps are set against the exposure, so they read as bright without blowing out.
    const k = 1 / Math.max(this.exposure, 0.5);
    t.beacons.emissiveIntensity = working ? (dark ? 3 * k : 6) * flash : 0;
    t.lamps.emissiveIntensity = dark ? 4 * k : 1.2;
    t.tails.emissiveIntensity = dark ? 2 * k : 0.5;
    this.beam.intensity = dark && t.root.visible ? 30 : 0;
    this.work.intensity = dark && t.root.visible ? 9 : 0;
  }

  // ---------- Drawing ----------

  private seconds(): number {
    return (performance.now() - this.start) / 1000;
  }

  private invalidate = (): void => {
    if (!this.raf && !this.disposed) this.raf = requestAnimationFrame(this.tick);
  };

  private tick = (time: number): void => {
    this.raf = 0;
    if (!this.ready || this.disposed || !this.onScreen || document.hidden || !this.view) return;
    const animate = this.view.animate;
    const open = lidOpen(this.view);
    const busy = this.placed.some((p) => p.move || p.lid !== (open ? 1 : 0));
    // Falling rain and snow and lightning need a smooth frame rate; drifting clouds don't.
    const weather = this.view.weather;
    const lively = this.precip.active || !!weather?.lightning;
    const moving = busy || (animate && (!!this.truck || lively));
    const interval = moving ? 1000 / 30 : animate ? 1000 / 15 : 0;
    if (!this.dirty && interval && time - this.lastDraw < interval - 2) {
      this.raf = requestAnimationFrame(this.tick);
      return;
    }
    this.lastDraw = time;
    this.dirty = false;

    const now = this.seconds();
    const stillBusy = this.advanceItems(now);
    this.advanceTruck(now);
    if (moving || stillBusy) this.renderer.shadowMap.needsUpdate = true;
    const t = animate ? now : 0;
    this.sky.tick(t);
    this.precip.tick(animate ? now : 2.7);
    this.post.render(this.renderer, this.scene, this.camera, this.lightning(now, animate), animate ? now % 97 : 0);
    if (this.canvas.style.opacity !== "1") this.canvas.style.opacity = "1";

    if (animate || stillBusy) this.raf = requestAnimationFrame(this.tick);
  };

  /** The look for this frame, brightened for a moment when lightning strikes. */
  private lightning(now: number, animate: boolean): Look {
    if (!animate || !this.view?.weather?.lightning) {
      this.sky.strike(0);
      return this.look;
    }
    if (now >= this.nextFlash) {
      this.lastFlash = now;
      this.nextFlash = now + 5 + Math.random() * 11;
      this.sky.newBolt();
    }
    const since = now - this.lastFlash;
    // A strike, and a fainter second stroke a moment later; the bolt shows in the sky for both.
    const flash = since < 0 ? 0 : Math.exp(-since * 16) + (since > 0.13 ? 0.6 * Math.exp(-(since - 0.13) * 20) : 0);
    this.sky.strike(since < 0.35 ? Math.max(flash, since < 0.22 ? 0.5 : 0) : 0);
    return flash < 0.01 ? this.look : { ...this.look, exposure: this.look.exposure * (1 + flash * 2.6) };
  }

  /** Matches the drawn scene's framing: the 480 × 210 picture covers the box, cropped if it must. */
  private fit(): void {
    const width = Math.max(1, this.host.clientWidth);
    const height = Math.max(1, this.host.clientHeight);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(width, height, false);
    const scale = Math.max(width / SCENE_WIDTH, height / SCENE_HEIGHT);
    this.camera.fov = (2 * Math.atan(height / scale / 2 / FOCAL)) / DEG;
    this.camera.aspect = width / height;
    // The same lens shift as the drawn scene: the camera faces the main house, the picture is centred on the whole house.
    this.camera.filmOffset = (-(HORIZON_X - SCENE_WIDTH / 2) * this.camera.getFilmWidth()) / FOCAL;
    this.camera.updateProjectionMatrix();
    this.post.setSize(Math.round(width * ratio), Math.round(height * ratio));
    this.sky.setPixelRatio(ratio);
    this.precip.setScale((height * ratio) / (2 * Math.tan((this.camera.fov * DEG) / 2)));
    this.dirty = true;
    this.invalidate();
  }

  private onContextLost = (e: Event): void => {
    e.preventDefault();
    if (!this.disposed) this.onLost();
  };
}

/** Lids hang open on the emptied bins at the curb after pickup. */
function lidOpen(view: View3D): boolean {
  return view.phase === "collected" && view.atCurb;
}

function lerpAngle(a: number, b: number, t: number): number {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}
