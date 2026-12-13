// The drawn house: the same Cape, entry wing and garage as the 3D scene, built from the numbers in
// home.ts and drawn back to front so nearer parts cover farther ones.

import { svg, nothing, type SVGTemplateResult } from "lit";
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
  shedWindow,
  sideRoofY,
  sideRoofZ,
} from "./home";
import { CAMERA_X, SCENE_HEIGHT, SCENE_WIDTH, n, path, project, scaleAt } from "./world";

type T = SVGTemplateResult;
type P = [number, number, number];

const CEDAR = "#b8bab6";
const CEDAR_SHADE = "#9a9d99";
const TRIM = "#efeee8";
const TRIM_SHADE = "#cfcfc9";
const METAL = "#3b3936";
const DOOR_WOOD = "#7a3b20";
const SIDE_DOOR_NAVY = "#1f2b45";
const GARAGE_DOOR = "#ebeae4";
const GLASS_DARK = "#2b3238";

/** A rectangle on a wall square to the camera. */
function face(x0: number, x1: number, y0: number, y1: number, z: number) {
  const [sx0, sy1] = project(x0, y1, z);
  const [sx1, sy0] = project(x1, y0, z);
  return { x: n(sx0), y: n(sy1), width: n(sx1 - sx0), height: n(sy0 - sy1) };
}

function rect(x0: number, x1: number, y0: number, y1: number, z: number, fill: string, opacity?: number): T {
  const f = face(x0, x1, y0, y1, z);
  return svg`<rect x=${f.x} y=${f.y} width=${f.width} height=${f.height} fill=${fill} opacity=${opacity ?? nothing} />`;
}

const poly = (points: P[], fill: string, opacity?: number): T => svg`<path d=${path(points)} fill=${fill} opacity=${opacity ?? nothing} />`;

/** A board along an edge: a stroked line as wide as the board is at that depth. */
const board = (points: P[], width: number, color = TRIM): T =>
  svg`<path d=${path(points, false)} fill="none" stroke=${color} stroke-width=${n(scaleAt(points[0][2]) * width)} stroke-linejoin="miter" stroke-miterlimit="6" />`;

/** Shingle courses on a wall face: x0 and x1 may narrow with height, as up a gable. */
function courses(span: (y: number) => [number, number] | undefined, y0: number, y1: number, z: number, step = 0.19): string {
  let d = "";
  for (let y = y0 + step; y < y1; y += step) {
    const s = span(y);
    if (s) d += path([[s[0], y, z], [s[1], y, z]], false);
  }
  return d;
}
const shingleLines = (d: string, z: number): T =>
  svg`<path d=${d} stroke="#000" stroke-opacity="0.13" stroke-width=${n(Math.max(0.22, scaleAt(z) * 0.018))} fill="none" />`;

export function houseDefs(): T {
  return svg`
    <linearGradient id="h-roof" gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="0" y2="100">
      <stop offset="0" stop-color="#55575a" />
      <stop offset="1" stop-color="#36383b" />
    </linearGradient>
    <linearGradient id="h-under" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0.42" />
      <stop offset="0.55" stop-color="#000" stop-opacity="0.12" />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="h-base" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.35" stop-color="#000" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity="0.5" />
    </linearGradient>
    <linearGradient id="h-wood" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8a4626" />
      <stop offset="0.5" stop-color=${DOOR_WOOD} />
      <stop offset="1" stop-color="#5e2c17" />
    </linearGradient>
  `;
}

/** The whole house, garage to porch. At night houseLights() draws the glass lit over the grade. */
export function house(): T {
  // Charcoal shingles in every season: snow slides off and melts, and the house should look like itself.
  const roof = "url(#h-roof)";
  return svg`<g class="house">
    ${entry()}
    ${sideRoof(roof)}
    ${garage(roof)}
    ${pent()}
    ${mainRoof(roof)}
    ${frontWall()}
    ${porch()}
  </g>`;
}

// ---------- Garage ----------

