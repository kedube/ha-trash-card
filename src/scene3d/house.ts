import { CylinderGeometry, type Material, type MeshStandardMaterial, type Vector3 } from "three";
import {
  CHIMNEY,
  DOOR,
  DORMER,
  DORMERS,
  GABLE,
  GARAGE,
  LANTERNS,
  MAIN,
  overGarage,
  PENT,
  PENT_BRACKETS,
  PORCH,
  SHED,
  SIDE_DOOR,
  STEP,
  WINDOW,
  WINDOWS,
  WING,
  garageEndX,
  mainRoofY,
  CARRIAGE_PANEL,
  carriagePanels,
  entryMetalX,
  entryShift,
  shiftToFace,
  shedWindow,
  sideRoofY,
  sideRoofZ,
} from "../scene/home";
import { Builder, v } from "./build";

/** What the house is made of. */
export interface HouseMaterials {
  siding: Material;
  trim: Material;
  roof: Material;
  metal: Material;
  glass: Material;
  litGlass: Material;
  door: Material;
  doorPanel: Material;
  sideDoor: Material;
  sideDoorPanel: Material;
  garageDoor: Material;
  garagePanel: Material;
  groove: Material;
  deck: Material;
  brick: Material;
  granite: Material;
  foundation: Material;
  iron: Material;
  lantern: MeshStandardMaterial;
}

// Texture coordinates in metres: on walls facing the street, on walls facing sideways, and on roofs,
// where u runs along the eave and v up the slope.
const front = (p: Vector3): [number, number] => [p.x, p.y];
const side = (p: Vector3): [number, number] => [-p.z, p.y];
const slope = (rise: number, run: number) => {
  const k = Math.hypot(rise, run) / rise;
  return (p: Vector3): [number, number] => [p.x, p.y * k];
};
const across = (rise: number, run: number) => {
  const k = Math.hypot(rise, run) / rise;
  return (p: Vector3): [number, number] => [-p.z, p.y * k];
};

export function house(b: Builder, m: HouseMaterials): void {
  garage(b, m);
  wing(b, m);
  main(b, m);
  porch(b, m);
}

// ---------- Garage ----------

