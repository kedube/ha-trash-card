import { svg, nothing, type SVGTemplateResult } from "lit";
import type { Stream } from "../config";
import { CURB_SPOT, DRIVEWAY, HOME, SIDEWALK_Y, TRUCK_FRONT_X, TRUCK_Z, groundY, n, project, scaleAt } from "./world";

type T = SVGTemplateResult;

// Containers are drawn in centimetres, standing on (0, 0) and facing the camera.

/** Width of each kind of container in metres, for spacing them out. */
export const WIDTH: Record<Stream["kind"], number> = { bags: 0.8, cart: 0.72, crate: 0.64 };
/** The box each drawing fits in, in centimetres: half-width and height. */
const BOX: Record<Stream["kind"], [number, number]> = { bags: [42, 74], cart: [40, 114], crate: [33, 52] };

/** Gradients the drawings share, in black and white so they shade any colour. Rendered once per card. */
export function paints(): T {
  return svg`
    <linearGradient id="pt-cyl" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0.2" />
      <stop offset="0.2" stop-color="#fff" stop-opacity="0.08" />
      <stop offset="0.5" stop-color="#000" stop-opacity="0" />
      <stop offset="0.82" stop-color="#000" stop-opacity="0.18" />
      <stop offset="1" stop-color="#000" stop-opacity="0.38" />
    </linearGradient>
    <linearGradient id="pt-ao" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0.55" stop-color="#000" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity="0.34" />
    </linearGradient>
    <linearGradient id="pt-lid" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.28" />
      <stop offset="0.28" stop-color="#fff" stop-opacity="0.06" />
      <stop offset="0.34" stop-color="#000" stop-opacity="0.1" />
      <stop offset="1" stop-color="#000" stop-opacity="0.3" />
    </linearGradient>
    <radialGradient id="pt-gloss" cx="0.34" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#fff" stop-opacity="0.34" />
      <stop offset="0.28" stop-color="#fff" stop-opacity="0.06" />
      <stop offset="0.55" stop-color="#000" stop-opacity="0.04" />
      <stop offset="1" stop-color="#000" stop-opacity="0.46" />
    </radialGradient>
    <radialGradient id="pt-contact">
      <stop offset="0" stop-color="#000" stop-opacity="0.6" />
      <stop offset="0.55" stop-color="#000" stop-opacity="0.22" />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="pt-panel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.16" />
      <stop offset="0.45" stop-color="#fff" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity="0.3" />
    </linearGradient>
    <linearGradient id="pt-glass" x1="0" x2="0.3" y1="0" y2="1">
      <stop offset="0" stop-color="#7d93a8" />
      <stop offset="0.45" stop-color="#2d3b49" />
      <stop offset="1" stop-color="#141a21" />
    </linearGradient>
    <linearGradient id="pt-beam" x1="1" x2="0" y1="0" y2="0">
      <stop offset="0" stop-color="#fff4d2" stop-opacity="0.6" />
      <stop offset="1" stop-color="#fff4d2" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="pt-amber">
      <stop offset="0" stop-color="#ffd36b" stop-opacity="0.95" />
      <stop offset="1" stop-color="#ff9f1c" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="pt-tire" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#3a3e42" />
      <stop offset="1" stop-color="#101214" />
    </linearGradient>
  `;
}

/** The drawing of one container. */
export function shape(stream: Stream, emptied = false): T {
  switch (stream.kind) {
    case "bags":
      return bags(stream.color);
    case "crate":
      return crate(stream, emptied);
    default:
      return cart(stream, emptied);
  }
}

/** The box a container's drawing fits in, for drawing one on its own. */
export function shapeViewBox(kind: Stream["kind"]): string {
  const [w, h] = BOX[kind];
  return `${-w} ${-h} ${w * 2} ${h + 6}`;
}