function garage(roof: string): T {
  const { left: l, right: r, front: f, wall, ridge, doorTop, doors } = GARAGE;
  const mid = (l + r) / 2;
  // The rakes' front is laid out by where it lines up against the wall, so their feet show just past both corners (see GABLE).
  const { out: o, reach } = GABLE;
  const half = (r - l) / 2;
  const top = ridge + 0.04;
  const eaveY = wall - (reach * (ridge - wall)) / half;
  const [fl, fm, fr] = [l - reach, mid, r + reach].map((x) => overGarage(x, f - o));
  const [bm, br] = [mid, r + reach].map((x) => overGarage(x, f + 0.05));
  const span = (y: number): [number, number] | undefined => {
    if (y <= wall) return [l, r];
    const w = (half * (ridge - y)) / (ridge - wall);
    return w > 0.05 ? [mid - w, mid + w] : undefined;
  };
  return svg`<g class="garage">
    <!-- Seen straight on, the gable's slopes are edge-on: the side roof meets the rakes. Only the overhang shows. -->
    ${poly([[fr, eaveY, f - o], [fm, top, f - o], [bm, top, f + 0.05], [br, eaveY, f + 0.05]], roof)}
    <!-- Gable wall -->
    ${poly([[l, 0, f], [r, 0, f], [r, wall, f], [mid, ridge - 0.05, f], [l, wall, f]], CEDAR)}
    ${shingleLines(courses(span, 0, ridge - 0.1, f), f)}
    ${board([[l - 0.02, wall - 0.04, f], [mid, ridge - 0.15, f], [r + 0.02, wall - 0.04, f]], 0.16, TRIM_SHADE)}
    ${board([[fl, eaveY - 0.04, f - o], [fm, ridge + 0.02, f - o], [fr, eaveY - 0.04, f - o]], 0.26)}
    <!-- The pair of windows to the room over the garage -->
    ${rect(mid - 0.9, mid + 0.9, 3.3, 3.38, f, TRIM)}
    ${rect(mid - 0.86, mid + 0.86, 4.58, 4.7, f, TRIM)}
    ${[mid - 0.37, mid + 0.37].map((x) => window(x, 3.48, 4.52, 0.3, f, 0.08))}
    <!-- Corner boards and the doors; shingles show on the pier between them -->
    ${rect(l, l + GARAGE.corner, 0, PENT.frieze, f, TRIM)}
    ${rect(r - GARAGE.corner, r, 0, PENT.frieze, f, TRIM)}
    ${doors.map(([x0, x1]) => carriageDoor(x0, x1, doorTop, f))}
  </g>`;
}

function carriageDoor(x0: number, x1: number, top: number, f: number): T {
  const mid = (x0 + x1) / 2;
  // Under the lites, four tall panels, two either side of a wide middle stile (see carriagePanels).
  const [q0, q1] = CARRIAGE_PANEL;
  const panels = carriagePanels(x0, x1).map(([p0, p1]) => path([[p0, q0, f], [p1, q0, f], [p1, q1, f], [p0, q1, f]])).join("");
  const lites = [[x0 + 0.16, mid - 0.1], [mid + 0.1, x1 - 0.16]].map(([g0, g1]) => {
    const [y0, y1] = [1.74, 2.1];
    let bars = path([[g0, (y0 + y1) / 2, f], [g1, (y0 + y1) / 2, f]], false);
    for (const t of [1 / 3, 2 / 3]) bars += path([[g0 + (g1 - g0) * t, y0, f], [g0 + (g1 - g0) * t, y1, f]], false);
    return svg`${rect(g0, g1, y0, y1, f, GLASS_DARK)}<path d=${bars} stroke=${GARAGE_DOOR} stroke-width="0.55" />`;
  });
  return svg`
    ${rect(x0 - 0.12, x1 + 0.12, 0, top + 0.14, f, TRIM)}
    ${rect(x0, x1, 0, top, f, GARAGE_DOOR)}
    ${rect(x0, x1, top - 0.3, top, f, "#000", 0.08)}
    <path d=${panels} fill="#000" fill-opacity="0.035" stroke="#000" stroke-opacity="0.18" stroke-width="0.4" />
    ${lites}
    ${rect(x0, x1, 0, 0.06, f, "#000", 0.25)}`;
}

