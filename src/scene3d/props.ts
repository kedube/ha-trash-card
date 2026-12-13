import {
  BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  Shape,
  SphereGeometry,
  Vector2,
  type Material,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { Stream } from "../config";
import { random } from "../scene/world";
import * as tex from "./textures";

// Containers and the truck, modelled in metres at their real sizes. A container's origin is the
// middle of its footprint on the ground; its front (local +z) faces the street.

/** A container in the scene, with the parts that move. */
export interface Prop {
  kind: Stream["kind"];
  root: Group;
  /** The cart's lid, hinged at the back: rotate on x to open it. */
  lid?: Object3D;
  /** What's taken away on pickup: the bags themselves, or what's in the crate. */
  load?: Object3D;
}

function decal(symbol: Stream["symbol"]) {
  if (symbol === "none") return undefined;
  return symbol === "recycle" ? tex.recycleDecal() : tex.leafDecal();
}

function shadowed<T extends Object3D>(o: T): T {
  o.traverse((c) => {
    c.castShadow = true;
    c.receiveShadow = true;
  });
  return o;
}

/**
 * A tapered tube with rounded corners, open at both ends: the walls of a cart or a crate.
 * `bottom` and `top` are [width, depth]; squareness 2 is an ellipse, higher is boxier.
 */
function roundedFrustum(bottom: [number, number], top: [number, number], height: number, squareness = 5, segments = 56): BufferGeometry {
  // The seam goes at the back, out of sight.
  const g = new CylinderGeometry(1, 1, 1, segments, 6, true, Math.PI, Math.PI * 2);
  const p = g.getAttribute("position");
  const e = 2 / squareness;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + 0.5;
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const c = Math.cos(a);
    const s = Math.sin(a);
    const w = (bottom[0] + (top[0] - bottom[0]) * t) / 2;
    const d = (bottom[1] + (top[1] - bottom[1]) * t) / 2;
    p.setXYZ(i, w * Math.sign(c) * Math.abs(c) ** e, t * height, d * Math.sign(s) * Math.abs(s) ** e);
  }
  g.computeVertexNormals();
  return g;
}

function mesh(geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0): Mesh {
  const m = new Mesh(geometry, material);
  m.position.set(x, y, z);
  return m;
}

/** Molded plastic: a little sheen, never glossy. */
const plastic = (color: string, roughness = 0.55) =>
  new MeshPhysicalMaterial({ color, roughness, clearcoat: 0.18, clearcoatRoughness: 0.55 });

const rubber = () => new MeshStandardMaterial({ color: "#1b1c1e", roughness: 0.92 });

export function prop(stream: Stream, seed: number): Prop {
  switch (stream.kind) {
    case "bags":
      return bags(stream, seed);
    case "crate":
      return crate(stream, seed);
    default:
      return cart(stream);
  }
}

// ---------- Wheeled cart ----------

const CART = { bottom: [0.56, 0.64] as [number, number], top: [0.7, 0.8] as [number, number], height: 0.96, lift: 0.05 };