function cart(stream: Stream, open: boolean): T {
  const c = stream.color;
  const body = "M-31 -97L31 -97L25.6 -5Q25 0 20 0L-20 0Q-25 0 -25.6 -5Z";
  return svg`
    <ellipse cx="0" cy="0" rx="42" ry="7" fill="url(#pt-contact)" />
    ${[-1, 1].map((side) => svg`
      <circle cx=${side * 27} cy="-12" r="12.5" fill="url(#pt-tire)" />
      <circle cx=${side * 27} cy="-12" r="5.5" fill="#6b7177" />
      <circle cx=${side * 27} cy="-12" r="2" fill="#2a2e31" />`)}
    <path d=${body} fill=${c} />
    <path d=${body} fill="url(#pt-cyl)" />
    <path d=${body} fill="url(#pt-ao)" />
    <path d="M-23.5 -86L-20.6 -9M23.5 -86L20.6 -9" stroke="#000" stroke-opacity="0.14" stroke-width="1.8" />
    <path d="M-22 -86L-19.3 -9M25 -86L22 -9" stroke="#fff" stroke-opacity="0.08" stroke-width="1" />
    <path d="M-31.6 -97L31.6 -97L31.3 -90.5L-31.3 -90.5Z" fill=${c} />
    <path d="M-31.6 -97L31.6 -97L31.3 -90.5L-31.3 -90.5Z" fill="url(#pt-cyl)" />
    <rect x="-31.3" y="-90.8" width="62.6" height="1.4" fill="#000" opacity="0.25" />
    <rect x="-20" y="-88.5" width="40" height="5.5" rx="1.6" fill="#000" opacity="0.2" />
    <path d="M-15.5 -84L-13 -12" stroke="#fff" stroke-opacity="0.13" stroke-width="5" stroke-linecap="round" />
    ${symbol(stream.symbol, 0, -50, 2.7)}
    ${open
      ? svg`
        <path d="M-30.5 -97L30.5 -97L29.5 -93.5L-29.5 -93.5Z" fill="#0b0c0d" opacity="0.85" />
        <path d="M-31.5 -99L31.5 -99L30.2 -165Q30 -169 26 -169L-26 -169Q-30 -169 -30.2 -165Z" fill=${c} />
        <path d="M-31.5 -99L31.5 -99L30.2 -165Q30 -169 26 -169L-26 -169Q-30 -169 -30.2 -165Z" fill="#000" opacity="0.3" />
        <path d="M-26 -116H26M-26 -134H26M-26 -152H26M0 -103V-166" stroke="#000" stroke-opacity="0.18" stroke-width="1.6" />
        <rect x="-25" y="-112" width="50" height="3.6" rx="1.8" fill=${c} />
        <rect x="-25" y="-112" width="50" height="3.6" rx="1.8" fill="#000" opacity="0.35" />`
      : svg`
        <rect x="-25" y="-114" width="50" height="3.6" rx="1.8" fill=${c} />
        <rect x="-25" y="-114" width="50" height="3.6" rx="1.8" fill="#000" opacity="0.38" />
        <path d="M-33.6 -106Q-33.6 -109.5 -30 -109.5L30 -109.5Q33.6 -109.5 33.6 -106L33.6 -98.5Q33.6 -96.6 31.8 -96.6L-31.8 -96.6Q-33.6 -96.6 -33.6 -98.5Z" fill=${c} />
        <path d="M-33.6 -106Q-33.6 -109.5 -30 -109.5L30 -109.5Q33.6 -109.5 33.6 -106L33.6 -98.5Q33.6 -96.6 31.8 -96.6L-31.8 -96.6Q-33.6 -96.6 -33.6 -98.5Z" fill="url(#pt-lid)" />
        <path d="M-33.6 -106Q-33.6 -109.5 -30 -109.5L30 -109.5Q33.6 -109.5 33.6 -106L33.6 -98.5Q33.6 -96.6 31.8 -96.6L-31.8 -96.6Q-33.6 -96.6 -33.6 -98.5Z" fill="url(#pt-cyl)" opacity="0.7" />
        <rect x="-11" y="-100.4" width="22" height="2.6" rx="1.2" fill="#000" opacity="0.32" />
        <path d="M-30 -108.3H30" stroke="#fff" stroke-opacity="0.3" stroke-width="0.9" />`}
  `;
}

function bagPath(w: number, h: number): string {
  const a = w / 2;
  return (
    `M${n(-a * 0.86)} 0` +
    `C${n(-a * 1.1)} ${n(-h * 0.2)} ${n(-a * 1.12)} ${n(-h * 0.56)} ${n(-a * 0.72)} ${n(-h * 0.75)}` +
    `C${n(-a * 0.46)} ${n(-h * 0.86)} ${n(-a * 0.22)} ${n(-h * 0.86)} ${n(-a * 0.14)} ${n(-h * 0.9)}` +
    `L${n(a * 0.14)} ${n(-h * 0.9)}` +
    `C${n(a * 0.22)} ${n(-h * 0.86)} ${n(a * 0.46)} ${n(-h * 0.86)} ${n(a * 0.72)} ${n(-h * 0.75)}` +
    `C${n(a * 1.12)} ${n(-h * 0.56)} ${n(a * 1.1)} ${n(-h * 0.2)} ${n(a * 0.86)} 0` +
    `Q0 ${n(h * 0.03)} ${n(-a * 0.86)} 0Z`
  );
}