function garage(b: Builder, m: HouseMaterials): void {
  const { left: l, right: r, front: f, back, wall, ridge, ridgeZ, doorTop } = GARAGE;
  const mid = (l + r) / 2;
  const top = ridge + 0.04;
  // Walls: the gable to the street, a plain gable end on the left, the back under the eaves, and the
  // stretch of the right wall that shows beside the set-back side door.
  b.poly(m.siding, [v(l, 0, f), v(r, 0, f), v(r, wall, f), v(mid, ridge - 0.05, f), v(l, wall, f)], front);
  b.poly(m.siding, [v(l, 0, back), v(l, 0, f), v(l, wall, f), v(l, ridge - 0.05, ridgeZ), v(l, wall, back)], side);
  b.poly(m.siding, [v(MAIN.left, 0, back), v(l, 0, back), v(l, wall, back), v(MAIN.left, wall, back)], front);
  b.poly(m.siding, [v(r, 0, f), v(r, 0, WING.front), v(r, PENT.frieze, WING.front), v(r, PENT.frieze, f)], side);

  // The side-to-side roof over the garage and the entry, running into the house's gable. Over the
  // entry, metal roofing comes down from the shed dormer to the pent roof, narrowing up to the dormer
  // (see entryMetalX).
  const g = 0.06;
  const k = (ridge - wall) / (ridgeZ - f);
  const uv = slope(ridge - wall, ridgeZ - f);
  const backZ = back + 0.25;
  const shedY = sideRoofY(SHED.z);
  // Its left end leans in on the picture like the main roof's right end (see garageEndX).
  const end = garageEndX(top);
  // Shingles either side of the metal, and above it; the roof's left end at the foot of the dormer.
  const { z: dz, x0: d0, x1: d1 } = SHED;
  const endL = l - g + ((end - l + g) * (dz - f)) / (ridgeZ - f);
  b.poly(m.roof, [v(l - g, wall, f), v(r, wall, f), v(d0, shedY, dz), v(endL, shedY, dz)], uv);
  b.poly(m.roof, [v(MAIN.left, wall, f), v(MAIN.left, shedY, dz), v(d1, shedY, dz)], uv);
  b.poly(m.roof, [v(endL, shedY, dz), v(MAIN.left, shedY, dz), v(MAIN.left, top, ridgeZ), v(end, top, ridgeZ)], uv);
  // The metal, in strips, with each seam running from its place along the eave to the same place
  // along the dormer's foot.
  const seams = (p: Vector3): [number, number] => {
    const [a, c] = [entryMetalX(0, -p.z), entryMetalX(1, -p.z)];
    return [WING.left + ((p.x - a) / (c - a)) * (WING.right - WING.left), uv(p)[1]];
  };
  for (let i = 0; i < 12; i++) {
    const [t0, t1] = [i / 12, (i + 1) / 12];
    b.poly(m.metal, [v(entryMetalX(t0, f), wall, f), v(entryMetalX(t1, f), wall, f), v(entryMetalX(t1, dz), shedY, dz), v(entryMetalX(t0, dz), shedY, dz)], seams);
  }
  b.poly(m.roof, [v(MAIN.left, wall - 0.25 * k, backZ), v(l - g, wall - 0.25 * k, backZ), v(end, top, ridgeZ), v(MAIN.left, top, ridgeZ)], uv);

  // The gable's roof: only its overhang, out over the rakes. Seen straight on, as in the photos, its
  // slopes are edge-on and the side roof meets the rakes; from a camera standing off to the right,
  // the full slopes back to the ridge would show as a band beside the right-hand rake.
  // Laid out by where it lines up against the wall, so the rakes' feet show just past both corners (see GABLE).
  const { out: o, reach } = GABLE;
  const half = (r - l) / 2;
  const eaveY = wall - (reach * (ridge - wall)) / half;
  const cross = across(top - eaveY, half + reach);
  const behind = f + 0.05;
  const at = (z: number) => ({ c: overGarage(mid, z), run: overGarage(r + reach, z) - overGarage(mid, z) });
  const [fr, bk] = [at(f - o), at(behind)];
  b.poly(m.roof, [v(bk.c - bk.run, eaveY, behind), v(fr.c - fr.run, eaveY, f - o), v(fr.c, top, f - o), v(bk.c, top, behind)], cross);
  b.poly(m.roof, [v(fr.c + fr.run, eaveY, f - o), v(bk.c + bk.run, eaveY, behind), v(bk.c, top, behind), v(fr.c, top, f - o)], cross);
  // White rakes and the boards that close the gable.
  const rk = at(f - o - 0.05);
  rake(b, m.trim, rk.c, top + 0.06, eaveY + 0.06, rk.run, f - o - 0.05, 0.26, 0.06);
  rake(b, m.trim, mid, ridge - 0.07, wall + 0.05, half + 0.02, f - 0.09, 0.16, 0.06);

  // A pair of windows in the gable: the room over the garage.
  for (const x of [mid - 0.37, mid + 0.37]) window(b, m, x, 3.48, 4.52, 0.3, f, 0.08);
  b.box(m.trim, mid - 0.86, mid + 0.86, 4.58, 4.7, f - 0.08, f);
  b.box(m.trim, mid - 0.9, mid + 0.9, 3.3, 3.38, f - 0.1, f);

  // Corner boards; shingles show on the pier between the doors.
  b.box(m.trim, l - 0.02, l + GARAGE.corner, 0, PENT.frieze, f - 0.06, f + 0.02);
  b.box(m.trim, r - GARAGE.corner, r + 0.02, 0, PENT.frieze, f - 0.06, f + 0.02);
  for (const [x0, x1] of GARAGE.doors) carriageDoor(b, m, x0, x1, doorTop, f);

  pent(b, m);
}

/**
 * A carriage-style overhead door, white, as in the photos: a row of lites, and under them four tall
 * panels, two either side of a wide middle stile, with wide stiles at the edges and a narrow one between
 * each pair. Each panel is outlined by a groove.
 */