/** The metal pent roof over the garage doors, carried on over the side door, with frieze, fascia and brackets. */
function pent(): T {
  const { y, drop, out, frieze } = PENT;
  const f = GARAGE.front;
  const x1 = WING.right;
  const eaveZ = f - out;
  const eaveY = y - drop;
  // Its left end, at the wall and at the eave, seen edge-on (see PENT).
  const x0 = GARAGE.left - PENT.reach;
  const xe = overGarage(x0, eaveZ);
  const brackets = PENT_BRACKETS.map((x) => {
    const [bx0, by0] = project(x - 0.06, frieze, f - 0.3);
    const [bx1] = project(x + 0.06, frieze, f - 0.3);
    const [, by1] = project(x, frieze - 0.5, f - 0.04);
    return svg`<path d=${`M${n(bx0)} ${n(by0)}L${n(bx1)} ${n(by0)}L${n(bx1)} ${n(by1)}Z`} fill=${TRIM_SHADE} />`;
  });
  return svg`<g class="pent">
    ${rect(x0, GARAGE.right, frieze, eaveY, f, TRIM)}
    ${rect(GARAGE.right, x1, frieze, eaveY, eaveZ + 0.06, TRIM)}
    ${poly([[xe, eaveY, eaveZ], [x1, eaveY, eaveZ], [x1, y, f], [x0, y, f]], METAL)}
    ${rect(xe, x1, eaveY - 0.08, eaveY + 0.01, eaveZ, TRIM)}
    ${rect(overGarage(x0, eaveZ + 0.05), x1, eaveY - 0.32, eaveY - 0.08, eaveZ + 0.05, "url(#h-under)")}
    ${brackets}
  </g>`;
}

// ---------- Entry, and the roof over it and the garage ----------

/** The set-back entry: its wall, the navy side door, and the bit of garage wall beside it. */
function entry(): T {
  const { left: l, right: r, front: f } = WING;
  const { x, half, sill, top: dt } = SIDE_DOOR;
  let lites = "";
  const g = { x0: x - half + 0.12, x1: x + half - 0.12, y0: 1.68, y1: dt - 0.14 };
  for (const t of [1 / 3, 2 / 3]) lites += path([[g.x0 + (g.x1 - g.x0) * t, g.y0, f], [g.x0 + (g.x1 - g.x0) * t, g.y1, f]], false);
  lites += path([[g.x0, (g.y0 + g.y1) / 2, f], [g.x1, (g.y0 + g.y1) / 2, f]], false);
  return svg`<g class="entry">
    ${rect(l, r, 0, PENT.frieze, f, CEDAR)}
    ${shingleLines(courses(() => [l, r], 0, PENT.frieze, f), f)}
    ${poly([[l, 0, GARAGE.front], [l, 0, f], [l, PENT.frieze, f], [l, PENT.frieze, GARAGE.front]], CEDAR_SHADE)}
    <!-- Side door: navy, six lites -->
    ${rect(x - half - 0.18, x + half + 0.18, sill, dt + 0.18, f, TRIM)}
    ${rect(x - half, x + half, sill, dt, f, SIDE_DOOR_NAVY)}
    ${rect(g.x0, g.x1, g.y0, g.y1, f, "url(#glass)")}
    <path d=${lites} stroke=${SIDE_DOOR_NAVY} stroke-width="0.5" />
    <!-- Under the lites, two tall panels side by side -->
    ${rect(x - half + 0.1, x - 0.04, 0.32, 1.55, f, "#000", 0.22)}
    ${rect(x + 0.04, x + half - 0.1, 0.32, 1.55, f, "#000", 0.22)}
    ${rect(x - 0.62, x + 0.62, 0, sill - 0.02, f - 0.55, "#9d9a93")}
    <!-- The shade under the roof that covers the entry -->
    ${rect(l, r, 1.7, PENT.frieze, f, "url(#h-under)")}
  </g>`;
}

/**
 * The roof that runs side to side over the garage and the entry into the house's gable: its front
 * slope, metal over the entry below the shed dormer, and the dormer.
 */
