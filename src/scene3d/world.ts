import {
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  Quaternion,
  Vector3,
  type Material,
  type Texture,
} from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { GARAGE, LANTERNS, MAIN, PORCH, SHRUBS, SHRUB_Z, SIDE_DOOR, STONES, WALL, WING, hillY } from "../scene/home";
import { SEASONS, type SeasonLook } from "../scene/palette";
import { BIN_PAD, CURB_Z, DRIVEWAY, LAMP, MAILBOX, MAPLE, SIDEWALK_BACK_Z, SIDEWALK_Y, random, type Season } from "../scene/world";
import { Builder, metreUVs, v } from "./build";
import { foliage, type Crown } from "./foliage";
import { house } from "./house";
import * as tex from "./textures";

/** Materials the renderer switches on at dusk: glass that glows when the lights are on. */
export interface WorldLights {
  windows: MeshStandardMaterial;
  lamp: MeshStandardMaterial;
  porch: MeshStandardMaterial;
  /** The navy side door, lifted a little at night by the light around it so it doesn't go black. */
  sideDoor: MeshStandardMaterial[];
}

export interface World {
  group: Group;
  lights: WorldLights;
  /** Darkens and glosses the hard surfaces for rain, from 0 (dry) to 1 (soaked). */
  wet(amount: number): void;
  /** Hands over the baked sky, for the materials that take less of it than the scene gives. */
  sky(environment: Texture): void;
}

/** Where the porch lanterns' light comes from: between the two, just out from the wall. */
export const PORCH_LIGHT = v((LANTERNS[0] + LANTERNS[1]) / 2, 2.15, MAIN.front - 0.4);

export function buildWorld(season: Season, snowing = false): World {
  // Each world paints its own leaves, so two cards never share (or free) each other's textures.
  leafMap = undefined;
  twigMap = undefined;
  const base = SEASONS[season];
  // Snow falling outside winter lies on the ground too.
  const s: SeasonLook = snowing && !base.snow ? { ...base, snow: true, litter: undefined } : base;
  const b = new Builder();
  const m = materials(s);

  ground(b, m, s);
  bank(b, m);
  house(b, m);
  furniture(b, m);
  if (s.snow) snowbanks(b, m);

  const group = b.build();
  group.add(hill(m));
  group.add(maple(s));
  group.add(woods(season, s));
  group.add(shrubs(s));
  group.add(grounding());
  if (s.litter) group.add(litter(s.litter));

  const wettable = [m.road, m.gravel, m.sidewalk, m.walk, m.cobble, m.granite, m.postStone, m.roof, m.metal, m.lawn, m.floor, ...m.boulders].map((material) => ({
    material,
    roughness: material.roughness,
    color: material.color.clone(),
  }));
  const wet = (k: number) => {
    for (const w of wettable) {
      w.material.roughness = w.roughness * (1 - k * 0.62);
      w.material.color.copy(w.color).multiplyScalar(1 - k * 0.32);
    }
  };
  // three.js lights every material from scene.environment at the scene's strength unless the
  // material has its own map. The roof gets the sky as its own, at a fraction: dark asphalt under a
  // bright winter sky otherwise reads as pale grey, and these shingles are charcoal.
  const sky = (environment: Texture) => {
    if (m.roof.envMap !== environment) {
      if (!m.roof.envMap) m.roof.needsUpdate = true;
      m.roof.envMap = environment;
    }
  };
  return { group, lights: { windows: m.litGlass, lamp: m.lampGlass, porch: m.lantern, sideDoor: [m.sideDoor, m.sideDoorPanel] }, wet, sky };
}

type Materials = ReturnType<typeof materials>;

/**
 * Breaks up a tiling ground texture with slow blotches tens of metres across, as real lawns and
 * roads have, so the repeats don't show as a grid in the distance.
 */