/** One tied trash bag: glossy plastic, gathered at the neck. */
function bag(x: number, w: number, h: number, color: string, flip: number): T {
  const a = w / 2;
  const body = bagPath(w, h);
  const ears =
    `M${n(-a * 0.07)} ${n(-h * 0.97)}C${n(-a * 0.38)} ${n(-h * 1.02)} ${n(-a * 0.55)} ${n(-h * 1.12)} ${n(-a * 0.36)} ${n(-h * 1.15)}` +
    `C${n(-a * 0.18)} ${n(-h * 1.14)} ${n(-a * 0.06)} ${n(-h * 1.05)} 0 ${n(-h * 0.98)}` +
    `C${n(a * 0.1)} ${n(-h * 1.06)} ${n(a * 0.3)} ${n(-h * 1.12)} ${n(a * 0.44)} ${n(-h * 1.08)}` +
    `C${n(a * 0.5)} ${n(-h * 1.02)} ${n(a * 0.3)} ${n(-h * 0.98)} ${n(a * 0.07)} ${n(-h * 0.97)}Z`;
  const neck = `M${n(-a * 0.15)} ${n(-h * 0.895)}L${n(-a * 0.08)} ${n(-h * 0.975)}L${n(a * 0.08)} ${n(-h * 0.975)}L${n(a * 0.15)} ${n(-h * 0.895)}Z`;
  const creases =
    `M${n(-a * 0.1)} ${n(-h * 0.86)}Q${n(-a * 0.42)} ${n(-h * 0.62)} ${n(-a * 0.6)} ${n(-h * 0.22)}` +
    `M${n(a * 0.08)} ${n(-h * 0.86)}Q${n(a * 0.22)} ${n(-h * 0.55)} ${n(a * 0.16)} ${n(-h * 0.12)}` +
    `M${n(a * 0.16)} ${n(-h * 0.84)}Q${n(a * 0.62)} ${n(-h * 0.66)} ${n(a * 0.78)} ${n(-h * 0.36)}`;
  const shine =
    `M${n(-a * 0.62)} ${n(-h * 0.62)}Q${n(-a * 0.76)} ${n(-h * 0.4)} ${n(-a * 0.66)} ${n(-h * 0.18)}` +
    `M${n(-a * 0.2)} ${n(-h * 0.7)}Q${n(-a * 0.34)} ${n(-h * 0.5)} ${n(-a * 0.3)} ${n(-h * 0.34)}`;
  return svg`<g transform=${`translate(${x} 0) scale(${flip} 1)`}>
    <path d=${ears} fill=${color} />
    <path d=${ears} fill="#000" opacity="0.28" />
    <path d=${body} fill=${color} />
    <path d=${body} fill="url(#pt-gloss)" />
    <path d=${creases} fill="none" stroke="#000" stroke-opacity="0.26" stroke-width="1.5" stroke-linecap="round" />
    <path d=${creases} fill="none" stroke="#fff" stroke-opacity="0.1" stroke-width="1" stroke-linecap="round" transform="translate(-1.4 0)" />
    <path d=${shine} fill="none" stroke="#fff" stroke-opacity="0.42" stroke-width="1.6" stroke-linecap="round" />
    <path d=${neck} fill=${color} />
    <path d=${neck} fill="#000" opacity="0.35" />
  </g>`;
}

function bags(color: string): T {
  return svg`
    <ellipse cx="0" cy="0" rx="44" ry="7" fill="url(#pt-contact)" />
    ${bag(15, 44, 56, color, -1)}
    ${bag(-10, 50, 64, color, 1)}
  `;
}