function sideRoof(roof: string): T {
  const { left: l, right: r, front: f, wall, ridge, ridgeZ } = GARAGE;
  const top = ridge + 0.04;
  const x1 = MAIN.left;
  const shedY = sideRoofY(SHED.z);
  let lines = "";
  for (let y = wall + 0.2; y < top - 0.05; y += 0.2) lines += path([[garageEndX(y), y, sideRoofZ(y)], [x1, y, sideRoofZ(y)]], false);
  let seams = "";
  // The metal over the entry narrows up to the shed dormer, its seams fanning out (see entryMetalX).
  for (let t = 0.11; t < 1; t += 0.23) seams += path([[entryMetalX(t, f), wall, f], [entryMetalX(t, SHED.z), shedY, SHED.z]], false);
  return svg`<g class="side-roof">
    <!-- Its left end leans in like the main roof's right end (see garageEndX) -->
    ${poly([[l - 0.06, wall, f], [x1, wall, f], [x1, top, ridgeZ], [garageEndX(top), top, ridgeZ]], roof)}
    <path d=${lines} stroke="#000" stroke-opacity="0.24" stroke-width="0.3" fill="none" />
    ${poly([[r, wall, f], [x1, wall, f], [SHED.x1, shedY, SHED.z], [SHED.x0, shedY, SHED.z]], METAL)}
    <path d=${seams} stroke="#5b5853" stroke-width="0.3" />
    ${shedDormer(roof)}
  </g>`;
}

/** The low shed dormer over the entry, with two small windows. */
function shedDormer(roof: string): T {
  const { z: dz, x0, x1, top, meets } = SHED;
  const base = sideRoofY(dz);
  const backZ = sideRoofZ(meets);
  // Its roof is drawn as if seen from straight in front, so it doesn't lean (see entryShift).
  const back = entryShift(backZ) - entryShift(dz);
  const eave = entryShift(dz - 0.14) - entryShift(dz);
  return svg`<g class="shed-dormer">
    ${rect(x0, x1, base, top, dz, CEDAR)}
    <!-- The windows run out to its sides, with a strip of siding between; the sill and the top board are as wide as the pair -->
    ${rect(x0, x1, base + 0.02, base + 0.1, dz, TRIM)}
    ${[x0 + shedWindow, x1 - shedWindow].map((wx) => svg`
      ${rect(wx - shedWindow, wx + shedWindow, base + 0.02, top - 0.04, dz, TRIM)}
      ${rect(wx - shedWindow + 0.08, wx + shedWindow - 0.08, base + 0.1, top - 0.1, dz, "url(#glass)")}
      ${rect(wx - 0.012, wx + 0.012, base + 0.1, top - 0.1, dz, TRIM)}
      ${rect(wx - shedWindow + 0.08, wx + shedWindow - 0.08, (base + top) / 2 - 0.012, (base + top) / 2 + 0.012, dz, TRIM)}`)}
    ${poly([[x0 + eave, top + 0.06, dz - 0.14], [x1 + eave, top + 0.06, dz - 0.14], [x1 + back, meets + 0.02, backZ], [x0 + back, meets + 0.02, backZ]], roof)}
    ${rect(x0, x1, top - 0.04, top + 0.06, dz - 0.16, TRIM)}
  </g>`;
}

// ---------- Main house ----------

function mainRoof(roof: string): T {
  const { left: l, right: r, eave, eaveZ, ridge, ridgeZ } = MAIN;
  // The gable ends are cut close: no boards show from the street.
  const o = 0.06;
  let lines = "";
  for (let y = eave + 0.2; y < ridge - 0.05; y += 0.2) {
    const z = eaveZ + ((y - eave) * (ridgeZ - eaveZ)) / (ridge - eave);
    lines += path([[l - o, y, z], [r + o, y, z]], false);
  }
  return svg`<g class="main-roof">
    ${chimney()}
    ${poly([[l - o, eave, eaveZ], [r + o, eave, eaveZ], [r + o, ridge, ridgeZ], [l - o, ridge, ridgeZ]], roof)}
    <path d=${lines} stroke="#000" stroke-opacity="0.24" stroke-width="0.3" fill="none" />
    ${DORMERS.map((x) => dormer(x, roof))}
  </g>`;
}

/**
 * The chimney against the right gable end, built up from the ground. Drawn before the roof and the front
 * wall, which hide what's behind the rake and the house's corner, so a strip of it shows down to the ground.
 */