function vary<T extends MeshStandardMaterial>(material: T, macro: Texture, scale: number, amount: number): T {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.macro = { value: macro };
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <map_pars_fragment>", "#include <map_pars_fragment>\nuniform sampler2D macro;")
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        float blotch = texture2D(macro, vMapUv * ${scale.toFixed(5)}).r * 0.65 + texture2D(macro, vMapUv * ${(scale * 3.7).toFixed(5)} + 0.31).r * 0.35;
        diffuseColor.rgb *= ${(1 - amount).toFixed(3)} + blotch * ${(2 * amount).toFixed(3)};`,
      );
  };
  material.customProgramCacheKey = () => `vary:${scale}:${amount}`;
  return material;
}

function materials(s: SeasonLook) {
  const macro = tex.blotches();
  const [siding, sidingBump] = tex.cedar("#c5c9c2");
  const [roof, roofBump] = tex.shingles("#3b3d40");
  const [metal, metalBump] = tex.seam("#3a3734");
  const snow = tex.snow();
  const glow = tex.litWindow();
  const standard = (o: ConstructorParameters<typeof MeshStandardMaterial>[0]) => new MeshStandardMaterial(o);
  const glass = { color: "#10161c", roughness: 0.05, metalness: 0.9 };
  const lamp = { color: "#3a3f44", roughness: 0.1, metalness: 0.5, emissive: "#ffd79a", emissiveIntensity: 0 };
  return {
    lawn: s.snow
      ? vary(standard({ map: snow, roughness: 0.85 }), macro, 0.09, 0.07)
      : vary(standard({ map: tex.grass(s.lawn[1], s.lawn[0]), roughness: 1 }), macro, 0.05, 0.2),
    floor: s.snow ? vary(standard({ map: snow, roughness: 0.85 }), macro, 0.11, 0.1) : vary(standard({ map: tex.forestFloor(), roughness: 1 }), macro, 0.08, 0.25),
    road: vary(standard({ map: tex.asphalt(s.road[1]), roughness: 0.92 }), macro, 0.12, 0.14),
    gravel: vary(standard({ map: tex.gravel(), roughness: 0.95 }), macro, 0.16, 0.1),
    sidewalk: standard({ map: tex.concrete(s.snow ? "#aeaeab" : "#bdb9b0", 1.5), roughness: 0.95 }),
    walk: standard({ map: tex.stone("#8e9196", 14), roughness: 0.9 }),
    cobble: standard({ map: tex.stone("#9a988f"), roughness: 0.9 }),
    granite: standard({ map: tex.stone("#a3a29d"), roughness: 0.85 }),
    // The lamp post: salt-and-pepper granite with hand-pitched faces.
    postStone: (() => {
      const [map, bump] = tex.pitchedGranite();
      return standard({ map, bumpMap: bump, bumpScale: 0.9, roughness: 1 });
    })(),
    foundation: standard({ map: tex.stone("#8d8b86", 15), roughness: 0.9 }),
    boulders: ["#7c7a74", "#6a6964", "#8a857b"].map((c, i) => {
      const [map, bump] = tex.granite(c, 40 + i * 7);
      return standard({ map, bumpMap: bump, bumpScale: 2.2, roughness: 0.9 });
    }),
    siding: standard({ map: siding, bumpMap: sidingBump, bumpScale: 1.4, roughness: 0.85 }),
    trim: standard({ color: "#f1f0eb", roughness: 0.6 }),
    // Charcoal shingles in every season: snow slides off and melts, and the house should look like itself.
    roof: standard({ map: roof, bumpMap: roofBump, bumpScale: 2, roughness: 0.95, envMapIntensity: 0.5 }),
    metal: standard({ map: metal, bumpMap: metalBump, bumpScale: 1, roughness: 0.42, metalness: 0.55 }),
    snow: standard({ map: snow, roughness: 0.85 }),
    brick: standard({ map: tex.brick(), roughness: 0.92 }),
    iron: standard({ color: "#1a1b1c", roughness: 0.45, metalness: 0.6 }),
    door: standard({ color: "#7a3b20", roughness: 0.38 }),
    doorPanel: standard({ color: "#5c2b16", roughness: 0.42 }),
    // The navy side door is a flat, matte paint with almost no sheen: the sheen three.js gives all
    // paint is enough to turn a dark navy grey, worst with a low sun behind the viewer. Its glow is
    // turned up a little at night (see WorldLights).
    sideDoor: new MeshPhysicalMaterial({ color: "#111d37", roughness: 0.72, envMapIntensity: 0.4, specularIntensity: 0.08, emissive: "#1c3266", emissiveIntensity: 0 }),
    sideDoorPanel: new MeshPhysicalMaterial({ color: "#0b152b", roughness: 0.76, envMapIntensity: 0.4, specularIntensity: 0.08, emissive: "#142650", emissiveIntensity: 0 }),
    garageDoor: standard({ color: "#eeede8", roughness: 0.5 }),
    garagePanel: standard({ color: "#e2e1db", roughness: 0.5 }),
    groove: standard({ color: "#a9a7a0", roughness: 0.6 }),
    deck: standard({ color: "#6a4632", roughness: 0.55 }),
    glass: standard(glass),
    litGlass: standard({ ...glass, emissive: "#ffffff", emissiveMap: glow, emissiveIntensity: 0 }),
    // Clear by day, so the candle sleeves show through; lit, it is opaque and glows (see the renderer).
    lampGlass: standard({ ...lamp, color: "#c9d2d6", roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.35, depthWrite: false }),
    lantern: standard(lamp),
    post: standard({ color: "#ebe9e3", roughness: 0.7 }),
    mailbox: standard({ color: "#22272b", roughness: 0.35, metalness: 0.4 }),
    flag: standard({ color: "#b3261e", roughness: 0.5 }),
  };
}

// ---------- Ground ----------

function ground(b: Builder, m: Materials, s: SeasonLook): void {
  const flat = (p: Vector3): [number, number] => [p.x, -p.z];
  // Lawn everywhere; the street, sidewalk, driveway and paths sit on it.
  b.poly(m.lawn, [v(-160, 0, CURB_Z), v(160, 0, CURB_Z), v(160, 0, 260), v(-160, 0, 260)], flat);
  b.poly(m.road, [v(-80, 0.005, 2), v(80, 0.005, 2), v(80, 0.005, CURB_Z), v(-80, 0.005, CURB_Z)], flat);
  b.box(m.granite, -80, 80, 0, SIDEWALK_Y + 0.02, CURB_Z, CURB_Z + 0.16);
  b.box(m.sidewalk, -80, 80, 0, SIDEWALK_Y, CURB_Z + 0.16, SIDEWALK_BACK_Z);

  // Crushed stone from the street to the garage, edged in granite along the lawn.
  const { left, right, garageLeft, garageRight, garageZ } = DRIVEWAY;
  const y = 0.022;
  b.poly(m.gravel, [v(left, y, SIDEWALK_BACK_Z), v(right, y, SIDEWALK_BACK_Z), v(garageRight, y, garageZ), v(garageLeft, y, garageZ), v(garageLeft, y, 20.8), v(left - 0.7, y, 16.5)], flat);
  // The pad left of the garage where the containers stand.
  b.poly(m.gravel, BIN_PAD.map(([x, z]) => v(x, y, z)), flat);
  // Granite setts along the garage doors and in front of the side door.
  b.poly(m.cobble, [v(GARAGE.left, 0.026, garageZ - 0.32), v(GARAGE.right, 0.026, garageZ - 0.32), v(GARAGE.right, 0.026, garageZ), v(GARAGE.left, 0.026, garageZ)], flat);
  b.poly(m.cobble, [v(WING.left, 0.026, garageZ - 0.32), v(WING.right, 0.026, garageZ - 0.32), v(WING.right, 0.026, WING.front), v(WING.left, 0.026, WING.front)], flat);
  const r = random(61);
  for (let z = SIDEWALK_BACK_Z + 0.1; z < garageZ - 0.3; z += 0.23) {
    const x = right + ((garageRight - right) * (z - SIDEWALK_BACK_Z)) / (garageZ - SIDEWALK_BACK_Z) + 0.08;
    const h = 0.035 + r() * 0.03;
    b.box(r() < 0.5 ? m.granite : m.cobble, x - 0.07, x + 0.07, 0, h, z, z + 0.2);
  }
  // Stepping stones across the lawn to the porch step.
  for (const [x, z, size] of STONES) flagstone(b, m.walk, x, z, size, r);
  if (s.snow) {
    // Plowed snow heaped along both sides of the driveway.
    ridge(b, m.snow, left - 0.55, SIDEWALK_BACK_Z + 0.5, -10.6, 17.9, 0.95, 0.38, 3);
    ridge(b, m.snow, right + 0.5, SIDEWALK_BACK_Z + 0.5, garageRight + 0.45, 21.4, 0.85, 0.32, 4);
  }
}

/** An irregular flat stone set in the lawn. */
function flagstone(b: Builder, material: Material, x: number, z: number, size: number, r: () => number): void {
  const sides = 7;
  const pts: Vector3[] = [];
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + r() * 0.3;
    const d = size * (0.4 + r() * 0.14);
    pts.push(v(x + Math.cos(a) * d * 1.15, 0.035, z + Math.sin(a) * d * 0.85));
  }
  b.poly(material, pts, (p) => [p.x, -p.z]);
}

/** Smooth noise along a line, 0 to 1. */
function wander(seed: number): (x: number) => number {
  const r = random(seed);
  const table = Array.from({ length: 64 }, () => r());
  return (x: number) => {
    const i = Math.floor(x);
    const t = x - i;
    const a = table[((i % 64) + 64) % 64];
    const c = table[(((i + 1) % 64) + 64) % 64];
    return a + (c - a) * t * t * (3 - 2 * t);
  };
}

/** A bank of plowed or shovelled snow from one point to another: a rounded ridge that rises and slumps. */
function ridge(b: Builder, material: Material, x0: number, z0: number, x1: number, z1: number, width: number, height: number, seed: number): void {
  const length = Math.hypot(x1 - x0, z1 - z0);
  const [ax, az] = [(x1 - x0) / length, (z1 - z0) / length];
  const [cx, cz] = [-az, ax];
  const wide = wander(seed * 31 + 1);
  const high = wander(seed * 31 + 2);
  const lump = wander(seed * 31 + 3);
  const steps = Math.max(4, Math.ceil(length / 0.18));
  const ring = 14;
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const d = (i / steps) * length;
    const taper = Math.sqrt(Math.min(1, d / 0.7, (length - d) / 0.7));
    const w = width * (0.8 + 0.4 * wide(d * 0.3)) * (0.35 + 0.65 * taper);
    const h = height * (0.72 + 0.34 * high(d * 0.3) + 0.22 * high(d * 1.4 + 20)) * taper;
    for (let j = 0; j <= ring; j++) {
      const a = (j / ring) * Math.PI;
      const across = (Math.cos(a) * w) / 2;
      // Lumpy, not piped: chunks along the top, and a steeper face toward the street.
      const face = across < 0 ? 1.15 : 0.9;
      const up = Math.pow(Math.sin(a), 0.6 * face) * h * (0.86 + 0.28 * lump(d * 2.3 + j * 0.8)) - 0.03;
      const p = v(x0 + ax * d + cx * across, up, z0 + az * d + cz * across);
      positions.push(p.x, p.y, p.z);
      uvs.push(d / 2, (a * w) / 4);
    }
  }
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < ring; j++) {
      const k = i * (ring + 1) + j;
      index.push(k, k + ring + 1, k + 1, k + 1, k + ring + 1, k + ring + 2);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  // The ridge can run either way, so make sure its faces point outward.
  if (g.getAttribute("normal").getY(Math.floor(ring / 2)) < 0) {
    for (let i = 0; i < index.length; i += 3) [index[i + 1], index[i + 2]] = [index[i + 2], index[i + 1]];
    g.setIndex(index);
    g.computeVertexNormals();
  }
  b.add(material, g);
}

function snowbanks(b: Builder, m: Materials): void {
  // Plowed along the curb, broken at the driveway and where the containers go.
  for (const [x0, x1] of [[-30, DRIVEWAY.left - 0.6], [0.65, 40]]) ridge(b, m.snow, x0, CURB_Z + 0.5, x1, CURB_Z + 0.5, 1.05, 0.5, Math.round(x0 + 50));
}

// ---------- The bank beside the garage ----------

function hill(m: Materials): Mesh {
  const [x0, x1, z0, z1] = [-56, GARAGE.left - 0.02, 22.75, 70];
  const nx = 46;
  const nz = 44;
  const pos: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= nz; j++) {
    // Rows closer together near the front, where the bank is seen up close.
    const z = z0 + (z1 - z0) * Math.pow(j / nz, 1.6);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (x1 - x0) * Math.pow(i / nx, 0.7);
      const y = Math.max(hillY(Math.min(x, GARAGE.left - 0.1), Math.max(z, 22.9)), 1.7);
      pos.push(x, y, -z);
      uv.push(x, z);
    }
  }
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i;
      index.push(a, a + 1, a + nx + 2, a, a + nx + 2, a + nx + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  const mesh = new Mesh(g, m.floor);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}

/**
 * A dry-laid wall of granite boulders in two tiers beside the garage, with a planted step between
 * them and the wooded bank behind.
 */
function bank(b: Builder, m: Materials): void {
  const r = random(19);
  const x1 = GARAGE.left - 0.1;
  // The step between the tiers.
  b.box(m.floor, -40, x1, 0, WALL.step.y, WALL.step.z0, WALL.step.z1);
  const row = (z: number, y: number, height: number, depth: number, x0: number) => {
    let x = x0;
    while (x < x1 - 0.2) {
      // Mostly middling stones, now and then a big one.
      const big = r() < 0.18 ? 1.35 : 1;
      const w = (0.65 + r() * 0.95) * big;
      const h = height * (0.42 + r() * 0.24) * big;
      const cx = Math.min(x + w / 2, x1 - w * 0.42);
      boulder(b, m.boulders[Math.floor(r() * 3)], cx, y + h * 0.86, z + (r() - 0.5) * 0.3, w * 0.55, h, depth * (0.48 + r() * 0.22), r);
      x += w * (0.8 + r() * 0.12);
    }
  };
  WALL.rows.forEach(({ z, y, height, depth }, i) => row(z, y, height, depth, -26 - (i % 2) * 0.4));
  // Rock coming out of the bank above.
  for (const [x, z, size] of [[-13.2, 25.2, 1.3], [-17.5, 27.5, 1.7], [-11.4, 28.4, 0.9], [-21, 24.6, 1.1]]) {
    boulder(b, m.boulders[0], x, hillY(x, z) + size * 0.15, z, size * 0.9, size * 0.5, size * 0.75, r);
  }
}

/**
 * A field-granite boulder: lumpy, with a few split faces where it broke from the ledge, the face toward
 * the street flatter as the wall builder set it, and flattened where it sits.
 */
function boulder(b: Builder, material: Material, x: number, y: number, z: number, sx: number, sy: number, sz: number, r: () => number): void {
  const g = mergeVertices(new IcosahedronGeometry(1, 3).deleteAttribute("normal").deleteAttribute("uv"));
  const p = g.getAttribute("position");
  // Lumps: a few waves in random directions.
  const waves = Array.from({ length: 7 }, (_, i) => {
    const theta = r() * Math.PI * 2;
    const phi = Math.acos(2 * r() - 1);
    const f = 1.6 + i * 0.9 + r();
    return [Math.sin(phi) * Math.cos(theta) * f, Math.cos(phi) * f, Math.sin(phi) * Math.sin(theta) * f, r() * 6.28, 0.11 / (1 + i * 0.45)];
  });
  // Split faces: planes that shear the lumps off. One faces the street.
  const cuts: number[][] = [[0, 0, 1, 0.7 + r() * 0.12]];
  for (let i = 0; i < 3; i++) {
    const theta = r() * Math.PI * 2;
    const phi = 0.5 + r() * 1.6;
    cuts.push([Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta), 0.74 + r() * 0.16]);
  }
  for (let i = 0; i < p.count; i++) {
    let px = p.getX(i);
    let py = p.getY(i);
    let pz = p.getZ(i);
    let k = 1;
    for (const [wx, wy, wz, ph, a] of waves) k += a * Math.sin(px * wx + py * wy + pz * wz + ph);
    // Squarer than a sphere, as split stone is.
    const cube = Math.pow(Math.pow(Math.abs(px), 4) + Math.pow(Math.abs(py), 4) + Math.pow(Math.abs(pz), 4), 1 / 4);
    k /= Math.pow(cube, 0.45);
    px *= k;
    py *= k;
    pz *= k;
    for (const [nx, ny, nz, d] of cuts) {
      const over = px * nx + py * ny + pz * nz - d;
      if (over > 0) {
        // A little of the bulge stays: weathered, not sawn.
        px -= nx * over * 0.88;
        py -= ny * over * 0.88;
        pz -= nz * over * 0.88;
      }
    }
    p.setXYZ(i, px * sx, Math.max(py, -0.5) * sy, pz * sz);
  }
  g.rotateY((r() - 0.5) * 0.7);
  g.rotateZ((r() - 0.5) * 0.18);
  g.translate(x, y, -z);
  const uv = new Float32Array(p.count * 2);
  const seed = r() * 10;
  for (let i = 0; i < p.count; i++) {
    uv[i * 2] = p.getX(i) * 0.8 + p.getZ(i) * 0.55 + seed;
    uv[i * 2 + 1] = p.getY(i) * 0.8 + seed * 0.7;
  }
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  b.add(material, g);
}

// ---------- Street furniture ----------

function furniture(b: Builder, m: Materials): void {
  // Lamp post: a tall, slender granite post, and a black lantern on top of it.
  const { x, z, post } = LAMP;
  granitePost(b, m.postStone, x, z, SIDEWALK_Y - 0.1, post, 0.2);
  lantern(b, m, x, z, post);

  // Mailbox on a white post.
  const { x: mx, z: mz } = MAILBOX;
  b.box(m.post, mx - 0.045, mx + 0.045, SIDEWALK_Y, 1.06, mz - 0.045, mz + 0.045);
  b.box(m.post, mx - 0.06, mx + 0.06, 1.0, 1.06, mz - 0.25, mz + 0.3);
  b.box(m.mailbox, mx - 0.1, mx + 0.1, 1.06, 1.18, mz - 0.22, mz + 0.32);
  const top = new CylinderGeometry(0.1, 0.1, 0.54, 16, 1, false, -Math.PI / 2, Math.PI);
  top.rotateX(Math.PI / 2);
  top.translate(mx, 1.18, -(mz + 0.05));
  b.add(m.mailbox, top);
  b.box(m.flag, mx + 0.105, mx + 0.125, 1.12, 1.36, mz + 0.05, mz + 0.09);
}

/**
 * A black lantern on a post fitter, wider at the top than the bottom, under a pointed roof with a
 * finial: its base at y. Its glass is lit at dusk.
 */
function lantern(b: Builder, m: Materials, x: number, z: number, y: number): void {
  // A square frustum, half-widths h0 at the bottom and h1 at the top, flat-shaded.
  const frustum = (material: Material, y0: number, y1: number, h0: number, h1: number) => {
    const g = new CylinderGeometry(h1 * Math.SQRT2, h0 * Math.SQRT2, y1 - y0, 4, 1).toNonIndexed();
    g.rotateY(Math.PI / 4);
    g.computeVertexNormals();
    g.translate(x, (y0 + y1) / 2, -z);
    b.add(material, g);
  };
  b.rod(m.iron, v(x, y, z), v(x, y + 0.12, z), 0.075, 0.055, 16);
  frustum(m.iron, y + 0.12, y + 0.2, 0.05, 0.13);
  // Two candle sleeves inside, on the lantern's floor.
  for (const dx of [-0.055, 0.055]) b.rod(m.trim, v(x + dx, y + 0.2, z), v(x + dx, y + 0.33, z), 0.014, 0.014, 8);
  frustum(m.lampGlass, y + 0.2, y + 0.52, 0.125, 0.155);
  // The frame at the glass's corners.
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    b.rod(m.iron, v(x + sx * 0.13, y + 0.2, z + sz * 0.13), v(x + sx * 0.16, y + 0.52, z + sz * 0.16), 0.009, 0.009, 5);
  }
  frustum(m.iron, y + 0.52, y + 0.55, 0.165, 0.17);
  frustum(m.iron, y + 0.55, y + 0.69, 0.18, 0.04);
  const ball = new IcosahedronGeometry(0.03, 2);
  ball.translate(x, y + 0.71, -z);
  b.add(m.iron, ball);
  b.rod(m.iron, v(x, y + 0.73, z), v(x, LAMP.height, z), 0.012, 0.002, 6);
}

/**
 * A square granite post with hand-finished sides: each face is pitched, so it bulges and dips
 * by a centimetre or two, and the edges between them run a little crooked. The top is sawn flat.
 * The displacement depends only on where a vertex is, so the faces still meet at the corners.
 */
function granitePost(b: Builder, material: Material, x: number, z: number, y0: number, y1: number, w: number): void {
  const h = y1 - y0;
  const g = new BoxGeometry(w, h, w, 4, 16, 4);
  metreUVs(g, w, h, w);
  const r = random(911);
  const waves = Array.from({ length: 5 }, () => [6 + r() * 16, 6 + r() * 16, r() * 6.3, 0.002 + r() * 0.004]);
  const rough = (a: number, b2: number, face: number) => {
    let d = 0.004;
    for (const [fa, fb, ph, amp] of waves) d += amp * Math.sin(a * fa + b2 * fb + ph + face * 1.7);
    return d;
  };
  const p = g.getAttribute("position");
  const half = w / 2;
  for (let i = 0; i < p.count; i++) {
    const px = p.getX(i);
    const py = p.getY(i);
    const pz = p.getZ(i);
    const onX = Math.abs(Math.abs(px) - half) < 1e-5;
    const onZ = Math.abs(Math.abs(pz) - half) < 1e-5;
    // Below ground it doesn't matter; at the sawn top the pitch eases off to a straight margin.
    const ease = Math.min(1, (h / 2 - py) / 0.04);
    let nx = px;
    let nz = pz;
    if (onX) nx += Math.sign(px) * rough(py, pz, Math.sign(px)) * ease;
    if (onZ) nz += Math.sign(pz) * rough(py, px, 2 + Math.sign(pz)) * ease;
    // The arrises are knocked back where the pitching tool broke them.
    if (onX && onZ) {
      const chip = (0.003 + 0.003 * Math.sin(py * 23 + px * 40)) * ease;
      nx -= Math.sign(px) * chip;
      nz -= Math.sign(pz) * chip;
    }
    p.setXYZ(i, nx, py, nz);
  }
  g.computeVertexNormals();
  g.translate(x, y0 + h / 2, -z);
  b.add(material, g);
}

// ---------- Plants ----------

let leafMap: ReturnType<typeof tex.leaves> | undefined;
let twigMap: ReturnType<typeof tex.twigs> | undefined;
const leafTexture = () => (leafMap ??= tex.leaves());
const twigTexture = () => (twigMap ??= tex.twigs());

const darken = (c: string, k: number) => `#${new Color(c).multiplyScalar(k).getHexString()}`;

/** A tall tree on the bank: a long bare trunk, then limbs that split, thin and spread. */
function maple(s: SeasonLook): Group {
  const group = new Group();
  const base = v(MAPLE.x, hillY(MAPLE.x, MAPLE.z) - 0.2, MAPLE.z);
  const b = new Builder();
  const bark = new MeshStandardMaterial({ color: "#5d5650", roughness: 1 });
  const r = random(12);
  const bare = !s.canopy;
  const levels = bare ? 7 : 4;
  const grow = (from: Vector3, dir: Vector3, length: number, radius: number, level: number) => {
    const to = from.clone().addScaledVector(dir, length);
    b.rod(bark, from, to, radius, radius * 0.72, level < 2 ? 9 : 5);
    if (level >= levels) return;
    const children = level === 0 ? 3 : r() < 0.6 ? 2 : 3;
    for (let i = 0; i < children; i++) {
      const spread = 0.42 + r() * 0.3;
      const turn = (i / children) * Math.PI * 2 + r() * 1.2;
      const axis = new Vector3(Math.cos(turn), 0, Math.sin(turn)).cross(dir).normalize();
      const next = dir.clone().applyAxisAngle(axis, spread).lerp(new Vector3(0, 1, 0), 0.22).normalize();
      grow(to, next, length * (0.7 + r() * 0.12), radius * 0.66, level + 1);
    }
  };
  grow(base, new Vector3(0.04, 1, 0.01).normalize(), 6.4, 0.42, 0);
  group.add(b.build());

  const top = base.y + 13.5;
  if (s.canopy) {
    const [dark, mid, light] = s.canopy;
    group.add(foliage([{ center: v(MAPLE.x + 0.3, top, MAPLE.z), radii: new Vector3(5.6, 4.4, 5), cards: 1400, size: [1.3, 2.1], colors: [darken(dark, 0.9), dark, mid, mid, light] }], leafTexture(), 3));
  } else {
    // Fine twigs, too thin to model, as a haze at the ends of the branches.
    group.add(foliage([{ center: v(MAPLE.x, top + 0.4, MAPLE.z), radii: new Vector3(5.6, 4.6, 5.2), cards: 320, size: [1.5, 2.5], colors: ["#5a514b", "#4d4540"] }], twigTexture(), 4, 0.35));
  }
  return group;
}

/** Bare crowns in winter: grey-brown twigs; the haze does the rest. */
const BARE = ["#58504a", "#655c55", "#4f4843", "#6b625b"];

/**
 * Woods all round, low enough that the sky shows above the roofs, so the weather reads in it: a few
 * tall trees up the bank and off to the right to frame the house, a treeline well back whose tops
 * rise only a little past the ridge, with the odd spruce standing above it, thinning back into the
 * haze, and a far ridge of forest.
 */
function woods(season: Season, s: SeasonLook): Group {
  const group = new Group();
  const r = random(77);
  const crowns: Crown[] = [];
  const conifers: Crown[] = [];
  const brush: Crown[] = [];
  const trunks = new Builder();
  const trunk = new MeshLambertMaterial({ color: "#4a433e" });
  const winter = season === "winter";
  const leaves = winter ? BARE : s.woods;
  const evergreen = [s.conifer, darken(s.conifer, 1.2), darken(s.conifer, 0.8)];
  /** A tall woodland tree: a bare trunk most of the way up, crown on top. */
  const tall = (x: number, z: number, h: number) => {
    const y = hillY(x, z);
    const w = 4 + r() * 2.6;
    const cy = y + h - w * 0.75;
    const ry = w * 0.8;
    crowns.push({ center: v(x, cy, z), radii: new Vector3(w, ry, w * 0.9), cards: winter ? 46 : 70, size: [2.2, 3.8], colors: leaves });
    trunks.rod(trunk, v(x, y - 0.3, z), v(x + (r() - 0.5) * 1.2, cy - ry * 0.2, z + (r() - 0.5)), 0.26 + r() * 0.14, 0.13, 7);
  };
  /** A tree h0 to h0 + spread tall, or now and then a taller spruce. */
  const tree = (x: number, z: number, edge: boolean, h0 = 11, spread = 9) => {
    const y = hillY(x, z);
    if (r() < (winter ? 0.32 : 0.18)) {
      const h = h0 + 2 + r() * 7;
      conifers.push({ center: v(x, y + h / 2, z), radii: new Vector3(2.3 + r(), h / 2, 2.3 + r()), cone: true, cards: 64, size: [1.5, 2.6], colors: evergreen });
      return;
    }
    const h = h0 + r() * spread;
    const w = 3.6 + r() * 2.8;
    // At the edge, where there's light, branches come down nearly to the ground.
    const cy = y + (edge ? h * 0.56 : h - w * 0.8);
    const ry = edge ? h * 0.46 : w * 0.85;
    crowns.push({ center: v(x, cy, z), radii: new Vector3(w, ry, w * 0.9), cards: Math.round((winter ? 34 : 46) * Math.max(1, ry / w)), size: [2.2, 3.8], colors: leaves });
    if (z < 110) trunks.rod(trunk, v(x, y, z), v(x + (r() - 0.5) * 0.6, cy - ry * 0.3, z), 0.24, 0.15, 5);
  };
  // Up the bank, left of the garage, and off to the right of the house: tall, straight, bare-trunked,
  // framing the house without closing over it.
  for (let i = 0; i < 6; i++) tall(-46 + r() * 26, 27 + r() * 18, 18 + r() * 8);
  for (let i = 0; i < 4; i++) tree(14 + r() * 14, 25 + r() * 8, true, 10, 7);
  // The treeline, well back, and the woods behind it thinning into the haze.
  const edgeAt = wander(91);
  for (let x = -70; x < 70; x += 3.4 + r() * 3) tree(x, 62 + edgeAt(x * 0.08) * 8 + r() * 3, true, 8, 6);
  for (let i = 0; i < 230; i++) {
    const z = 80 + Math.pow(r(), 0.85) * 140;
    tree((r() * 2 - 1) * (z * 0.76 + 12), z, false, 9, 8);
  }
  // Brush and saplings at the back of the yard, along the right, and on the bank.
  for (let x = -9; x < 40; x += 1.4 + r() * 1.6) {
    const z = x > 10 ? 22 + r() * 10 : 31 + r() * 2;
    const size = 0.9 + r() * 1.1;
    brush.push({ center: v(x, size * 0.8, z), radii: new Vector3(size * 1.4, size, size), cards: 16, size: [0.9, 1.6], colors: leaves.map((c) => darken(c, 0.82)) });
  }
  for (let i = 0; i < 26; i++) {
    const x = -40 + r() * 28;
    const z = 23.5 + r() * 14;
    const size = 0.7 + r() * 0.9;
    brush.push({ center: v(x, hillY(x, z) + size * 0.7, z), radii: new Vector3(size * 1.3, size, size), cards: 14, size: [0.8, 1.4], colors: leaves.map((c) => darken(c, 0.78)) });
  }
  group.add(trunks.build(true, false));
  // Too far for the sun's shadow map: they shade themselves with their crowns' normals.
  for (const mesh of [
    foliage(crowns, winter ? twigTexture() : leafTexture(), 21, winter ? 0.3 : 0.5, true),
    foliage(conifers, leafTexture(), 22, 0.5, true),
    foliage(brush, winter ? twigTexture() : leafTexture(), 23, winter ? 0.3 : 0.5, true),
  ]) {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    group.add(mesh);
  }
  group.add(ridgeline(winter ? "#4a4c50" : darken(s.woods[0], 0.7)));
  return group;
}

/** A far ridge of forest, a few hundred metres off: almost all haze, but it closes the horizon. */
function ridgeline(color: string): Mesh {
  const top = wander(57);
  const fine = wander(58);
  const pos: number[] = [];
  const z = 330;
  for (let x = -420; x < 420; x += 3) {
    const h = (x: number) => 16 + top(x * 0.012) * 22 + fine(x * 0.2) * 5;
    const a = v(x, -2, z);
    const b = v(x + 3, -2, z);
    const c = v(x + 3, h(x + 3), z);
    const d = v(x, h(x), z);
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, a.x, a.y, a.z, c.x, c.y, c.z, d.x, d.y, d.z);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return new Mesh(g, new MeshLambertMaterial({ color }));
}

/** Soft dark where things meet the ground, which a sun shadow alone misses: under the porch, the shrubs, the doors and the wall. */
function grounding(): Group {
  const group = new Group();
  const map = tex.contact();
  const pool = (x: number, z: number, w: number, d: number, opacity: number, y = 0.035) => {
    const m = new Mesh(new PlaneGeometry(w, d), contactMaterial(map, opacity));
    m.rotation.x = -Math.PI / 2;
    m.position.copy(v(x, y, z));
    m.renderOrder = 1;
    group.add(m);
  };
  for (let x = PORCH.left + 0.6; x < PORCH.right; x += 1.6) pool(x, PORCH.front - 0.05, 2.4, 0.9, 0.42);
  for (const [x0, x1] of GARAGE.doors) pool((x0 + x1) / 2, GARAGE.front - 0.12, x1 - x0 + 0.8, 0.9, 0.35);
  pool(SIDE_DOOR.x, WING.front - 0.5, 2.2, 1.6, 0.4);
  for (const [x, size] of SHRUBS) pool(x, SHRUB_Z, size * 3.2, size * 2.5, 0.5);
  pool(-14, 20.55, 8, 1.2, 0.45);
  pool(LAMP.x, LAMP.z, 0.6, 0.6, 0.4, SIDEWALK_Y + 0.01);
  pool(MAILBOX.x, MAILBOX.z, 0.45, 0.45, 0.35, SIDEWALK_Y + 0.01);
  return group;
}

/** Darkens what it lies on, through its alpha. */
export function contactMaterial(map: Texture, opacity: number): MeshBasicMaterial {
  return new MeshBasicMaterial({ color: "#000", alphaMap: map, transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
}

function shrubs(s: SeasonLook): Group {
  const crowns: Crown[] = SHRUBS.map(([x, size, accent]) => {
    const [a, c] = accent && s.accent ? s.accent : s.shrub;
    return { center: v(x, size * 0.78, SHRUB_Z), radii: new Vector3(size * 1.05, size * 0.85, size * 0.8), cards: Math.round(70 + size * 60), size: [0.35, 0.6], colors: [a, c, darken(a, 0.8)] };
  });
  const group = new Group();
  group.add(foliage(crowns, leafTexture(), 5));
  if (s.snow) {
    group.add(foliage(SHRUBS.map(([x, size]) => ({ center: v(x, size * 1.32, SHRUB_Z), radii: new Vector3(size * 0.85, size * 0.22, size * 0.62), cards: 30, size: [0.3, 0.5], colors: ["#f3f6f9", "#e4eaf0"] })), leafTexture(), 6));
  }
  return group;
}

/** Fallen leaves: small clumps lying on the lawn, thicker toward the woods. */
function litter(colors: string[]): InstancedMesh {
  const r = random(31);
  const count = 420;
  const mesh = new InstancedMesh(new PlaneGeometry(1, 1), new MeshLambertMaterial({ map: leafTexture(), alphaTest: 0.5, side: DoubleSide, alphaToCoverage: true }), count);
  const mtx = new Matrix4();
  const q = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2);
  const spin = new Quaternion();
  const color = new Color();
  const on = (x: number, z: number) => {
    // On the lawn only: not the driveway, the porch or the house.
    if (x < DRIVEWAY.garageRight + 0.25 && x > DRIVEWAY.left - 1.2) return false;
    if (z > PORCH.front - 0.4 && x > PORCH.left - 0.4 && x < PORCH.right + 0.4) return false;
    return z > SIDEWALK_BACK_Z + 0.9;
  };
  let placed = 0;
  for (let guard = 0; placed < count && guard < 20000; guard++) {
    const x = -2 + Math.pow(r(), 0.8) * 24;
    const z = SIDEWALK_BACK_Z + 1 + r() * 18;
    if (!on(x, z)) continue;
    spin.setFromAxisAngle(new Vector3(0, 1, 0), r() * Math.PI * 2).multiply(q);
    const size = 0.4 + r() * 0.5;
    mtx.compose(v(x, 0.03 + r() * 0.01, z), spin, new Vector3(size, size, size));
    mesh.setMatrixAt(placed, mtx);
    mesh.setColorAt(placed, color.set(colors[placed % colors.length]));
    placed++;
  }
  mesh.count = placed;
  mesh.receiveShadow = true;
  return mesh;
}

/** Releases everything a built world holds on the GPU. */
export function disposeObject(object: Object3D): void {
  object.traverse((o) => {
    const mesh = o as Mesh;
    mesh.geometry?.dispose();
    const mats = mesh.material ? (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) : [];
    for (const mat of mats) {
      for (const [key, value] of Object.entries(mat)) {
        // The environment map is the renderer's baked sky, shared by everything: not ours to free.
        if (key === "envMap") continue;
        if (value && typeof value === "object" && "isTexture" in value) (value as { dispose(): void }).dispose();
      }
      mat.dispose();
    }
  });
}