function carriageDoor(b: Builder, m: HouseMaterials, x0: number, x1: number, top: number, f: number): void {
  b.box(m.trim, x0 - 0.12, x0, 0, top + 0.12, f - 0.06, f);
  b.box(m.trim, x1, x1 + 0.12, 0, top + 0.12, f - 0.06, f);
  b.box(m.trim, x0 - 0.12, x1 + 0.12, top, top + 0.14, f - 0.06, f);
  b.box(m.garageDoor, x0, x1, 0.01, top, f - 0.03, f + 0.05);
  const mid = (x0 + x1) / 2;
  const w = 0.01;
  const groove = (gx0: number, gx1: number, gy0: number, gy1: number) => b.box(m.groove, gx0, gx1, gy0, gy1, f - 0.036, f - 0.028);
  for (const [p0, p1] of carriagePanels(x0, x1)) {
    const [q0, q1] = CARRIAGE_PANEL;
    b.box(m.garagePanel, p0, p1, q0, q1, f - 0.033, f - 0.029);
    groove(p0 - w, p1 + w, q0 - w, q0 + w);
    groove(p0 - w, p1 + w, q1 - w, q1 + w);
    groove(p0 - w, p0 + w, q0, q1);
    groove(p1 - w, p1 + w, q0, q1);
  }
  for (const [gx0, gx1] of [[x0 + 0.16, mid - 0.1], [mid + 0.1, x1 - 0.16]]) {
    const [y0, y1] = [1.74, 2.1];
    pane(b, m, gx0, gx1, y0, y1, f - 0.04);
    for (const t of [1 / 3, 2 / 3]) {
      const x = gx0 + (gx1 - gx0) * t;
      b.box(m.garageDoor, x - 0.018, x + 0.018, y0, y1, f - 0.048, f - 0.035);
    }
    b.box(m.garageDoor, gx0, gx1, (y0 + y1) / 2 - 0.018, (y0 + y1) / 2 + 0.018, f - 0.048, f - 0.035);
  }
}

/** The metal pent roof over the garage doors, carried on over the side door, with its frieze and brackets. */
function pent(b: Builder, m: HouseMaterials): void {
  const { y, drop, out, frieze } = PENT;
  const f = GARAGE.front;
  const x1 = WING.right;
  const eaveZ = f - out;
  const eaveY = y - drop;
  // Its left end, at the wall and at the eave, seen edge-on (see PENT).
  const x0 = GARAGE.left - PENT.reach;
  const xe = overGarage(x0, eaveZ);
  // Its seams run as if seen from straight in front of the garage, and of the entry, rather than all
  // leaning toward the house (see shiftToFace).
  const pan = slope(drop, out);
  const facing = (mid: number) => (p: Vector3): [number, number] => [p.x - shiftToFace(mid, -p.z), pan(p)[1]];
  const r = GARAGE.right;
  b.poly(m.metal, [v(xe, eaveY, eaveZ), v(r, eaveY, eaveZ), v(r, y, f), v(x0, y, f)], facing((GARAGE.left + r) / 2));
  b.poly(m.metal, [v(r, eaveY, eaveZ), v(x1, eaveY, eaveZ), v(x1, y, f), v(r, y, f)], facing((WING.left + WING.right) / 2));
  // Fascia, frieze and soffit.
  b.box(m.trim, overGarage(x0, eaveZ - 0.04), x1, eaveY - 0.08, eaveY + 0.01, eaveZ - 0.04, eaveZ + 0.03);
  b.box(m.trim, x0, GARAGE.right, frieze, eaveY - 0.06, f - 0.06, f);
  b.box(m.trim, GARAGE.right, x1, frieze, eaveY - 0.06, eaveZ + 0.03, eaveZ + 0.12);
  b.poly(m.trim, [v(xe, frieze + 0.01, eaveZ), v(x0, frieze + 0.01, f), v(GARAGE.right, frieze + 0.01, f), v(GARAGE.right, frieze + 0.01, eaveZ)], front);
  b.poly(m.trim, [v(GARAGE.right, frieze + 0.01, eaveZ + 0.1), v(GARAGE.right, frieze + 0.01, WING.front), v(x1, frieze + 0.01, WING.front), v(x1, frieze + 0.01, eaveZ + 0.1)], front);
  // The board closing its left end.
  b.poly(m.trim, [v(x0, frieze, f), v(xe, frieze, eaveZ), v(xe, eaveY, eaveZ), v(x0, y, f)], side);
  // Brackets under it, on the shingles by each corner and on the pier.
  for (const x of PENT_BRACKETS) {
    b.box(m.trim, x - 0.06, x + 0.06, frieze - 0.5, frieze, f - 0.34, f - 0.04);
    b.box(m.trim, x - 0.05, x + 0.05, frieze - 0.18, frieze, eaveZ + 0.06, f - 0.3);
  }
}

// ---------- Entry ----------