function chimney(): T {
  const { x0, x1, z0, z1, top } = CHIMNEY;
  const base = 0;
  let mortar = "";
  for (let y = base + 0.08; y < top; y += 0.085) mortar += path([[x0, y, z0], [x1, y, z0]], false);
  return svg`
    ${poly([[x0, base, z0], [x0, top, z0], [x0, top, z1], [x0, base, z1]], "#6f3426")}
    ${rect(x0, x1, base, top, z0, "#8e4a37")}
    <path d=${mortar} stroke="#d8c8bb" stroke-opacity="0.3" stroke-width="0.22" />
    ${rect(x0 - 0.05, x1 + 0.05, top, top + 0.07, z0 - 0.05, "#8f8c86")}
    ${rect(x0 + 0.12, x1 - 0.12, top + 0.07, top + 0.34, z0 + 0.15, "#1e2022")}
    ${rect(x0 + 0.06, x1 - 0.06, top + 0.34, top + 0.38, z0 + 0.09, "#1e2022")}`;
}

/** A gable dormer: shingled front, white rakes, one six-over-one window. */
function dormer(c: number, roof: string): T {
  const z = DORMER.z;
  const h = DORMER.half;
  const base = mainRoofY(z) - 0.06;
  const eave = base + DORMER.wall;
  const peak = base + DORMER.peak;
  const back = (y: number) => MAIN.eaveZ + (y - MAIN.eave) * ((MAIN.ridgeZ - MAIN.eaveZ) / (MAIN.ridge - MAIN.eave));
  const o = 0.16;
  const span = (y: number): [number, number] | undefined => {
    if (y <= eave) return [c - h, c + h];
    const w = (h * (peak - y)) / (peak - eave);
    return w > 0.05 ? [c - w, c + w] : undefined;
  };
  // Only the cheek on the side toward the camera shows.
  const cheek =
    c - h > CAMERA_X
      ? poly([[c - h, eave, back(eave)], [c - h, base, z], [c - h, eave, z]], CEDAR_SHADE)
      : c + h < CAMERA_X
        ? poly([[c + h, base, z], [c + h, eave, back(eave)], [c + h, eave, z]], CEDAR_SHADE)
        : nothing;
  const [g0, g1] = DORMER.glass;
  return svg`<g class="dormer">
    ${cheek}
    ${poly([[c - h - o, eave - 0.1, z - o], [c, peak + 0.08, z - o], [c + h + o, eave - 0.1, z - o], [c + h + o, eave - 0.1, back(eave)], [c, peak + 0.08, back(peak)], [c - h - o, eave - 0.1, back(eave)]], roof)}
    ${poly([[c - h, base, z], [c + h, base, z], [c + h, eave, z], [c, peak, z], [c - h, eave, z]], CEDAR)}
    ${shingleLines(courses(span, base, peak - 0.1, z), z)}
    <!-- White corner boards up both sides of the face -->
    ${rect(c - h - 0.03, c - h + 0.15, base, eave - 0.06, z, TRIM)}
    ${rect(c + h - 0.15, c + h + 0.03, base, eave - 0.06, z, TRIM)}
    ${board([[c - h - o, eave - 0.14, z - o], [c, peak + 0.05, z - o], [c + h + o, eave - 0.14, z - o]], 0.2)}
    ${rect(c - h - 0.12, c - h + 0.06, eave - 0.22, eave - 0.06, z - 0.12, TRIM)}
    ${rect(c + h - 0.06, c + h + 0.12, eave - 0.22, eave - 0.06, z - 0.12, TRIM)}
    ${window(c, base + g0, base + g1, DORMER.window, z, 0.1)}
  </g>`;
}

/** A six-over-one double-hung window with flat white casing. At night houseLights() draws its glass lit, over the grade. */
function window(x: number, y0: number, y1: number, half: number, z: number, casing = 0.11): T {
  const mid = (y0 + y1) / 2;
  let bars = path([[x - half, (mid + y1) / 2, z], [x + half, (mid + y1) / 2, z]], false);
  for (const t of [1 / 3, 2 / 3]) bars += path([[x - half + half * 2 * t, mid, z], [x - half + half * 2 * t, y1, z]], false);
  const k = scaleAt(z);
  return svg`
    ${rect(x - half - casing, x + half + casing, y0 - 0.05, y1 + casing + 0.02, z, TRIM)}
    ${rect(x - half - casing - 0.04, x + half + casing + 0.04, y0 - 0.1, y0 - 0.03, z - 0.09, TRIM)}
    ${rect(x - half, x + half, y0, y1, z, "url(#glass)")}
    ${poly([[x - half, y1 - 0.12, z], [x - half + half * 0.8, y1, z], [x - half + half * 1.3, y1, z], [x - half, y0 + (y1 - y0) * 0.35, z]], "#fff", 0.12)}
    <path d=${bars} stroke=${TRIM} stroke-width=${n(Math.max(0.3, k * 0.024))} />
    ${rect(x - half, x + half, mid - 0.025, mid + 0.025, z, TRIM)}`;
}