function crate(stream: Stream, emptied: boolean): T {
  const c = stream.color;
  const front = "M-30.5 -38L30.5 -38L27.2 -1.5Q27 0 25.5 0L-25.5 0Q-27 0 -27.2 -1.5Z";
  return svg`
    <ellipse cx="0" cy="0" rx="36" ry="6" fill="url(#pt-contact)" />
    <path d="M-30.5 -38L30.5 -38L28.5 -44.5L-28.5 -44.5Z" fill=${c} />
    <path d="M-30.5 -38L30.5 -38L28.5 -44.5L-28.5 -44.5Z" fill="#000" opacity="0.5" />
    ${emptied
      ? nothing
      : svg`<g>
          <rect x="-24" y="-56" width="9" height="20" rx="3.5" fill="#4f8a5b" />
          <rect x="-22" y="-61" width="5" height="6" rx="1.2" fill="#3e6f48" />
          <rect x="-22.5" y="-54" width="2" height="15" fill="#fff" opacity="0.25" />
          <path d="M-12 -40L-10 -55L14 -52L13 -39Z" fill="#e6e4dd" />
          <path d="M-9 -50L11 -47.6M-9.4 -46.5L10.6 -44.5" stroke="#8b8a86" stroke-width="0.9" />
          <rect x="15" y="-50" width="9" height="12" rx="1.5" fill="#b8bec4" />
          <rect x="15" y="-50" width="9" height="2" fill="#7e868d" />
          <rect x="17" y="-48" width="2" height="9" fill="#fff" opacity="0.35" />
        </g>`}
    <path d=${front} fill=${c} />
    <path d=${front} fill="url(#pt-cyl)" />
    <path d=${front} fill="url(#pt-ao)" />
    <path d="M-30.5 -38L30.5 -38L30.2 -34.5L-30.2 -34.5Z" fill="#fff" opacity="0.14" />
    <ellipse cx="-20" cy="-30" rx="5" ry="1.8" fill="#000" opacity="0.4" />
    <ellipse cx="20" cy="-30" rx="5" ry="1.8" fill="#000" opacity="0.4" />
    ${symbol(stream.symbol, 0, -15, 1.8)}
  `;
}