function wing(b: Builder, m: HouseMaterials): void {
  const { left: l, right: r, front: f } = WING;
  b.poly(m.siding, [v(l, 0, f), v(r, 0, f), v(r, sideRoofY(f), f), v(l, sideRoofY(f), f)], front);

  // The shed dormer: a low box with two small windows, its roof running back into the main slope. Its
  // sides and roof are drawn as if seen from straight in front, so they don't lean (see entryShift).
  const { z: dz, x0, x1, top, meets } = SHED;
  const base = sideRoofY(dz);
  const backZ = sideRoofZ(meets);
  const back = entryShift(backZ) - entryShift(dz);
  const eave = entryShift(dz - 0.14) - entryShift(dz);
  b.poly(m.siding, [v(x0, base, dz), v(x1, base, dz), v(x1, top, dz), v(x0, top, dz)], front);
  b.poly(m.siding, [v(x1, base, dz), v(x1 + back, meets, backZ), v(x1, top, dz)], side);
  b.poly(m.siding, [v(x0 + back, meets, backZ), v(x0, base, dz), v(x0, top, dz)], side);
  // Its roof, the board along the top and the sill are all as wide as the pair of windows, which run
  // out to its sides with a strip of siding between them.
  b.poly(m.roof, [v(x0 + eave, top + 0.06, dz - 0.14), v(x1 + eave, top + 0.06, dz - 0.14), v(x1 + back, meets + 0.02, backZ), v(x0 + back, meets + 0.02, backZ)], slope(meets - top, backZ - dz));
  b.box(m.trim, x0, x1, top - 0.04, top + 0.06, dz - 0.16, dz);
  b.box(m.trim, x0, x1, base + 0.02, base + 0.1, dz - 0.06, dz);
  const w = shedWindow;
  const g = w - 0.08;
  for (const x of [x0 + w, x1 - w]) {
    pane(b, m, x - g, x + g, base + 0.1, top - 0.1, dz - 0.01);
    b.box(m.trim, x - w, x - g, base + 0.04, top - 0.04, dz - 0.05, dz);
    b.box(m.trim, x + g, x + w, base + 0.04, top - 0.04, dz - 0.05, dz);
    b.box(m.trim, x - w, x + w, top - 0.1, top - 0.04, dz - 0.05, dz);
    b.box(m.trim, x - 0.012, x + 0.012, base + 0.1, top - 0.1, dz - 0.03, dz - 0.01);
    b.box(m.trim, x - g, x + g, (base + top) / 2 - 0.012, (base + top) / 2 + 0.012, dz - 0.03, dz - 0.01);
  }

  // The side door: navy, six lites, white casing, a granite step.
  const { x, half, sill, top: dt } = SIDE_DOOR;
  b.box(m.trim, x - half - 0.14, x - half, sill, dt + 0.14, f - 0.05, f);
  b.box(m.trim, x + half, x + half + 0.14, sill, dt + 0.14, f - 0.05, f);
  b.box(m.trim, x - half - 0.18, x + half + 0.18, dt, dt + 0.18, f - 0.07, f);
  b.box(m.sideDoor, x - half, x + half, sill, dt, f - 0.03, f + 0.02);
  pane(b, m, x - half + 0.12, x + half - 0.12, 1.68, dt - 0.14, f - 0.035);
  for (const t of [1 / 3, 2 / 3]) {
    const gx = x - half + 0.12 + (half * 2 - 0.24) * t;
    b.box(m.sideDoor, gx - 0.015, gx + 0.015, 1.68, dt - 0.14, f - 0.042, f - 0.034);
  }
  b.box(m.sideDoor, x - half + 0.12, x + half - 0.12, (1.68 + dt - 0.14) / 2 - 0.015, (1.68 + dt - 0.14) / 2 + 0.015, f - 0.042, f - 0.034);
  // Under the lites, two tall panels side by side.
  for (const sx of [x - half + 0.1, x + 0.04]) b.box(m.sideDoorPanel, sx, sx + half - 0.14, 0.32, 1.55, f - 0.036, f - 0.03);
  b.box(m.iron, x + half - 0.12, x + half - 0.07, 1.0, 1.2, f - 0.07, f - 0.03);
  b.box(m.granite, x - 0.62, x + 0.62, 0, sill - 0.02, f - 0.55, f);
  b.box(m.deck, x - half - 0.2, x + half + 0.2, sill - 0.02, sill, f - 0.1, f);
}