/** The front wall under the porch: in the porch's shade, with windows, door, sidelights and lanterns. */
function frontWall(): T {
  const { left: l, right: r, front: f, eave, eaveZ } = MAIN;
  const top = PORCH.beam + 0.2;
  // The porch stops short of the corners, so the wall shows from the ground to the eave at each end,
  // with the eave's white fascia above it, out to where the porch roof meets the eave.
  const ends: Array<[number, number]> = [[l - 0.06, PORCH.left - 0.06], [PORCH.right + 0.06, r + 0.06]];
  return svg`<g class="front">
    ${rect(l, r, 0, eave, f, CEDAR)}
    ${shingleLines(courses(() => [l, r], 0, eave, f), f)}
    ${rect(l, l + 0.17, 0, eave, f, TRIM)}
    ${rect(r - 0.17, r, 0, eave, f, TRIM)}
    ${ends.map(([x0, x1]) => rect(x0, x1, eave - 0.14, eave + 0.02, eaveZ, TRIM))}
    ${WINDOWS.map((x) => window(x, WINDOW.bottom, WINDOW.top, WINDOW.half, f))}
    ${frontDoor()}
    ${LANTERNS.map((x) => svg`
      ${rect(x - 0.04, x + 0.04, 1.8, 2.4, f, "#1b1d1f")}
      ${rect(x - 0.11, x + 0.11, 2.26, 2.33, f - 0.17, "#1b1d1f")}
      ${rect(x - 0.085, x + 0.085, 1.92, 2.26, f - 0.15, "#7b8790")}
      ${rect(x - 0.1, x + 0.1, 1.86, 1.92, f - 0.16, "#1b1d1f")}`)}
    <!-- The porch roof's shade, deepest under the ceiling -->
    ${rect(PORCH.left, PORCH.right, 1.4, top, f, "url(#h-under)")}
  </g>`;
}

function frontDoor(): T {
  const f = MAIN.front;
  const { x, half, top, sidelights } = DOOR;
  const [left, right] = sidelights;
  const y0 = PORCH.floor;
  const g = { x0: x - half + 0.11, x1: x + half - 0.11, y0: 1.22, y1: top - 0.13 };
  let bars = "";
  for (const t of [1 / 3, 2 / 3]) bars += path([[g.x0 + (g.x1 - g.x0) * t, g.y0, f], [g.x0 + (g.x1 - g.x0) * t, g.y1, f]], false);
  for (const t of [0.25, 0.5, 0.75]) bars += path([[g.x0, g.y0 + (g.y1 - g.y0) * t, f], [g.x1, g.y0 + (g.y1 - g.y0) * t, f]], false);
  return svg`
    ${rect(left[0] - 0.14, right[1] + 0.14, y0, top + 0.16, f, TRIM)}
    ${rect(x - half, x + half, y0, top, f, "url(#h-wood)")}
    ${rect(g.x0, g.x1, g.y0, g.y1, f, "url(#glass)")}
    <path d=${bars} stroke=${DOOR_WOOD} stroke-width="0.55" />
    ${[[0.5, 0.82], [0.9, 1.12]].map(([p0, p1]) => rect(x - half + 0.12, x + half - 0.12, p0, p1, f, "#000", 0.18))}
    ${sidelights.map(([s0, s1]) => svg`
      ${rect(s0, s1, y0, top, f, "url(#h-wood)")}
      ${rect(s0 + 0.07, s1 - 0.07, 1.0, top - 0.12, f, "url(#glass)")}
      ${rect(s0 + 0.07, s1 - 0.07, 0.5, 0.88, f, "#000", 0.18)}`)}
    ${(() => {
      const [kx, ky] = project(x + half - 0.1, 1.12, f - 0.05);
      return svg`<circle cx=${n(kx)} cy=${n(ky)} r="0.6" fill="#c9a45e" />`;
    })()}`;
}

// ---------- Porch ----------

/** The depth of the porch columns' centres. */
const POST_Z = PORCH.front + 0.2;