function symbol(kind: Stream["symbol"], x: number, y: number, s: number): T | typeof nothing {
  if (kind === "recycle") {
    return svg`<g transform=${`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
      <path d="M-4.6 0.4A4.6 4.6 0 0 1 3.6 -2.9" />
      <path d="M1.4 -4.6L3.8 -2.8L1.2 -1.4" />
      <path d="M4.6 -0.4A4.6 4.6 0 0 1 -3.6 2.9" />
      <path d="M-1.4 4.6L-3.8 2.8L-1.2 1.4" />
    </g>`;
  }
  if (kind === "leaf") {
    return svg`<g transform=${`translate(${x} ${y}) scale(${s})`} opacity="0.85">
      <path d="M-4.5 4C-5 -3 0 -5.5 5 -5.5C5 1 1 4.6 -4.5 4Z" fill="#fff" />
      <path d="M-4 3.5L2.5 -3" stroke="#000" stroke-opacity="0.25" stroke-width="0.8" />
    </g>`;
  }
  return nothing;
}

/** Outlines of the containers, for showing where they go. */
const SILHOUETTE: Record<Stream["kind"], string> = {
  cart: "M-33.6 -109.5L33.6 -109.5L33.6 -97L25.6 -5Q25 0 20 0L-20 0Q-25 0 -25.6 -5L-33.6 -97Z",
  bags: "M-31 0C-38 -18 -36 -44 -20 -54L-14 -66L-4 -70L2 -62C10 -58 22 -52 30 -42C38 -30 38 -12 34 0Z",
  crate: "M-30.5 -44.5L30.5 -44.5L30.5 -38L27 0L-27 0L-30.5 -38Z",
};

// ---------- Placing things ----------

export interface Placement {
  x: number;
  y: number;
  /** Centimetres to scene units. */
  k: number;
}

/** Where each container stands, in world metres: its centre on the ground. */
export interface Spot {
  x: number;
  y: number;
  z: number;
}

/** Containers side by side: on the gravel pad left of the garage between pickups, centred on the curb spot on pickup day. */
export function spots(items: Stream[], atCurb: boolean): Spot[] {
  const gap = 0.16;
  const widths = items.map((s) => WIDTH[s.kind]);
  const total = widths.reduce((a, b) => a + b, 0) + gap * Math.max(0, items.length - 1);
  const z = atCurb ? CURB_SPOT.z : HOME.z;
  const y = atCurb ? SIDEWALK_Y : 0;
  let x = atCurb ? CURB_SPOT.x - total / 2 : Math.min(HOME.right, HOME.x + total / 2) - total;
  return widths.map((w) => {
    const spot = { x: x + w / 2, y, z };
    x += w + gap;
    return spot;
  });
}

/** The same spots on the scene. */
export function placements(items: Stream[], atCurb: boolean): Placement[] {
  return spots(items, atCurb).map(({ x, y, z }) => {
    const [sx, sy] = project(x, y, z);
    return { x: sx, y: sy, k: scaleAt(z) / 100 };
  });
}

/** The way out to the curb: off the pad left of the garage, across the driveway on a slant, along the sidewalk. World metres. */
export function walkRoute(): Array<[number, number, number]> {
  return smooth([
    [HOME.x + 0.5, 0, HOME.z - 0.7],
    [DRIVEWAY.left - 0.1, 0, 17.9],
    [DRIVEWAY.left + 3.6, 0, 15.6],
    [DRIVEWAY.right - 1.1, SIDEWALK_Y, 13.75],
    [CURB_SPOT.x - 1.1, SIDEWALK_Y, CURB_SPOT.z + 0.3],
  ]);
}

/** Where everything goes tonight: outlines at the curb and a dotted path down the driveway. */
export function guides(items: Stream[]): T {
  const curb = placements(items, true);
  const home = placements(items, false);
  const from = home[0];
  const pts = walkRoute().map(([x, y, z]) => project(x, y, z));
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${n(x)} ${n(y)}`).join("");
  const [ax, ay] = pts[pts.length - 1];
  const [bx, by] = pts[pts.length - 3];
  const angle = (Math.atan2(ay - by, ax - bx) * 180) / Math.PI;
  return svg`<filter id="guide-shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="0.3" stdDeviation="0.6" flood-color="#000" flood-opacity="0.5" />
    </filter>
    <g class="guides" filter="url(#guide-shadow)">
    ${from ? svg`<ellipse cx=${n(from.x)} cy=${n(from.y)} rx="9" ry="1.8" class="spot" />` : nothing}
    ${items.map((item, i) => {
      const p = curb[i];
      return svg`
        <ellipse cx=${n(p.x)} cy=${n(p.y)} rx=${n(BOX[item.kind][0] * p.k * 0.95)} ry=${n(p.k * 9)} class="spot" />
        <path d=${SILHOUETTE[item.kind]} transform=${`translate(${n(p.x)} ${n(p.y)}) scale(${n(p.k)})`} class="ghost" />`;
    })}
    <path d=${d} class="march" />
    <path d="M-3.2 -2.6L1.6 0L-3.2 2.6" transform=${`translate(${n(ax)} ${n(ay)}) rotate(${n(angle)})`} class="arrow" />
  </g>`;
}

/** A Catmull-Rom curve through world points. */
function smooth(points: Array<[number, number, number]>): Array<[number, number, number]> {
  const out: Array<[number, number, number]> = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    for (let t = 0; t < 1; t += 0.125) {
      const t2 = t * t;
      const t3 = t2 * t;
      out.push([0, 1, 2].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)) as [number, number, number]);
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

// ---------- The truck ----------

const TRUCK_SCALE = (scaleAt(TRUCK_Z) * 0.78) / 100;
/** Where the truck's front bumper is on pickup morning (see TRUCK_FRONT_X). */
const TRUCK_X = project(TRUCK_FRONT_X, 0, TRUCK_Z)[0];

/**
 * A rear-loading garbage truck, drawn heading left in centimetres from its front bumper, and
 * mirrored to head right toward the containers.
 */