// ---------- Main house ----------

function main(b: Builder, m: HouseMaterials): void {
  const { left: l, right: r, front: f, back, eave, eaveZ, ridge, ridgeZ } = MAIN;
  const backEave = back + 0.2;
  const backY = (z: number) => ridge - ((z - ridgeZ) * (ridge - eave)) / (backEave - ridgeZ);
  // Walls: the gables rise to just under the roof.
  b.poly(m.siding, [v(l, 0, f), v(r, 0, f), v(r, eave, f), v(l, eave, f)], front);
  b.poly(m.siding, [v(r, 0, back), v(l, 0, back), v(l, eave, back), v(r, eave, back)], front);
  b.poly(m.siding, [v(l, 0, back), v(l, 0, f), v(l, mainRoofY(f) - 0.05, f), v(l, ridge - 0.05, ridgeZ), v(l, backY(back) - 0.05, back)], side);
  b.poly(m.siding, [v(r, 0, f), v(r, 0, back), v(r, backY(back) - 0.05, back), v(r, ridge - 0.05, ridgeZ), v(r, mainRoofY(f) - 0.05, f)], side);
  b.box(m.trim, l - 0.03, l + 0.17, 0, eave, f - 0.05, f + 0.03);
  b.box(m.trim, r - 0.17, r + 0.03, 0, eave, f - 0.05, f + 0.03);
  // A tall, narrow window on the side by the entry.
  b.poly(m.litGlass, [v(l - 0.01, 1.0, 22.1), v(l - 0.01, 1.0, 21.82), v(l - 0.01, 2.55, 21.82), v(l - 0.01, 2.55, 22.1)], (p) => [(22.1 + p.z) / 0.28, (p.y - 1.0) / 1.55]);

  // The roof. Its gable ends are cut close, with no boards showing from the street, and its front
  // slope runs straight down into the porch roof.
  const o = 0.06;
  b.poly(m.roof, [v(l - o, eave, eaveZ), v(r + o, eave, eaveZ), v(r + o, ridge, ridgeZ), v(l - o, ridge, ridgeZ)], slope(ridge - eave, ridgeZ - eaveZ));
  // Past each end of the porch roof, the eave shows: a white fascia, and a soffit back to the wall.
  for (const [x0, x1] of [[l - o, PORCH.left - 0.06], [PORCH.right + 0.06, r + o]]) {
    b.box(m.trim, x0, x1, eave - 0.14, eave + 0.02, eaveZ - 0.03, eaveZ + 0.03);
    b.poly(m.trim, [v(x0, eave - 0.01, eaveZ), v(x0, eave - 0.01, f), v(x1, eave - 0.01, f), v(x1, eave - 0.01, eaveZ)], front);
  }
  b.poly(m.roof, [v(r + o, eave, backEave), v(l - o, eave, backEave), v(l - o, ridge, ridgeZ), v(r + o, ridge, ridgeZ)], slope(ridge - eave, backEave - ridgeZ));

  for (const x of DORMERS) dormer(b, m, x);

  // Chimney: red brick built up the outside of the right gable end, from the ground, with a black metal
  // flue cap. The roof's end and the house's corner stand in front of most of it from the street.
  const { x0, x1, z0, z1, top } = CHIMNEY;
  b.box(m.brick, x0, x1, 0, top, z0, z1);
  b.box(m.foundation, x0 - 0.05, x1 + 0.05, top, top + 0.07, z0 - 0.05, z1 + 0.05);
  b.box(m.iron, x0 + 0.12, x1 - 0.12, top + 0.07, top + 0.34, z0 + 0.15, z1 - 0.15);
  b.box(m.iron, x0 + 0.06, x1 - 0.06, top + 0.34, top + 0.38, z0 + 0.09, z1 - 0.09);

  // On the front wall, under the porch: four windows, the door and its sidelights, two lanterns.
  for (const x of WINDOWS) window(b, m, x, WINDOW.bottom, WINDOW.top, WINDOW.half, f);
  frontDoor(b, m);
  for (const x of LANTERNS) {
    b.box(m.iron, x - 0.1, x + 0.1, 1.86, 1.92, f - 0.16, f);
    b.box(m.iron, x - 0.11, x + 0.11, 2.26, 2.33, f - 0.17, f);
    b.box(m.lantern, x - 0.085, x + 0.085, 1.92, 2.26, f - 0.15, f - 0.02);
    for (const dx of [-0.09, 0.09]) b.box(m.iron, x + dx - 0.012, x + dx + 0.012, 1.92, 2.26, f - 0.16, f - 0.14);
    b.box(m.iron, x - 0.04, x + 0.04, 1.8, 2.4, f - 0.02, f);
  }
}