/** A column's outline as the camera sees it: its front and the side facing the camera. */
function postOutline(x: number, half: number, y0: number, y1: number): string {
  const sx = x > CAMERA_X ? x - half : x + half;
  return (
    path([[x - half, y0, POST_Z - half], [x + half, y0, POST_Z - half], [x + half, y1, POST_Z - half], [x - half, y1, POST_Z - half]]) +
    path([[sx, y0, POST_Z - half], [sx, y1, POST_Z - half], [sx, y1, POST_Z + half], [sx, y0, POST_Z + half]])
  );
}

function porch(): T {
  const { left: l, right: r, front: f, floor, beam, eave, eaveZ, columns, column: c } = PORCH;
  const wall = MAIN.front;
  // The roof runs on from the main roof's eave, just past the beam, cut square at both ends.
  const x0 = l - 0.06;
  const x1 = r + 0.06;
  const top = MAIN.eave;
  let seams = "";
  for (let x = x0 + 0.3; x < x1; x += 0.45) seams += path([[x, eave, eaveZ], [x, top, MAIN.eaveZ]], false);
  const cz = POST_Z;
  // A square post: its front, and the side that faces the camera, in shade.
  const post = (x: number, half: number, y0: number, y1: number): T => {
    const sx = x > CAMERA_X ? x - half : x + half;
    return svg`
      ${poly([[sx, y0, cz - half], [sx, y1, cz - half], [sx, y1, cz + half], [sx, y0, cz + half]], TRIM_SHADE)}
      ${rect(x - half, x + half, y0, y1, cz - half, TRIM)}`;
  };
  return svg`<g class="porch">
    ${poly([[l, floor, f], [r, floor, f], [r, floor, wall], [l, floor, wall]], "#6a4632")}
    ${rect(l, r, floor - 0.1, floor, f, TRIM)}
    ${rect(l + 0.02, r - 0.02, 0, floor - 0.1, f + 0.03, TRIM_SHADE)}
    ${poly([[STEP.x0, STEP.y, STEP.z0], [STEP.x1, STEP.y, STEP.z0], [STEP.x1, STEP.y, STEP.z1], [STEP.x0, STEP.y, STEP.z1]], "#b3b0a8")}
    ${rect(STEP.x0, STEP.x1, 0, STEP.y, STEP.z0, "#8f8c85")}
    ${columns.map((x) => svg`
      ${post(x, c, floor, beam)}
      ${post(x, c + 0.04, floor, floor + 0.3)}
      ${post(x, c + 0.05, beam - 0.16, beam)}`)}
    ${rect(l, r, beam, eave - 0.06, f + 0.05, TRIM)}
    ${rect(l, r, beam, beam + 0.05, f + 0.05, "#000", 0.12)}
    ${poly([[x0, eave, eaveZ], [x1, eave, eaveZ], [x1, top, MAIN.eaveZ], [x0, top, MAIN.eaveZ]], METAL)}
    <path d=${seams} stroke="#5b5853" stroke-width="0.3" />
    ${rect(x0, x1, eave - 0.1, eave + 0.02, eaveZ - 0.02, TRIM)}
    ${board([[x0, eave - 0.02, eaveZ - 0.06], [x1, eave - 0.02, eaveZ - 0.06]], 0.12)}
  </g>`;
}

// ---------- Lights ----------

/**
 * Lit glass at dusk and night, drawn after the grade so it stays bright: every window and every
 * pane of glass in the doors, and the lanterns.
 */