export function truck(animate: boolean, lit: boolean, grade: string | undefined): T {
  const body = "#2f5d3b";
  const cab = "#e7eaec";
  const wheel = (x: number) => svg`
    <circle cx=${x} cy="-52" r="54" fill="url(#pt-tire)" />
    <circle cx=${x} cy="-52" r="40" fill="#24282b" />
    <circle cx=${x} cy="-52" r="27" fill="#9aa1a7" />
    <circle cx=${x} cy="-52" r="27" fill="url(#pt-panel)" />
    <circle cx=${x} cy="-52" r="9" fill="#5b6268" />
    ${[0, 1, 2, 3, 4, 5].map((i) => svg`<circle cx=${n(x + Math.cos(i * 1.047) * 17)} cy=${n(-52 + Math.sin(i * 1.047) * 17)} r="2.4" fill="#4a5055" />`)}`;
  const boxPath = "M252 -76L252 -318Q252 -336 272 -336L768 -336Q790 -336 792 -316L800 -76Z";
  const hopper = "M786 -330Q846 -318 870 -246L884 -120Q886 -72 862 -64L790 -64Z";
  const cabPath = "M8 -62L8 -252Q11 -300 56 -302L236 -302L240 -62Z";
  return svg`<g class=${animate ? "truck driving" : "truck"}>
    <g transform=${`translate(${n(TRUCK_X)} ${n(groundY(TRUCK_Z))}) scale(${(-TRUCK_SCALE).toFixed(4)} ${TRUCK_SCALE.toFixed(4)})`}>
      <ellipse cx="440" cy="0" rx="480" ry="20" fill="url(#pt-contact)" />
      <g filter=${grade ? "url(#grade-actors)" : nothing}>
        <rect x="18" y="-92" width="850" height="34" fill="#1c1f22" />
        <path d=${boxPath} fill=${body} />
        <path d=${boxPath} fill="url(#pt-panel)" />
        <path d="M330 -330V-82M410 -334V-80M490 -334V-79M570 -334V-78M650 -334V-77M730 -334V-77" stroke="#000" stroke-opacity="0.2" stroke-width="5" />
        <path d="M334 -330V-82M414 -334V-80M494 -334V-79M574 -334V-78M654 -334V-77M734 -334V-77" stroke="#fff" stroke-opacity="0.07" stroke-width="3" />
        <rect x="252" y="-140" width="548" height="16" fill="#f2f3ee" opacity="0.9" />
        <rect x="252" y="-124" width="548" height="6" fill="#d9a21a" />
        <path d=${hopper} fill=${body} />
        <path d=${hopper} fill="#000" opacity="0.22" />
        <path d="M806 -190Q846 -184 864 -150L872 -96L806 -96Z" fill="#111416" />
        <rect x="858" y="-230" width="10" height="34" rx="3" fill="#c0392b" />
        <path d=${cabPath} fill=${cab} />
        <path d=${cabPath} fill="url(#pt-panel)" />
        <path d="M18 -270Q20 -290 54 -292L96 -292L96 -176L18 -176Z" fill="url(#pt-glass)" />
        <path d="M108 -290L200 -290L200 -182L108 -182Z" fill="url(#pt-glass)" />
        <path d="M30 -286L60 -286L26 -200Z" fill="#fff" opacity="0.14" />
        <path d="M102 -296V-70M206 -296V-70" stroke="#000" stroke-opacity="0.2" stroke-width="3" />
        <rect x="150" y="-160" width="24" height="6" rx="3" fill="#8c9296" />
        <rect x="104" y="-112" width="92" height="44" fill="#2a2e31" />
        <path d="M110 -96H190M110 -82H190" stroke="#55595d" stroke-width="3" />
        <rect x="-8" y="-96" width="54" height="34" rx="4" fill="#3b3f43" />
        <rect x="2" y="-128" width="16" height="22" rx="3" fill=${lit ? "#fff7da" : "#d6dade"} />
        <path d="M8 -240L-26 -238L-26 -186L-14 -186L-14 -228L8 -228Z" fill="#2a2e31" />
        <rect x="-36" y="-238" width="14" height="44" rx="3" fill="#2a2e31" />
        <rect x="300" y="-122" width="110" height="42" rx="20" fill="#b9bfc4" />
        <rect x="300" y="-122" width="110" height="42" rx="20" fill="url(#pt-panel)" />
        <rect x="186" y="-118" width="12" height="70" fill="#141618" />
        ${wheel(126)}
        ${wheel(612)}
        ${wheel(722)}
      </g>
      <rect x="150" y="-322" width="30" height="20" rx="5" class="beacon" fill="#ffb21f" />
      ${lit
        ? svg`
          <circle cx="165" cy="-312" r="46" fill="url(#pt-amber)" class="beacon" opacity="0.7" />
          <path d="M4 -118L-520 -40L-520 40L4 -104Z" fill="url(#pt-beam)" />
          <circle cx="10" cy="-117" r="22" fill="url(#pt-amber)" opacity="0.5" />`
        : nothing}
    </g>
  </g>`;
}