function frontDoor(b: Builder, m: HouseMaterials): void {
  const f = MAIN.front;
  const { x, half, top, sidelights } = DOOR;
  const [left, right] = sidelights;
  const y0 = PORCH.floor;
  // One casing round the whole entry, with a mullion between the door and each sidelight.
  b.box(m.trim, left[0] - 0.14, right[1] + 0.14, top, top + 0.16, f - 0.06, f);
  b.box(m.trim, left[0] - 0.14, left[0], y0, top, f - 0.05, f);
  b.box(m.trim, left[1], x - half, y0, top, f - 0.05, f);
  b.box(m.trim, x + half, right[0], y0, top, f - 0.05, f);
  b.box(m.trim, right[1], right[1] + 0.14, y0, top, f - 0.05, f);
  // The door: stained wood, a panel of glass in lites over two panels.
  b.box(m.door, x - half, x + half, y0, top, f - 0.02, f + 0.03);
  const g = { x0: x - half + 0.11, x1: x + half - 0.11, y0: 1.22, y1: top - 0.13 };
  pane(b, m, g.x0, g.x1, g.y0, g.y1, f - 0.028);
  for (const t of [1 / 3, 2 / 3]) {
    const gx = g.x0 + (g.x1 - g.x0) * t;
    b.box(m.door, gx - 0.016, gx + 0.016, g.y0, g.y1, f - 0.036, f - 0.026);
  }
  for (const t of [0.25, 0.5, 0.75]) {
    const gy = g.y0 + (g.y1 - g.y0) * t;
    b.box(m.door, g.x0, g.x1, gy - 0.016, gy + 0.016, f - 0.036, f - 0.026);
  }
  for (const [p0, p1] of [[0.5, 0.82], [0.9, 1.12]]) b.box(m.doorPanel, x - half + 0.12, x + half - 0.12, p0, p1, f - 0.028, f - 0.02);
  b.box(m.iron, x + half - 0.13, x + half - 0.08, 1.02, 1.22, f - 0.07, f - 0.02);
  // Sidelights: glass in a wood frame, a panel below.
  for (const [s0, s1] of sidelights) {
    b.box(m.door, s0, s1, y0, top, f - 0.02, f + 0.03);
    pane(b, m, s0 + 0.07, s1 - 0.07, 1.0, top - 0.12, f - 0.028);
    b.box(m.doorPanel, s0 + 0.07, s1 - 0.07, 0.5, 0.88, f - 0.028, f - 0.02);
  }
}

/** A gable dormer on the main roof: shingled cheeks, white rakes and returns, one window. */
function dormer(b: Builder, m: HouseMaterials, c: number): void {
  const z = DORMER.z;
  const h = DORMER.half;
  const base = mainRoofY(z) - 0.06;
  const eave = base + DORMER.wall;
  const peak = base + DORMER.peak;
  const back = (y: number) => MAIN.eaveZ + (y - MAIN.eave) * ((MAIN.ridgeZ - MAIN.eaveZ) / (MAIN.ridge - MAIN.eave));
  b.poly(m.siding, [v(c - h, base, z), v(c + h, base, z), v(c + h, eave, z), v(c, peak, z), v(c - h, eave, z)], front);
  b.poly(m.siding, [v(c - h, eave, back(eave)), v(c - h, base, z), v(c - h, eave, z)], side);
  b.poly(m.siding, [v(c + h, base, z), v(c + h, eave, back(eave)), v(c + h, eave, z)], side);
  const o = 0.16;
  const run = h + o;
  const rise = peak + 0.08 - (eave - 0.1);
  const uv = across(rise, run);
  b.poly(m.roof, [v(c - h - o, eave - 0.1, back(eave - 0.1)), v(c - h - o, eave - 0.1, z - o), v(c, peak + 0.08, z - o), v(c, peak + 0.08, back(peak + 0.08))], uv);
  b.poly(m.roof, [v(c + h + o, eave - 0.1, z - o), v(c + h + o, eave - 0.1, back(eave - 0.1)), v(c, peak + 0.08, back(peak + 0.08)), v(c, peak + 0.08, z - o)], uv);
  rake(b, m.trim, c, peak + 0.13, eave - 0.05, h + o, z - o - 0.045, 0.2, 0.05);
  // Returns at the foot of each rake, and white corner boards up both sides of the face.
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? c - h - 0.12 : c + h - 0.06;
    b.box(m.trim, x0, x0 + 0.18, eave - 0.22, eave - 0.06, z - 0.12, z + 0.06);
    b.box(m.trim, s < 0 ? c - h - 0.03 : c + h - 0.15, s < 0 ? c - h + 0.15 : c + h + 0.03, base, eave - 0.06, z - 0.05, z + 0.03);
  }
  const [g0, g1] = DORMER.glass;
  window(b, m, c, base + g0, base + g1, DORMER.window, z, 0.1);
}