/** A 96-gallon wheeled cart: tapered body, hinged lid, two wheels and a handle at the back. */
function cart(stream: Stream): Prop {
  const root = new Group();
  const body = plastic(stream.color);
  body.side = DoubleSide;
  const dark = plastic(`#${new Color(stream.color).multiplyScalar(0.55).getHexString()}`, 0.6);
  const { bottom, top, height, lift } = CART;

  root.add(mesh(roundedFrustum(bottom, top, height), body, 0, lift));
  // The thick lip round the top, where the truck's arms grab it.
  const lip = roundedFrustum([top[0] + 0.012, top[1] + 0.012], [top[0] + 0.035, top[1] + 0.03], 0.075);
  root.add(mesh(lip, body, 0, lift + height - 0.075));
  // Inside, dark where the light doesn't reach.
  const floor = new Mesh(new PlaneGeometry(bottom[0] - 0.04, bottom[1] - 0.04), new MeshStandardMaterial({ color: "#151617", roughness: 1 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = lift + 0.03;
  root.add(floor);
  // Molded feet at the front it rests on.
  root.add(mesh(new RoundedBoxGeometry(0.34, 0.06, 0.08, 2, 0.02), dark, 0, 0.03, bottom[1] / 2 - 0.08));

  // Wheels and axle at the back.
  const tire = rubber();
  const hub = new MeshStandardMaterial({ color: "#5d6266", roughness: 0.5, metalness: 0.2 });
  const wheelZ = -bottom[1] / 2 + 0.02;
  for (const side of [-1, 1]) {
    const wheel = new Group();
    const t = new CylinderGeometry(0.15, 0.15, 0.065, 28);
    t.rotateZ(Math.PI / 2);
    wheel.add(mesh(t, tire));
    const h = new CylinderGeometry(0.085, 0.085, 0.07, 20);
    h.rotateZ(Math.PI / 2);
    wheel.add(mesh(h, hub));
    wheel.position.set(side * (bottom[0] / 2 + 0.035), 0.15, wheelZ);
    root.add(wheel);
  }
  const axle = new CylinderGeometry(0.014, 0.014, bottom[0] + 0.12, 8);
  axle.rotateZ(Math.PI / 2);
  root.add(mesh(axle, new MeshStandardMaterial({ color: "#8a8f93", roughness: 0.35, metalness: 0.9 }), 0, 0.15, wheelZ));
  // The wheel housings molded into the back corners.
  root.add(mesh(new RoundedBoxGeometry(bottom[0] + 0.03, 0.24, 0.16, 2, 0.04), body, 0, 0.17, wheelZ + 0.02));

  // Handle across the back, under the hinge.
  const handleZ = -top[1] / 2 - 0.06;
  const bar = new CylinderGeometry(0.019, 0.019, 0.5, 12);
  bar.rotateZ(Math.PI / 2);
  root.add(mesh(bar, dark, 0, lift + height - 0.05, handleZ));
  for (const side of [-1, 1]) root.add(mesh(new RoundedBoxGeometry(0.04, 0.05, 0.09, 2, 0.012), dark, side * 0.23, lift + height - 0.05, handleZ + 0.035));

  // Lid, hinged along the back edge.
  const lid = new Group();
  lid.position.set(0, lift + height + 0.005, -top[1] / 2 - 0.02);
  const slab = new RoundedBoxGeometry(top[0] + 0.07, 0.05, top[1] + 0.07, 3, 0.02);
  lid.add(mesh(slab, body, 0, 0.022, top[1] / 2 + 0.035));
  lid.add(mesh(new RoundedBoxGeometry(top[0] + 0.07, 0.07, 0.03, 2, 0.012), body, 0, -0.008, top[1] + 0.058));
  // A recessed grip along the front of the lid.
  lid.add(mesh(new RoundedBoxGeometry(0.26, 0.015, 0.05, 2, 0.006), dark, 0, 0.05, top[1] + 0.02));
  root.add(lid);

  const map = decal(stream.symbol);
  if (map) {
    const y = 0.56;
    const lean = Math.atan2((top[1] - bottom[1]) / 2, height);
    const depth = (bottom[1] + ((top[1] - bottom[1]) * (y - lift)) / height) / 2;
    const sticker = new Mesh(
      new PlaneGeometry(0.26, 0.26),
      new MeshStandardMaterial({ map, transparent: true, opacity: 0.88, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
    );
    sticker.position.set(0, y, depth + 0.004);
    sticker.rotation.x = lean;
    root.add(sticker);
  }
  return { kind: "cart", root: shadowed(root), lid };
}

// ---------- Bags ----------

/** A simple smooth 3D noise, for crumpling plastic. */
function noise3(seed: number) {
  const hash = (x: number, y: number, z: number) => {
    let h = (x * 374761393 + y * 668265263 + z * 2147483647 + seed * 144665) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };
  const s = (t: number) => t * t * (3 - 2 * t);
  return (x: number, y: number, z: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const zi = Math.floor(z);
    const u = s(x - xi);
    const v = s(y - yi);
    const w = s(z - zi);
    const l = (a: number, b: number, t: number) => a + (b - a) * t;
    const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz);
    return l(
      l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v),
      l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v),
      w,
    ) * 2 - 1;
  };
}

/** One full, tied bag: slumped at the bottom, gathered to a neck, creased toward the knot. */
function bagGeometry(height: number, width: number, seed: number): BufferGeometry {
  const profile: Array<[number, number]> = [
    [0.001, 0], [0.2, 0.004], [0.33, 0.03], [0.4, 0.1], [0.42, 0.22], [0.41, 0.36], [0.37, 0.5],
    [0.29, 0.63], [0.19, 0.73], [0.09, 0.8], [0.045, 0.84], [0.04, 0.89], [0.05, 0.93], [0.001, 0.95],
  ];
  const g = new LatheGeometry(profile.map(([r, y]) => new Vector2(r, y)), 56);
  const p = g.getAttribute("position");
  const n = noise3(seed);
  const r = random(seed);
  const lean = (r() - 0.5) * 0.12;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const radius = Math.hypot(x, z);
    if (radius < 1e-4) {
      p.setXYZ(i, lean * y * height, y * height, 0);
      continue;
    }
    const a = Math.atan2(z, x);
    const body = Math.min(1, Math.max(0, (0.86 - y) / 0.2));
    // Lumps of whatever's inside, and creases running up to the knot.
    const lumps = n(x * 3.2, y * 3.2, z * 3.2) * 0.05 + n(x * 7, y * 7, z * 7) * 0.018;
    const neckward = Math.min(1, Math.max(0, (y - 0.42) / 0.4));
    const creases = Math.sin(a * 11 + n(x * 4, y * 2, z * 4) * 3) * 0.022 * neckward * body;
    const k = 1 + (lumps * body + creases) / Math.max(0.12, radius);
    p.setXYZ(i, (x * k * width) / 0.84 + lean * y * height, y * height, ((z * k * width) / 0.84) * 0.82);
  }
  g.computeVertexNormals();
  return g;
}

function bag(material: Material, height: number, width: number, seed: number): Group {
  const group = new Group();
  group.add(new Mesh(bagGeometry(height, width, seed), material));
  // The two ears of the knot.
  for (const side of [-1, 1]) {
    const ear = new SphereGeometry(0.05, 12, 8);
    ear.scale(1.5, 0.55, 0.5);
    const m = new Mesh(ear, material);
    m.position.set(side * 0.055, height * 0.965, 0);
    m.rotation.z = side * 0.55;
    group.add(m);
  }
  return group;
}

/** Two tied bags, a big one and a smaller one leaning on it. */
function bags(stream: Stream, seed: number): Prop {
  const root = new Group();
  const load = new Group();
  const material = new MeshPhysicalMaterial({ color: stream.color, roughness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.28, sheen: 0.4, sheenRoughness: 0.4, sheenColor: new Color(stream.color).lerp(new Color("#ffffff"), 0.3) });
  const big = bag(material, 0.68, 0.5, seed * 7 + 1);
  big.position.set(-0.12, 0, 0.02);
  big.rotation.y = 0.4;
  const small = bag(material, 0.58, 0.44, seed * 7 + 2);
  small.position.set(0.2, 0, -0.06);
  small.rotation.set(0, -0.7, -0.06);
  load.add(big, small);
  root.add(load);
  return { kind: "bags", root: shadowed(root), load };
}

// ---------- Crate ----------

/** An open recycling crate with bottles, cans and paper in it. */
function crate(stream: Stream, seed: number): Prop {
  const root = new Group();
  const body = plastic(stream.color, 0.5);
  body.side = DoubleSide;
  const bottom: [number, number] = [0.54, 0.36];
  const top: [number, number] = [0.62, 0.42];
  const height = 0.36;
  root.add(mesh(roundedFrustum(bottom, top, height, 9), body));
  root.add(mesh(roundedFrustum([top[0] + 0.01, top[1] + 0.01], [top[0] + 0.03, top[1] + 0.025], 0.04, 9), body, 0, height - 0.04));
  const floor = new Mesh(new PlaneGeometry(bottom[0] - 0.03, bottom[1] - 0.03), body);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.02;
  root.add(floor);
  // Hand holds in the ends.
  const hole = new MeshStandardMaterial({ color: "#0d0e0f", roughness: 1 });
  for (const side of [-1, 1]) {
    const h = new Mesh(new RoundedBoxGeometry(0.02, 0.045, 0.15, 2, 0.01), hole);
    h.position.set(side * (top[0] / 2 - 0.004), height - 0.07, 0);
    root.add(h);
  }
  const map = decal(stream.symbol);
  if (map) {
    const sticker = new Mesh(new PlaneGeometry(0.16, 0.16), new MeshStandardMaterial({ map, transparent: true, opacity: 0.88, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    sticker.position.set(0, 0.17, (bottom[1] + (top[1] - bottom[1]) * 0.47) / 2 + 0.004);
    sticker.rotation.x = Math.atan2((top[1] - bottom[1]) / 2, height);
    root.add(sticker);
  }

  const load = new Group();
  const r = random(seed * 13 + 5);
  const glass = new MeshPhysicalMaterial({ color: "#2f6b3a", roughness: 0.08, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.9 });
  const clear = new MeshPhysicalMaterial({ color: "#c9d6d2", roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.55 });
  const tin = new MeshStandardMaterial({ color: "#c3c7cb", roughness: 0.28, metalness: 1 });
  const painted = new MeshStandardMaterial({ color: "#b0302a", roughness: 0.35, metalness: 0.6 });
  const paper = new MeshStandardMaterial({ color: "#e4e0d6", roughness: 0.95 });
  const card = new MeshStandardMaterial({ color: "#b48a5a", roughness: 0.95 });
  const bottle = (material: Material, x: number, z: number, tilt: number, turn: number) => {
    const b = new Group();
    b.add(mesh(new CylinderGeometry(0.036, 0.036, 0.2, 18), material, 0, 0.1));
    b.add(mesh(new CylinderGeometry(0.014, 0.036, 0.06, 18), material, 0, 0.23));
    b.add(mesh(new CylinderGeometry(0.014, 0.014, 0.05, 12), material, 0, 0.285));
    b.position.set(x, 0.02, z);
    b.rotation.set(tilt, turn, tilt * 0.6);
    load.add(b);
  };
  bottle(glass, -0.17, -0.05, 0.25, 0.3);
  bottle(clear, -0.06, 0.07, -0.18, 1.2);
  for (const [x, z, material] of [[0.08, -0.08, tin], [0.15, 0.05, painted], [0.21, -0.07, tin]] as const) {
    const can = mesh(new CylinderGeometry(0.033, 0.033, 0.122, 18), material, x, 0.08 + r() * 0.06, z);
    can.rotation.set((r() - 0.5) * 0.8, 0, (r() - 0.5) * 0.8);
    load.add(can);
  }
  const news = mesh(new RoundedBoxGeometry(0.3, 0.03, 0.22, 1, 0.008), paper, 0.02, 0.3, 0.02);
  news.rotation.set(0.25, 0.2, -0.18);
  load.add(news);
  const box = mesh(new RoundedBoxGeometry(0.2, 0.28, 0.03, 1, 0.005), card, 0.18, 0.2, -0.12);
  box.rotation.set(-0.1, 0.1, 0.25);
  load.add(box);
  root.add(load);
  return { kind: "crate", root: shadowed(root), load };
}

// ---------- The truck ----------

/** The truck and the parts the renderer drives. */
export interface Truck {
  root: Group;
  wheels: Object3D[];
  /** Amber beacons, flashed while it works. */
  beacons: MeshStandardMaterial;
  /** Headlights and tail lights, on in the dark. */
  lamps: MeshStandardMaterial;
  tails: MeshStandardMaterial;
  /** Where the headlight beam starts, in the truck's own space. */
  headlight: Object3D;
  /** The work light over the hopper, which lights the containers as they're tipped. */
  worklight: Object3D;
}

const TRUCK_LENGTH = 9.4;
export const WHEEL_RADIUS = 0.52;

/**
 * A rear-loading refuse truck with a low-entry cab, heading toward -x. Its origin is on the ground
 * under the middle of the front bumper; its length runs back along +x.
 */
export function truck(): Truck {
  const root = new Group();
  const white = new MeshPhysicalMaterial({ color: "#e9ebeb", roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 });
  const green = new MeshPhysicalMaterial({ color: "#2c5638", roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.3 });
  const black = new MeshStandardMaterial({ color: "#16181a", roughness: 0.7 });
  const steel = new MeshStandardMaterial({ color: "#a7adb2", roughness: 0.25, metalness: 1 });
  const glass = new MeshPhysicalMaterial({ color: "#0e1418", roughness: 0.05, metalness: 0.2, clearcoat: 1 });
  const stripe = new MeshStandardMaterial({ color: "#f1c232", roughness: 0.4 });
  const beacons = new MeshStandardMaterial({ color: "#a86a12", roughness: 0.3, emissive: "#ffa21c", emissiveIntensity: 0 });
  const lamps = new MeshStandardMaterial({ color: "#d8dde0", roughness: 0.1, metalness: 0.5, emissive: "#fff3d6", emissiveIntensity: 0 });
  const tails = new MeshStandardMaterial({ color: "#5a1210", roughness: 0.3, emissive: "#ff2a1a", emissiveIntensity: 0 });
  const W = 2.5;
  const side = W / 2;

  const box = (material: Material, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, radius = 0) => {
    const g = radius > 0 ? new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 3, radius) : new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 1, 0.004);
    root.add(mesh(g, material, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  };

  // Frame, bumper, steps.
  box(black, 0.4, 9.0, 0.55, 0.86, -0.5, 0.5);
  box(black, -0.08, 0.25, 0.42, 0.82, -side + 0.05, side - 0.05, 0.05);
  box(black, 0.55, 2.1, 0.32, 0.42, side - 0.32, side - 0.02);

  // Cab: low entry, big glass, white.
  // Cut away over the steer wheels.
  box(white, 0.12, 2.4, 1.1, 3.05, -side + 0.02, side - 0.02, 0.14);
  box(white, 0.12, 0.66, 0.78, 1.3, -side + 0.02, side - 0.02, 0.1);
  box(white, 1.84, 2.4, 0.78, 1.3, -side + 0.02, side - 0.02, 0.1);
  box(glass, 0.08, 0.3, 1.9, 2.85, -side + 0.18, side - 0.18, 0.04);
  box(glass, 0.5, 1.95, 1.88, 2.8, side - 0.04, side + 0.005, 0.02);
  box(glass, 0.72, 1.3, 1.22, 1.66, side - 0.04, side + 0.005, 0.02);
  box(black, 1.97, 2.0, 1.12, 2.85, side - 0.02, side + 0.008);
  box(black, 0.45, 0.48, 1.12, 2.85, side - 0.02, side + 0.008);
  box(black, 0.09, 0.14, 0.95, 1.6, -0.75, 0.75, 0.02);
  for (const z of [-0.88, 0.88]) box(lamps, 0.06, 0.13, 1.05, 1.25, z - 0.17, z + 0.17, 0.03);
  for (const z of [-0.9, 0.9]) box(beacons, 0.7, 0.95, 3.05, 3.17, z - 0.1, z + 0.1, 0.04);
  // Mirror on its arm.
  box(black, -0.05, 0.4, 2.35, 2.4, side - 0.05, side + 0.3);
  box(black, -0.08, 0.02, 1.95, 2.55, side + 0.22, side + 0.38, 0.02);

  // Packer body and hopper, green.
  box(green, 2.5, 7.3, 1.12, 3.45, -side, side, 0.1);
  for (let x = 3.1; x < 7.2; x += 0.82) box(green, x, x + 0.1, 1.16, 3.38, side - 0.02, side + 0.035, 0.02);
  box(stripe, 2.6, 7.2, 1.3, 1.38, side + 0.035, side + 0.045);
  const hopper = new Shape();
  hopper.moveTo(7.25, 0.8);
  hopper.lineTo(7.25, 3.42);
  hopper.quadraticCurveTo(8.25, 3.45, 8.95, 2.7);
  hopper.quadraticCurveTo(9.4, 2.1, 9.35, 1.3);
  hopper.lineTo(9.3, 0.8);
  hopper.lineTo(7.25, 0.8);
  const hg = new ExtrudeGeometry(hopper, { depth: W - 0.06, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 10 });
  hg.translate(0, 0, -(W - 0.06) / 2);
  root.add(mesh(hg, green));
  // The packing blade's hydraulic rams down the side.
  const ram = (x0: number, y0: number, x1: number, y1: number, r: number, material: Material) => {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const g = new CylinderGeometry(r, r, len, 12);
    const m = mesh(g, material, (x0 + x1) / 2, (y0 + y1) / 2, side + 0.08);
    m.rotation.z = -Math.atan2(x1 - x0, y1 - y0);
    root.add(m);
  };
  ram(7.55, 1.0, 8.1, 2.1, 0.07, black);
  ram(8.0, 1.95, 8.45, 2.95, 0.035, steel);
  // The hopper's mouth, dark inside, with the sill the containers are tipped over.
  box(black, 9.22, 9.34, 0.98, 2.05, -side + 0.22, side - 0.22, 0.04);
  box(steel, 9.2, 9.42, 0.86, 0.98, -side + 0.15, side - 0.15, 0.02);
  for (const y of [1.15, 1.45]) {
    for (const z of [side - 0.17, -side + 0.17]) box(tails, 9.3, 9.37, y, y + 0.18, z - 0.08, z + 0.08, 0.02);
  }
  box(beacons, 8.1, 8.35, 3.36, 3.48, -0.1, 0.1, 0.04);

  // Fuel tank and exhaust stack behind the cab.
  const tank = new CylinderGeometry(0.27, 0.27, 1.1, 20);
  tank.rotateZ(Math.PI / 2);
  root.add(mesh(tank, steel, 3.0, 0.62, side - 0.35));
  root.add(mesh(new CylinderGeometry(0.07, 0.07, 1.4, 12), steel, 2.43, 3.2, side - 0.3));

  // Wheels: steer axle under the cab, tandem axles under the body.
  const wheels: Object3D[] = [];
  const tire = rubber();
  const rim = new MeshStandardMaterial({ color: "#c9cdd0", roughness: 0.3, metalness: 0.9 });
  for (const [x, width] of [[1.25, 0.32], [5.55, 0.6], [6.65, 0.6]] as const) {
    for (const s of [-1, 1]) {
      const wheel = new Group();
      const t = new CylinderGeometry(WHEEL_RADIUS, WHEEL_RADIUS, width, 32);
      t.rotateX(Math.PI / 2);
      wheel.add(mesh(t, tire));
      const r = new CylinderGeometry(0.3, 0.3, width + 0.01, 24);
      r.rotateX(Math.PI / 2);
      wheel.add(mesh(r, rim));
      const nut = new CylinderGeometry(0.1, 0.12, width + 0.06, 10);
      nut.rotateX(Math.PI / 2);
      wheel.add(mesh(nut, black));
      wheel.position.set(x, WHEEL_RADIUS, s * (side - width / 2 - 0.02));
      root.add(wheel);
      wheels.push(wheel);
    }
    box(black, x - 0.7, x + 0.7, 1.08, 1.13, side - 0.65, side + 0.01);
  }
  const headlight = new Object3D();
  headlight.position.set(-0.1, 1.15, 0);
  const worklight = new Object3D();
  worklight.position.set(9.75, 2.6, 0.6);
  root.add(headlight, worklight);
  shadowed(root);
  // Dark under the chassis, where no light gets.
  const shade = new Mesh(new PlaneGeometry(TRUCK_LENGTH + 0.6, W + 0.7), new MeshBasicMaterial({ color: "#000", alphaMap: tex.contact(), transparent: true, opacity: 0.75, depthWrite: false }));
  shade.rotation.x = -Math.PI / 2;
  shade.position.set(TRUCK_LENGTH / 2, 0.02, 0);
  root.add(shade);
  return { root, wheels, beacons, lamps, tails, headlight, worklight };
}