export function houseLights(): T {
  // A pane with its grille: cols × rows of lites, and curtains drawn back at its sides if asked.
  const pane = (x0: number, x1: number, y0: number, y1: number, z: number, cols: number, rows: number, curtains = false) => {
    let bars = "";
    for (let i = 1; i < cols; i++) bars += path([[x0 + ((x1 - x0) * i) / cols, y0, z], [x0 + ((x1 - x0) * i) / cols, y1, z]], false);
    for (let j = 1; j < rows; j++) bars += path([[x0, y0 + ((y1 - y0) * j) / rows, z], [x1, y0 + ((y1 - y0) * j) / rows, z]], false);
    const c = Math.min(0.16, (x1 - x0) * 0.22);
    return svg`
      ${rect(x0, x1, y0, y1, z, "url(#glass-lit)")}
      ${curtains ? svg`${rect(x0, x0 + c, y0, y1, z, "#b8692a", 0.5)}${rect(x1 - c, x1, y0, y1, z, "#b8692a", 0.5)}` : nothing}
      ${bars ? svg`<path d=${bars} stroke="#5a3d22" stroke-opacity="0.7" stroke-width="0.35" />` : nothing}`;
  };
  const lit = (x: number, y0: number, y1: number, half: number, z: number) => {
    const mid = (y0 + y1) / 2;
    let bars = path([[x - half, (mid + y1) / 2, z], [x + half, (mid + y1) / 2, z]], false);
    for (const t of [1 / 3, 2 / 3]) bars += path([[x - half + half * 2 * t, mid, z], [x - half + half * 2 * t, y1, z]], false);
    return svg`
      ${rect(x - half, x + half, y0, y1, z, "url(#glass-lit)")}
      ${rect(x - half, x - half + 0.16, y0, y1, z, "#b8692a", 0.5)}
      ${rect(x + half - 0.16, x + half, y0, y1, z, "#b8692a", 0.5)}
      <path d=${bars} stroke="#5a3d22" stroke-opacity="0.7" stroke-width="0.35" />
      ${rect(x - half, x + half, mid - 0.025, mid + 0.025, z, "#5a3d22", 0.8)}`;
  };
  const dz = DORMER.z;
  const dbase = mainRoofY(dz) - 0.06;
  const mid = (GARAGE.left + GARAGE.right) / 2;
  const shed = sideRoofY(SHED.z);
  const side = SIDE_DOOR;
  return svg`<g class="lights">
    ${WINDOWS.map((x) => lit(x, WINDOW.bottom, WINDOW.top, WINDOW.half, MAIN.front))}
    ${DORMERS.map((x) => lit(x, dbase + DORMER.glass[0], dbase + DORMER.glass[1], DORMER.window, dz))}
    ${[mid - 0.37, mid + 0.37].map((x) => lit(x, 3.48, 4.52, 0.3, GARAGE.front))}
    ${[SHED.x0 + shedWindow, SHED.x1 - shedWindow].map((wx) => pane(wx - shedWindow + 0.08, wx + shedWindow - 0.08, shed + 0.1, SHED.top - 0.1, SHED.z, 2, 2, true))}
    ${GARAGE.doors.flatMap(([x0, x1]) => [[x0 + 0.16, (x0 + x1) / 2 - 0.1], [(x0 + x1) / 2 + 0.1, x1 - 0.16]]).map(([g0, g1]) => pane(g0, g1, 1.74, 2.1, GARAGE.front, 3, 2))}
    ${pane(side.x - side.half + 0.12, side.x + side.half - 0.12, 1.68, side.top - 0.14, WING.front, 3, 2)}
    ${pane(DOOR.x - DOOR.half + 0.11, DOOR.x + DOOR.half - 0.11, 1.22, DOOR.top - 0.13, MAIN.front, 3, 4)}
    ${DOOR.sidelights.map(([s0, s1]) => pane(s0 + 0.07, s1 - 0.07, 1.0, DOOR.top - 0.12, MAIN.front, 1, 1))}
    <!-- The lanterns stand just behind the middle columns: only what shows past them is lit. -->
    <mask id="h-past-posts" maskUnits="userSpaceOnUse" x="0" y="0" width=${SCENE_WIDTH} height=${SCENE_HEIGHT}>
      <rect width=${SCENE_WIDTH} height=${SCENE_HEIGHT} fill="#fff" />
      <path d=${PORCH.columns.map((x) => postOutline(x, PORCH.column + 0.05, PORCH.floor, PORCH.beam)).join("")} fill="#000" />
    </mask>
    <g mask="url(#h-past-posts)">
      ${LANTERNS.map((x) => rect(x - 0.075, x + 0.075, 1.94, 2.24, MAIN.front - 0.15, "#fff1c9"))}
    </g>
  </g>`;
}

/** Where light falls at night: the lit windows and the lanterns, as world points. */
export const GLOWS = {
  windows: WINDOWS.map((x): P => [x, (WINDOW.bottom + WINDOW.top) / 2, MAIN.front]),
  lanterns: LANTERNS.map((x): P => [x, 2.1, MAIN.front - 0.15]),
  porchFloor: [DOOR.x, PORCH.floor, (PORCH.front + MAIN.front) / 2] as P,
};