/**
 * A pane of glass facing the street. By day it is a mirror for the sky, as real glass is from
 * outside; at night every pane in the house glows, its warm light spanning the pane.
 */
function pane(b: Builder, m: HouseMaterials, x0: number, x1: number, y0: number, y1: number, z: number): void {
  const uv = (p: Vector3): [number, number] => [(p.x - x0) / (x1 - x0), (p.y - y0) / (y1 - y0)];
  b.poly(m.litGlass, [v(x0, y0, z), v(x1, y0, z), v(x1, y1, z), v(x0, y1, z)], uv);
}

/** A six-over-one double-hung window: grilles in the upper sash, plain glass below, flat white casing. */
function window(b: Builder, m: HouseMaterials, x: number, y0: number, y1: number, half: number, z: number, casing = 0.11): void {
  const mid = y0 + (y1 - y0) * 0.5;
  pane(b, m, x - half, x + half, y0, y1, z - 0.01);
  const c = casing;
  b.box(m.trim, x - half - c, x - half, y0 - 0.05, y1 + 0.05, z - 0.05, z);
  b.box(m.trim, x + half, x + half + c, y0 - 0.05, y1 + 0.05, z - 0.05, z);
  b.box(m.trim, x - half - c - 0.02, x + half + c + 0.02, y1, y1 + c + 0.02, z - 0.06, z);
  b.box(m.trim, x - half - c - 0.04, x + half + c + 0.04, y0 - 0.1, y0 - 0.03, z - 0.09, z);
  b.box(m.trim, x - half, x + half, y0 - 0.04, y0, z - 0.05, z);
  // The sashes meet in the middle; the upper one has three by two lites.
  b.box(m.trim, x - half, x + half, mid - 0.025, mid + 0.025, z - 0.04, z - 0.01);
  b.box(m.trim, x - half, x + half, y1 - 0.05, y1, z - 0.04, z - 0.01);
  for (const t of [1 / 3, 2 / 3]) b.box(m.trim, x - half + half * 2 * t - 0.011, x - half + half * 2 * t + 0.011, mid, y1, z - 0.03, z - 0.012);
  b.box(m.trim, x - half, x + half, (mid + y1) / 2 - 0.011, (mid + y1) / 2 + 0.011, z - 0.03, z - 0.012);
}

// ---------- Porch ----------

function porch(b: Builder, m: HouseMaterials): void {
  const { left: l, right: r, front: f, floor, beam, eave, eaveZ, columns, column: c } = PORCH;
  const wall = MAIN.front;
  // Deck, skirt and step.
  b.box(m.deck, l, r, floor - 0.06, floor, f, wall);
  b.box(m.trim, l, r, floor - 0.1, floor - 0.04, f - 0.03, f + 0.02);
  b.box(m.trim, l + 0.02, r - 0.02, 0, floor - 0.1, f + 0.03, f + 0.06);
  b.box(m.trim, r - 0.05, r, 0, floor - 0.06, f, wall);
  b.box(m.granite, STEP.x0, STEP.x1, 0, STEP.y, STEP.z0, STEP.z1);

  // Square columns, with a plain base and a cap.
  const cz = f + 0.2;
  for (const x of columns) {
    b.box(m.trim, x - c, x + c, floor, beam, cz - c, cz + c);
    b.box(m.trim, x - c - 0.04, x + c + 0.04, floor, floor + 0.3, cz - c - 0.04, cz + c + 0.04);
    b.box(m.trim, x - c - 0.05, x + c + 0.05, beam - 0.16, beam, cz - c - 0.05, cz + c + 0.05);
  }

  // The roof runs on from the main roof's eave, just past the beam, cut square at both ends.
  const x0 = l - 0.06;
  const x1 = r + 0.06;
  const top = MAIN.eave;

  // The beam across the front and at the ends, the ceiling, and the roof over it all.
  b.box(m.trim, l, r, beam, eave - 0.06, f + 0.05, f + 0.32);
  b.box(m.trim, x0, x1, eave - 0.1, eave + 0.02, eaveZ - 0.02, f + 0.1);
  for (const x of [l, r - 0.25]) b.box(m.trim, x, x + 0.25, beam, eave - 0.06, f + 0.05, wall);
  b.poly(m.trim, [v(l, beam + 0.2, f + 0.3), v(l, beam + 0.2, wall), v(r, beam + 0.2, wall), v(r, beam + 0.2, f + 0.3)], front);

  // Shallow standing-seam metal.
  const depth = MAIN.eaveZ - eaveZ;
  const rise = top - eave;
  b.poly(m.metal, [v(x0, eave, eaveZ), v(x1, eave, eaveZ), v(x1, top, MAIN.eaveZ), v(x0, top, MAIN.eaveZ)], slope(rise, depth));
  // Its square ends: the metal turned down in a thin dark drip edge (no white rake board, as in the
  // photos), and the gable-shaped piece under it.
  for (const x of [x0, x1]) board(b, m.metal, v(x, eave - 0.03, eaveZ - 0.02), v(x, top - 0.01, MAIN.eaveZ), 0.03, 0.07);
  b.poly(m.trim, [v(x0, eave - 0.1, wall), v(x0, eave - 0.1, eaveZ), v(x0, top - 0.02, MAIN.eaveZ)], side);
  b.poly(m.trim, [v(x1, eave - 0.1, eaveZ), v(x1, eave - 0.1, wall), v(x1, top - 0.02, MAIN.eaveZ)], side);
  // Its underside, so it casts a shadow whichever way the sun comes.
  b.poly(m.trim, [v(x0, eave - 0.02, eaveZ), v(x0, eave - 0.02, MAIN.eaveZ), v(x1, eave - 0.02, MAIN.eaveZ), v(x1, eave - 0.02, eaveZ)], front);
  // A white gutter along the front.
  const gutter = new CylinderGeometry(0.065, 0.065, x1 - x0, 10, 1, false, 0, Math.PI);
  gutter.rotateZ(Math.PI / 2);
  gutter.rotateX(Math.PI);
  gutter.translate((x0 + x1) / 2, eave - 0.02, -(eaveZ - 0.06));
  b.add(m.trim, gutter);
}

/**
 * A pair of rake boards up a gable, mitred where they meet so the trim comes to a sharp peak.
 * `top` and `foot` are the heights of the outer edge at the peak and at the two ends, `run` the
 * level distance between them, and `width` is measured square to the slope.
 */
function rake(b: Builder, material: Material, cx: number, top: number, foot: number, run: number, z: number, width: number, depth: number): void {
  const rise = top - foot;
  const length = Math.hypot(run, rise);
  const drop = (width * length) / run;
  const zb = z + depth;
  for (const s of [-1, 1]) {
    const ex = cx + s * run;
    // The foot is cut square to the slope, so the board ends at an angle, as in the photos.
    const ix = ex - (s * width * rise) / length;
    const iy = foot - (width * run) / length;
    // The face toward the street, and the underside, which shows from below.
    if (s < 0) {
      b.poly(material, [v(ix, iy, z), v(cx, top - drop, z), v(cx, top, z), v(ex, foot, z)], front);
      b.poly(material, [v(ix, iy, z), v(ix, iy, zb), v(cx, top - drop, zb), v(cx, top - drop, z)], front);
    } else {
      b.poly(material, [v(cx, top - drop, z), v(ix, iy, z), v(ex, foot, z), v(cx, top, z)], front);
      b.poly(material, [v(cx, top - drop, z), v(cx, top - drop, zb), v(ix, iy, zb), v(ix, iy, z)], front);
    }
  }
}

/** A flat board between two points. */
function board(b: Builder, material: Material, from: Vector3, to: Vector3, width: number, depth: number): void {
  b.beam(material, from, to, width, depth);
}
