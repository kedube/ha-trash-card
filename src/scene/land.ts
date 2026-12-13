import { svg, nothing, type SVGTemplateResult } from "lit";
import { SEASONS, SKIES, matrix, type SeasonLook } from "./palette";
import {
  BIN_PAD,
  CURB_SPOT,
  CURB_Z,
  DRIVEWAY,
  LAMP,
  LAMP_LIGHT_Y,
  MAILBOX,
  MAPLE,
  SCENE_WIDTH,
  SIDEWALK_BACK_Z,
  SIDEWALK_Y,
  VERGE_BACK_Z,
  groundRect,
  groundY,
  n,
  path,
  project,
  random,
  scaleAt,
  type Season,
  type Sky,
} from "./world";

import { GARAGE, SHRUBS, SHRUB_Z, STONES, WALL, WING, hillY } from "./home";
import { GLOWS, house, houseDefs, houseLights } from "./house";

type T = SVGTemplateResult;

/** The land: woods, lawn, house, maple, street. Drawn once per change of light or season. */
export function landLayer(sky: Sky, season: Season): T {
  const look = SKIES[sky];
  const s = SEASONS[season];
  return svg`
    <defs>
      ${look.grade ? svg`<filter id="grade-land" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=${matrix(look.grade)} /></filter>` : nothing}
      ${texture("tex-grass", "0.9 0.28", 0.55, 11, 3)}
      ${texture("tex-snow", "0.02 0.07", 0.1, 5, 3)}
      ${texture("tex-fine", "1.3", 0.5, 7, 2)}
      ${texture("tex-stone", "0.7 0.35", 0.42, 3, 3)}
      ${texture("tex-roof", "0.05 1.1", 0.38, 13, 2)}
      <filter id="leafy" filterUnits="userSpaceOnUse" x="-60" y="-80" width="600" height="300" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="3" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d" />
        <feColorMatrix in="n" type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" result="g" />
        <feComposite in="d" in2="g" operator="arithmetic" k1="1.1" k2="0.45" result="t" />
        <feComposite in="t" in2="d" operator="in" />
      </filter>
      <filter id="leafy-far" filterUnits="userSpaceOnUse" x="-60" y="0" width="600" height="140" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="8" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" result="d" />
        <feGaussianBlur in="d" stdDeviation="0.35" />
      </filter>
      <filter id="leafy-near" filterUnits="userSpaceOnUse" x="-60" y="0" width="600" height="140" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="5" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3.6" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6" /></filter>
      <linearGradient id="lawn" gradientUnits="userSpaceOnUse" x1="0" y1="114" x2="0" y2="170">
        <stop offset="0" stop-color=${s.lawn[0]} />
        <stop offset="1" stop-color=${s.lawn[1]} />
      </linearGradient>
      <linearGradient id="road" gradientUnits="userSpaceOnUse" x1="0" y1="178" x2="0" y2="210">
        <stop offset="0" stop-color=${s.road[0]} />
        <stop offset="1" stop-color=${s.road[1]} />
      </linearGradient>
      <linearGradient id="distance" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="122">
        <stop offset="0" stop-color="#c9d6e2" stop-opacity="0" />
        <stop offset="0.75" stop-color="#c9d6e2" stop-opacity="0.32" />
        <stop offset="1" stop-color="#d6e0e8" stop-opacity="0.6" />
      </linearGradient>
      <linearGradient id="roof" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="96">
        <stop offset="0" stop-color="#6e7277" />
        <stop offset="1" stop-color="#474a4f" />
      </linearGradient>
      <linearGradient id="roof-snow" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="96">
        <stop offset="0" stop-color="#e1e8f0" />
        <stop offset="1" stop-color="#f6f8fb" />
      </linearGradient>
      <linearGradient id="eave-shadow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.38" />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#9db3c6" />
        <stop offset="0.38" stop-color="#5a6c7d" />
        <stop offset="1" stop-color="#262d35" />
      </linearGradient>
      <linearGradient id="glass-lit" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe4a8" />
        <stop offset="1" stop-color="#f0a248" />
      </linearGradient>
      <linearGradient id="trunk" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#6a625c" />
        <stop offset="0.45" stop-color="#4c4540" />
        <stop offset="1" stop-color="#2f2a27" />
      </linearGradient>
      ${houseDefs()}
      <radialGradient id="ground-shadow">
        <stop offset="0" stop-color="#000" stop-opacity="0.55" />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>

    <g filter=${look.grade ? "url(#grade-land)" : nothing}>
      ${ground(s, look.sun)}
      ${woods(season, s, s.snow ? "#d3dbe3" : "#c4d1dc")}
      <rect y="40" width=${SCENE_WIDTH} height="86" fill="url(#distance)" />
      ${bank(s)}
      ${maple(season, s, look.sun)}
      ${house()}
      ${shrubs(season, s)}
      ${lampPost(look.lights)}
      ${mailbox()}
      ${s.snow ? snowbanks() : nothing}
      ${s.litter ? litter(s.litter) : nothing}
    </g>
    ${look.lights ? lights() : nothing}
  `;
}

/** Light from windows and lamps, added over everything beneath. Shown in a layer that brightens what it covers. */
export function glowLayer(sky: Sky): T | undefined {
  if (!SKIES[sky].lights) return undefined;
  const night = sky === "night";
  const [lx, ly] = project(LAMP.x, LAMP_LIGHT_Y, LAMP.z);
  const [px, py] = project(CURB_SPOT.x - 0.6, SIDEWALK_Y, CURB_SPOT.z + 0.3);
  const [bx, by] = project(CURB_SPOT.x, 0.55, CURB_SPOT.z);
  const pool = scaleAt(CURB_SPOT.z);
  const strength = night ? 1 : 0.6;
  return svg`
    <defs>
      <radialGradient id="warm">
        <stop offset="0" stop-color="#ffcf7d" stop-opacity="0.9" />
        <stop offset="0.35" stop-color="#ffb35c" stop-opacity="0.32" />
        <stop offset="1" stop-color="#ff9c40" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="lamp">
        <stop offset="0" stop-color="#fff0c8" stop-opacity="1" />
        <stop offset="0.12" stop-color="#ffd690" stop-opacity="0.55" />
        <stop offset="0.5" stop-color="#ffb866" stop-opacity="0.14" />
        <stop offset="1" stop-color="#ffa64d" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g opacity=${strength}>
      ${GLOWS.windows.map(([x, y, z]) => {
        const [cx, cy] = project(x, y, z);
        const [gx, gy] = project(x, 0.35, z - 1.2);
        const k = scaleAt(z);
        return svg`
          <ellipse cx=${n(cx)} cy=${n(cy)} rx=${n(k * 1.0)} ry=${n(k * 1.2)} fill="url(#warm)" opacity="0.5" />
          <ellipse cx=${n(gx)} cy=${n(gy)} rx=${n(k * 0.8)} ry="2.6" fill="url(#warm)" opacity="0.3" />`;
      })}
      ${GLOWS.lanterns.map(([x, y, z]) => {
        const [cx, cy] = project(x, y, z);
        return svg`<circle cx=${n(cx)} cy=${n(cy)} r="12" fill="url(#lamp)" opacity="0.75" />`;
      })}
      ${(() => {
        const [cx, cy] = project(...GLOWS.porchFloor);
        return svg`<ellipse cx=${n(cx)} cy=${n(cy)} rx="34" ry="4" fill="url(#warm)" opacity="0.35" />`;
      })()}
      <circle cx=${n(lx)} cy=${n(ly)} r="46" fill="url(#lamp)" />
      <ellipse cx=${n(px)} cy=${n(py)} rx=${n(pool * 3)} ry="15" fill="url(#warm)" opacity="0.75" />
      <ellipse cx=${n(bx)} cy=${n(by)} rx=${n(pool * 1.3)} ry=${n(pool * 0.9)} fill="url(#warm)" opacity="0.3" />
    </g>
  `;
}

// ---------- Materials ----------

/** A filter that gives a surface grain: it scales brightness by fractal noise, about ±amount/3. */
function texture(id: string, frequency: string, amount: number, seed: number, octaves: number): T {
  return svg`<filter id=${id} filterUnits="userSpaceOnUse" x="-40" y="-40" width="560" height="290" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=${frequency} numOctaves=${octaves} seed=${seed} />
    <feColorMatrix type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" result="grey" />
    <feComposite in="SourceGraphic" in2="grey" operator="arithmetic" k1=${amount * 2} k2=${1 - amount} result="textured" />
    <feComposite in="textured" in2="SourceGraphic" operator="in" />
  </filter>`;
}

// ---------- Woods ----------

const cache = new Map<string, unknown>();
function memo<V>(key: string, make: () => V): V {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key) as V;
}

/** Smooth 1D value noise from 0 to 1, for skylines that rise and fall naturally. */
function noise(seed: number): (x: number) => number {
  const r = random(seed);
  const lattice = Array.from({ length: 64 }, r);
  return (x: number) => {
    const i = Math.floor(x);
    const t = x - i;
    const a = lattice[((i % 64) + 64) % 64];
    const b = lattice[(((i + 1) % 64) + 64) % 64];
    return a + (b - a) * t * t * (3 - 2 * t);
  };
}

/** Blends two #rrggbb colours: t = 0 is a, 1 is b. */
function mix(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}

/** A circle as path data, so many can share one path. */
const disc = (x: number, y: number, r: number) =>
  `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0`;

/** A spruce: a narrow spire of ragged tiers. */
function spruce(x: number, top: number, base: number, width: number, r: () => number): string {
  const h = base - top;
  const tiers = 8;
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 1; i <= tiers; i++) {
    const t = i / tiers;
    const y = top + h * (0.04 + 0.86 * t);
    const w = width * (0.12 + 0.88 * Math.pow(t, 0.9));
    left.push(`L${n(x - w * (0.85 + r() * 0.3))} ${n(y)}L${n(x - w * 0.5)} ${n(y - h * 0.025)}`);
    right.unshift(`L${n(x + w * 0.5)} ${n(y - h * 0.025)}L${n(x + w * (0.85 + r() * 0.3))} ${n(y)}`);
  }
  return `M${n(x)} ${n(top)}${left.join("")}L${n(x - width * 0.15)} ${n(base)}L${n(x + width * 0.15)} ${n(base)}${right.join("")}Z`;
}

/** Rows of woods behind the house, from far to near: hazier, lighter and less detailed with distance. */
const ROWS = [
  { z: 170, haze: 0.62 },
  { z: 105, haze: 0.38 },
  { z: 68, haze: 0.14 },
];

interface WoodsRow {
  /** Path data for deciduous crowns, by tone. */
  tones: string[];
  conifers: string;
  /** The whole row's outline, for shading it. */
  top: number;
  base: number;
}

function woodsGeometry(tones: number): WoodsRow[] {
  return memo(`woods-${tones}`, () =>
    ROWS.map((row, ri) => {
      const r = random(31 + ri * 7);
      const skyline = noise(5 + ri);
      const base = groundY(row.z);
      const k = scaleAt(row.z);
      const paths = Array.from({ length: tones }, () => "");
      let conifers = "";
      let top = base;
      for (let x = -30; x < 510; ) {
        const conifer = r() < 0.13;
        if (conifer) {
          const h = (15 + r() * 8) * k;
          conifers += spruce(x, base - h, base + 1, (1.7 + r() * 0.6) * k, r);
          top = Math.min(top, base - h);
          x += (1 + r()) * k;
          continue;
        }
        // Tree height follows a slow swell, so the skyline has hollows and rises.
        const h = (8 + skyline(x / (k * 7)) * 8 + r() * 2.5) * k;
        const radius = (1.9 + r() * 1.5) * k;
        const crownTop = base - h;
        const tone = Math.floor(r() * tones);
        // A crown of a few lobes, and a body down to the ground.
        let d = `M${n(x - radius * 0.9)} ${n(base + 1)}L${n(x - radius * 0.9)} ${n(crownTop + radius)}L${n(x + radius * 0.9)} ${n(crownTop + radius)}L${n(x + radius * 0.9)} ${n(base + 1)}Z`;
        for (let i = 0; i < 4; i++) {
          const a = -Math.PI / 2 + (r() - 0.5) * 2.4;
          const lobe = radius * (0.45 + r() * 0.3);
          d += disc(x + Math.cos(a) * radius * 0.5, crownTop + radius + Math.sin(a) * radius * 0.55, lobe);
        }
        paths[tone] += d;
        top = Math.min(top, crownTop);
        x += radius * (0.55 + r() * 0.6);
      }
      return { tones: paths, conifers, top, base };
    }),
  );
}

function woods(season: Season, s: SeasonLook, haze: string): T {
  const rows = woodsGeometry(s.woods.length);
  const winter = season === "winter";
  return svg`
    <linearGradient id="understory" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.1" />
      <stop offset="0.5" stop-color="#000" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity="0.4" />
    </linearGradient>
    ${rows.map((row, i) => {
      const fade = ROWS[i].haze;
      return svg`<g filter=${i === rows.length - 1 ? "url(#leafy-near)" : "url(#leafy-far)"} opacity=${winter && i < 2 ? 0.9 : 1}>
        ${row.tones.map((d, t) => svg`<path d=${d} fill=${mix(s.woods[t], haze, fade)} />`)}
        <path d=${row.conifers} fill=${mix(s.conifer, haze, fade * 0.85)} />
        <rect x="-30" y=${n(row.top)} width="540" height=${n(row.base - row.top + 1)} fill="url(#understory)" clip-path=${`url(#row-${i})`} />
        <clipPath id=${`row-${i}`}>${row.tones.map((d) => svg`<path d=${d} />`)}<path d=${row.conifers} /></clipPath>
      </g>`;
    })}
  `;
}

// ---------- Ground ----------

function ground(s: SeasonLook, sun: number): T {
  const snow = s.snow;
  const roadTop = groundY(CURB_Z);
  const [mx, my] = project(MAPLE.x + 2.6, 0, MAPLE.z + 0.6);
  return svg`
    <rect y="100" width=${SCENE_WIDTH} height="80" fill="url(#lawn)" filter=${snow ? "url(#tex-snow)" : "url(#tex-grass)"} />
    ${sun > 0 && !snow ? svg`<ellipse cx=${n(mx)} cy=${n(my)} rx="64" ry="8" fill="url(#ground-shadow)" opacity=${0.55 * sun} />` : nothing}

    ${driveway(snow)}
    ${steppingStones(snow)}

    <path d=${groundRect(-60, 60, SIDEWALK_BACK_Z, VERGE_BACK_Z, 0.05)} fill=${s.verge} filter=${snow ? "url(#tex-snow)" : "url(#tex-grass)"} />
    <path d=${groundRect(-60, 60, CURB_Z + 0.15, SIDEWALK_BACK_Z, SIDEWALK_Y)} fill=${snow ? "#a9aaa7" : "#bab6ad"} filter="url(#tex-stone)" />
    <path d=${sidewalkJoints()} stroke="#000" stroke-opacity="0.18" stroke-width="0.45" fill="none" />
    ${snow
      ? svg`<path d=${groundRect(-60, 60, SIDEWALK_BACK_Z - 0.18, SIDEWALK_BACK_Z, SIDEWALK_Y + 0.02)} fill="#eef2f5" />`
      : nothing}
    <path d=${groundRect(-60, 60, CURB_Z, CURB_Z + 0.15, SIDEWALK_Y)} fill="#a7a6a0" />
    <path d=${path([[-60, SIDEWALK_Y, CURB_Z], [60, SIDEWALK_Y, CURB_Z], [60, 0, CURB_Z], [-60, 0, CURB_Z]])} fill="#77766f" />
    <rect y=${n(roadTop)} width=${SCENE_WIDTH} height=${n(212 - roadTop)} fill="url(#road)" filter="url(#tex-fine)" />
    <rect y=${n(roadTop)} width=${SCENE_WIDTH} height="1.6" fill="#000" opacity="0.22" />
    ${snow ? svg`<path d=${saltStreaks()} stroke="#fff" stroke-opacity="0.13" stroke-width="1.2" fill="none" />` : nothing}
    <ellipse cx="318" cy="199" rx="13" ry="2.4" fill="#2e3033" opacity="0.7" />
    <ellipse cx="318" cy="198.6" rx="12" ry="2" fill="none" stroke="#6c6f73" stroke-opacity="0.5" stroke-width="0.4" />
  `;
}

function sidewalkJoints(): string {
  let d = "";
  for (let x = -12; x <= 18; x += 1.5) d += path([[x, SIDEWALK_Y, CURB_Z + 0.15], [x, SIDEWALK_Y, SIDEWALK_BACK_Z]], false);
  return d;
}

function saltStreaks(): string {
  const r = random(4);
  let d = "";
  for (let i = 0; i < 16; i++) {
    const y = 181 + r() * 26;
    const x = r() * 480;
    d += `M${n(x)} ${n(y)}h${n(20 + r() * 60)}`;
  }
  return d;
}

/** Crushed stone from the street to the garage, edged with granite setts along the lawn. */
function driveway(snow: boolean): T {
  const { left, right, garageLeft, garageRight, garageZ } = DRIVEWAY;
  const y = 0.02;
  const outline: Array<[number, number, number]> = [
    [left, y, SIDEWALK_BACK_Z],
    [right, y, SIDEWALK_BACK_Z],
    [garageRight, y, garageZ],
    [garageLeft, y, garageZ],
    [garageLeft, y, 20.8],
    [left - 0.7, y, 16.5],
  ];
  // The gravel pad left of the garage where the bins stand.
  const pad = path(BIN_PAD.map(([x, z]) => [x, y, z]));
  let setts = "";
  for (let z = SIDEWALK_BACK_Z + 0.1; z < garageZ - 0.3; z += 0.23) {
    const x = right + ((garageRight - right) * (z - SIDEWALK_BACK_Z)) / (garageZ - SIDEWALK_BACK_Z) + 0.08;
    setts += path([[x - 0.07, 0.04, z], [x + 0.07, 0.04, z], [x + 0.07, 0.04, z + 0.2], [x - 0.07, 0.04, z + 0.2]]);
  }
  return svg`
    <path d=${path(outline) + pad} fill=${snow ? "#9d9a93" : "#aaa395"} filter="url(#tex-fine)" />
    ${snow ? svg`<path d=${path(outline) + pad} fill="#e7ecf1" opacity="0.45" filter="url(#tex-snow)" />` : nothing}
    <path d=${groundRect(GARAGE.left, GARAGE.right, garageZ - 0.32, garageZ, 0.03)} fill="#8d8a84" filter="url(#tex-stone)" />
    <path d=${groundRect(WING.left, WING.right, garageZ - 0.32, WING.front, 0.03)} fill="#8d8a84" filter="url(#tex-stone)" />
    <path d=${setts} fill="#8f8d87" stroke="#000" stroke-opacity="0.2" stroke-width="0.25" />
    ${snow
      ? svg`
        <path d=${path([[left - 1.2, 0.05, SIDEWALK_BACK_Z + 0.5], [left - 0.2, 0.05, SIDEWALK_BACK_Z + 0.5], [left - 0.65, 0.05, 17.9], [left - 1.55, 0.05, 17.9]])} fill="#eef2f5" filter="url(#tex-snow)" />
        <path d=${path([[right + 0.15, 0.05, SIDEWALK_BACK_Z + 0.5], [right + 0.95, 0.05, SIDEWALK_BACK_Z + 0.5], [garageRight + 0.9, 0.05, 21.4], [garageRight + 0.15, 0.05, 21.4]])} fill="#eef2f5" filter="url(#tex-snow)" />`
      : nothing}
  `;
}

/** Stepping stones across the lawn from the driveway to the porch step. Under snow they're gone. */
function steppingStones(snow: boolean): T | typeof nothing {
  if (snow) return nothing;
  const r = random(62);
  const d = STONES.map(([x, z, size]) => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + r() * 0.3;
      const k = size * (0.4 + r() * 0.14);
      pts.push([x + Math.cos(a) * k * 1.15, 0.035, z + Math.sin(a) * k * 0.85]);
    }
    return path(pts);
  }).join("");
  return svg`<path d=${d} fill="#a19d95" filter="url(#tex-stone)" /><path d=${d} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.3" />`;
}

/** Plowed snow along the curb, broken at the driveway and where the containers go. */
function snowbanks(): T {
  const r = random(17);
  const bank = (x0: number, x1: number) => {
    const pts: Array<[number, number, number]> = [];
    for (let x = x0; x <= x1; x += 0.35) pts.push([x, 0.32 + r() * 0.28 + Math.sin(x * 1.7) * 0.06, CURB_Z + 0.05]);
    const top = pts.map(([x, y, z], i) => {
      const [sx, sy] = project(x, y, z);
      return `${i ? "L" : "M"}${n(sx)} ${n(sy)}`;
    });
    const [ex, ey] = project(x1 + 0.2, 0, CURB_Z);
    const [sx, sy] = project(x0 - 0.2, 0, CURB_Z);
    return `${top.join("")}L${n(ex)} ${n(ey)}L${n(sx)} ${n(sy)}Z`;
  };
  return svg`
    <linearGradient id="bank" gradientUnits="userSpaceOnUse" x1="0" y1="160" x2="0" y2="180">
      <stop offset="0" stop-color="#f2f5f8" />
      <stop offset="0.6" stop-color="#d9dde2" />
      <stop offset="1" stop-color="#a3a6a8" />
    </linearGradient>
    <g fill="url(#bank)" filter="url(#tex-snow)">
      <path d=${bank(-16, DRIVEWAY.left - 0.6)} />
      <path d=${bank(0.65, 18)} />
    </g>
  `;
}

function litter(colors: string[]): T {
  const r = random(31);
  const groups: string[] = colors.map(() => "");
  for (let i = 0; i < 240; i++) {
    // More on the lawn below the maple's bank; the rest over the front lawn and in the gutter.
    const near = r() < 0.5;
    const x = near ? MAPLE.x + (r() - 0.25) * 8 : -14 + r() * 32;
    const z = near ? VERGE_BACK_Z + r() * 6 : i % 5 === 0 ? CURB_Z - 0.1 - r() * 0.5 : VERGE_BACK_Z + r() * 5.5;
    if (x > DRIVEWAY.garageLeft - 0.7 && x < DRIVEWAY.right + 0.2 && z > CURB_Z) continue;
    if (x > -13.1 && x < DRIVEWAY.garageLeft && z > 18.3) continue;
    if (z > SHRUB_Z - 0.4 || (x < GARAGE.left && z > WALL.rows[0].z - 0.6)) continue;
    const [sx, sy] = project(x, 0.03, z);
    const k = scaleAt(z) * 0.06;
    groups[i % colors.length] += `M${n(sx - k)} ${n(sy)}a${n(k)} ${n(k * 0.5)} 0 1 0 ${n(k * 2)} 0a${n(k)} ${n(k * 0.5)} 0 1 0 -${n(k * 2)} 0`;
  }
  return svg`${groups.map((d, i) => svg`<path d=${d} fill=${colors[i]} opacity="0.9" />`)}`;
}

// ---------- The bank beside the garage ----------

/** The wooded bank left of the garage and its two tiers of granite boulders. */
function bank(s: SeasonLook): T {
  const x1 = GARAGE.left - 0.1;
  const r = random(19);
  // The bank's face: from its top edge down to the step between the tiers.
  const top: Array<[number, number, number]> = [];
  for (let x = -24; x <= x1; x += 0.6) top.push([x, hillY(x, 23.6), 23.6]);
  const slope = path([...top, [x1, WALL.step.y, WALL.step.z1], [-24, WALL.step.y, WALL.step.z1]]);
  // The bank's top, running back into the woods.
  const back: Array<[number, number, number]> = [];
  for (let x = x1; x >= -24; x -= 1.2) back.push([x, hillY(x, 45), 45]);
  const hilltop = path([...top, ...back]);
  const ground = s.snow ? "#e9eef3" : "#5d5238";
  const rows = WALL.rows.map(({ z, y, height }, i) => {
    const stones: T[] = [];
    let x = -24 - (i % 2) * 0.4;
    while (x < x1 - 0.2) {
      const big = r() < 0.18 ? 1.35 : 1;
      const w = (0.65 + r() * 0.95) * big;
      const h = height * (0.42 + r() * 0.24) * big;
      const cx = Math.min(x + w / 2, x1 - w * 0.42);
      stones.push(boulder(cx, y + h * 0.86, z + (r() - 0.5) * 0.3, w * 0.55, h, r, s.snow));
      x += w * (0.8 + r() * 0.12);
    }
    return stones;
  });
  // Back to front: the upper tier, the planted step, then the lower tier.
  return svg`<g class="bank">
    <path d=${hilltop} fill=${s.snow ? "#dfe5ec" : "#4f4632"} filter=${s.snow ? "url(#tex-snow)" : "url(#tex-grass)"} />
    <path d=${slope} fill=${ground} filter=${s.snow ? "url(#tex-snow)" : "url(#tex-grass)"} />
    ${rows[2]}
    ${rows[1]}
    <path d=${groundRect(-24, x1, WALL.step.z0, WALL.step.z1, WALL.step.y)} fill=${ground} filter=${s.snow ? "url(#tex-snow)" : "url(#tex-grass)"} />
    ${rows[0]}
  </g>`;
}

/** A granite boulder face-on: a lumpy, squarish outline from half its height below its middle to its full height above. */
function boulder(x: number, y: number, z: number, rx: number, ry: number, r: () => number, snow: boolean): T {
  const [cx, cy] = project(x, y, z);
  const k = scaleAt(z);
  const pts: string[] = [];
  const seed = r() * 6.28;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    // Squarer than an ellipse, with lumps; flat where it sits.
    const sq = 1 / Math.pow(Math.pow(Math.abs(c), 4) + Math.pow(Math.abs(s), 4), 1 / 4);
    const lump = 1 + 0.09 * Math.sin(a * 3 + seed) + 0.05 * Math.sin(a * 5 + seed * 2);
    const px = cx + c * rx * k * sq * lump;
    const py = cy - Math.max(s * sq * lump, -0.5) * ry * k;
    pts.push(`${i ? "L" : "M"}${n(px)} ${n(py)}`);
  }
  const d = `${pts.join("")}Z`;
  const tone = ["#7c7a74", "#6a6964", "#8a857b"][Math.floor(r() * 3)];
  return svg`
    <path d=${d} fill=${tone} filter="url(#tex-stone)" />
    <ellipse cx=${n(cx - rx * k * 0.12)} cy=${n(cy - ry * k * 0.62)} rx=${n(rx * k * 0.72)} ry=${n(ry * k * (snow ? 0.34 : 0.3))} fill=${snow ? "#f2f5f8" : "#fff"} opacity=${snow ? 0.9 : 0.1} />
    <path d=${d} fill="url(#h-base)" />`;
}

/** Glass in lit windows and lamps, drawn after the grade so it stays bright. */
function lights(): T {
  const [lx, ly] = project(LAMP.x, LAMP.post, LAMP.z);
  const k = scaleAt(LAMP.z);
  return svg`<g class="lights">
    ${houseLights()}
    <path d=${lanternGlass(lx, ly, k)} fill="#fff4d6" />
  </g>`;
}

// ---------- Plants ----------

function shrubs(season: Season, s: SeasonLook): T {
  const r = random(season === "winter" ? 5 : 6);
  const spots = SHRUBS;
  const z = SHRUB_Z;
  const k = scaleAt(z);
  return svg`<g filter="url(#leafy)">
    ${spots.map(([x, size, accent]) => {
      const [cx, cy] = project(x, 0, z);
      const w = size * k;
      const h = size * k * (accent ? 1.35 : 1.1);
      const [dark, light] = accent && s.accent ? s.accent : s.shrub;
      const blobs = Array.from({ length: 5 }, () => [cx + (r() - 0.5) * w * 1.1, cy - h * (0.35 + r() * 0.5), w * (0.45 + r() * 0.3)]);
      return svg`
        <ellipse cx=${n(cx)} cy=${n(cy - h * 0.45)} rx=${n(w)} ry=${n(h * 0.62)} fill=${dark} />
        ${blobs.map(([bx, by, br]) => svg`<circle cx=${n(bx - br * 0.2)} cy=${n(by - br * 0.25)} r=${n(br * 0.7)} fill=${light} opacity="0.75" />`)}
        ${s.snow ? svg`<path d=${`M${n(cx - w * 0.85)} ${n(cy - h * 0.75)}Q${n(cx)} ${n(cy - h * 1.32)} ${n(cx + w * 0.85)} ${n(cy - h * 0.75)}Q${n(cx)} ${n(cy - h * 0.92)} ${n(cx - w * 0.85)} ${n(cy - h * 0.75)}Z`} fill="#f3f6f9" />` : nothing}
        <ellipse cx=${n(cx)} cy=${n(cy)} rx=${n(w * 1.1)} ry="1.2" fill="#000" opacity="0.25" />`;
    })}
  </g>`;
}

/** A bare maple: three limbs that split, thin and spread, by a fixed random recipe. */
function bareBranches(x: number, y: number, k: number): string[] {
  return memo(`branches-${n(x)}-${n(y)}`, () => {
    const r = random(12);
    const lengths = [2.2, 1.7, 1.3, 0.98, 0.74, 0.55, 0.4];
    const levels: string[] = lengths.map(() => "");
    const grow = (bx: number, by: number, angle: number, level: number) => {
      const length = lengths[level] * k * (0.8 + r() * 0.4);
      const bend = (r() - 0.5) * 0.45;
      const ex = bx + Math.cos(angle) * length;
      const ey = by + Math.sin(angle) * length;
      const cx = bx + Math.cos(angle + bend) * length * 0.55;
      const cy = by + Math.sin(angle + bend) * length * 0.55;
      levels[level] += `M${n(bx)} ${n(by)}Q${n(cx)} ${n(cy)} ${n(ex)} ${n(ey)}`;
      if (level === lengths.length - 1) return;
      const children = r() < 0.6 ? 2 : 3;
      for (let i = 0; i < children; i++) {
        const spread = (i - (children - 1) / 2) * (0.5 + r() * 0.3) + (r() - 0.5) * 0.25;
        // Maple limbs lean up and out.
        const next = angle + spread + (-Math.PI / 2 - angle) * 0.18;
        grow(ex, ey, next, level + 1);
      }
    };
    for (const a of [-0.62, 0.04, 0.58]) grow(x, y, -Math.PI / 2 + a + (r() - 0.5) * 0.15, 0);
    return levels;
  });
}

const BRANCH_WIDTHS = [0.24, 0.15, 0.095, 0.062, 0.04, 0.026, 0.017];

interface Clump {
  x: number;
  y: number;
  r: number;
  tone: number;
}

/** Leaf clumps filling an uneven crown, each shaded as if on a ball lit from the upper left. */
function canopy(cx: number, cy: number, rx: number, ry: number, k: number, count: number, seed: number): Clump[] {
  return memo(`canopy-${seed}-${count}`, () => {
    const r = random(seed);
    const light = [-0.5, -0.72, 0.48];
    const out: Clump[] = [];
    for (let i = 0; i < count; i++) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r());
      const wobble = 1 + 0.16 * Math.sin(3 * a + 1.3) + 0.09 * Math.sin(7 * a + 0.4);
      const lx = Math.cos(a) * d * wobble;
      const ly = Math.sin(a) * d * wobble;
      const nz = Math.sqrt(Math.max(0, 1 - lx * lx - ly * ly));
      const lit = Math.max(0, lx * light[0] + ly * light[1] + nz * light[2]) + (r() - 0.5) * 0.45;
      out.push({ x: cx + lx * rx, y: cy + ly * ry, r: (0.42 + r() * 0.42) * k, tone: Math.max(0, Math.min(3, Math.floor(lit * 3.2))) });
    }
    return out;
  });
}

function maple(season: Season, s: SeasonLook, sun: number): T {
  const [x, y] = project(MAPLE.x, hillY(MAPLE.x, MAPLE.z), MAPLE.z);
  const k = scaleAt(MAPLE.z);
  const forkY = y - 3 * k;
  const trunk =
    `M${n(x - 0.3 * k)} ${n(y + 0.5)}C${n(x - 0.24 * k)} ${n(y - 1.2 * k)} ${n(x - 0.2 * k)} ${n(forkY + 0.8 * k)} ${n(x - 0.17 * k)} ${n(forkY)}` +
    `L${n(x + 0.17 * k)} ${n(forkY)}C${n(x + 0.2 * k)} ${n(forkY + 0.8 * k)} ${n(x + 0.26 * k)} ${n(y - 1.2 * k)} ${n(x + 0.32 * k)} ${n(y + 0.5)}Z`;
  const branches = bareBranches(x, forkY + 1, k);
  const base = svg`<ellipse cx=${n(x + 2)} cy=${n(y)} rx=${n(0.7 * k)} ry="1.4" fill="#000" opacity="0.32" />`;

  if (!s.canopy) {
    return svg`<g class="maple">
      ${sun > 0 ? svg`<ellipse cx=${n(x + 2.5 * k)} cy=${n(y + 1)} rx=${n(4 * k)} ry="4" fill="url(#ground-shadow)" opacity=${0.18 * sun} />` : nothing}
      ${base}
      <ellipse cx=${n(x)} cy=${n(forkY - 3.6 * k)} rx=${n(4.2 * k)} ry=${n(3.4 * k)} fill="#5b514e" opacity="0.14" filter="url(#soft)" />
      ${branches.map((d, i) => svg`<path d=${d} fill="none" stroke="#3b3431" stroke-width=${n(BRANCH_WIDTHS[i] * k)} stroke-linecap="round" opacity=${i > 4 ? 0.7 : 1} />`)}
      ${branches.slice(1, 4).map((d, i) => svg`<path d=${d} fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width=${n(BRANCH_WIDTHS[i + 1] * k * 0.35)} stroke-linecap="round" transform=${`translate(0 ${n(-BRANCH_WIDTHS[i + 1] * k * 0.32)})`} />`)}
      <path d=${trunk} fill="url(#trunk)" />
    </g>`;
  }

  const [dark, mid, light] = s.canopy;
  const tones = [mix(dark, "#000000", 0.35), dark, mid, light];
  const spring = season === "spring";
  const clumps = canopy(x + 0.2 * k, forkY - 3.9 * k, 4.4 * k, 3.6 * k, k, spring ? 130 : 175, 3);
  const byTone = tones.map((_, t) => clumps.filter((c) => c.tone === t).map((c) => disc(c.x, c.y, c.r)).join(""));
  return svg`<g class="maple">
    ${sun > 0 ? svg`<ellipse cx=${n(x + 2.8 * k)} cy=${n(y + 1.2)} rx=${n(4.6 * k)} ry="5" fill="url(#ground-shadow)" opacity=${0.42 * sun} />` : nothing}
    ${base}
    ${branches.slice(0, 3).map((d, i) => svg`<path d=${d} fill="none" stroke="#3a332f" stroke-width=${n(BRANCH_WIDTHS[i] * k)} stroke-linecap="round" />`)}
    <path d=${trunk} fill="url(#trunk)" />
    <g filter="url(#leafy)">
      ${byTone.map((d, t) => svg`<path d=${d} fill=${tones[t]} />`)}
    </g>
  </g>`;
}

// ---------- Street furniture ----------

/** The lantern's glass, wider at the top: x its middle, y the post's top, k pixels per metre at the lamp. */
function lanternGlass(x: number, y: number, k: number): string {
  const [b, t] = [y - 0.2 * k, y - 0.52 * k];
  return `M${n(x - 0.125 * k)} ${n(b)}L${n(x + 0.125 * k)} ${n(b)}L${n(x + 0.155 * k)} ${n(t)}L${n(x - 0.155 * k)} ${n(t)}Z`;
}

/**
 * A black lantern on a tall, slender granite post at the end of the driveway. The post's sides are
 * hand pitched, so its edges run a little rough; seen from the right of it, its right side shows
 * too. The lantern is a Victorian one: a post fitter, clear glass over candle sleeves, widening to a
 * pointed roof with a finial.
 */
function lampPost(lit: boolean): T {
  const [x, base] = project(LAMP.x, SIDEWALK_Y, LAMP.z);
  const k = scaleAt(LAMP.z);
  const [, y] = project(LAMP.x, LAMP.post, LAMP.z);
  // The post, in world points: its front face and its right side, edges jittered by a centimetre or so.
  const r = random(911);
  const half = 0.1;
  const zf = LAMP.z - half;
  const zb = LAMP.z + half;
  const rows = 12;
  const ys = Array.from({ length: rows + 1 }, (_, i) => LAMP.post - ((LAMP.post - SIDEWALK_Y) * i) / rows);
  const jitter = () => (r() - 0.5) * 0.024;
  const edge = (wx: number, wz: number, k2: number) => ys.map((wy): [number, number, number] => [wx + (wy === LAMP.post ? 0 : jitter() * k2), wy, wz]);
  const left = edge(LAMP.x - half, zf, 1);
  const right = edge(LAMP.x + half, zf, 1);
  const back = edge(LAMP.x + half, zb, 0.6);
  const front = path([...right, ...left.reverse()]);
  const side = path([...right, ...back.reverse()]);
  // The lantern, in pixels up from the post's top.
  const at = (m: number) => n(y - m * k);
  const w = (m: number) => m * k;
  const trap = (y0: number, y1: number, h0: number, h1: number) =>
    `M${n(x - w(h0))} ${at(y0)}L${n(x + w(h0))} ${at(y0)}L${n(x + w(h1))} ${at(y1)}L${n(x - w(h1))} ${at(y1)}Z`;
  const iron = "#1b1d1f";
  return svg`<g class="lamp">
    <ellipse cx=${n(x + 2)} cy=${n(base)} rx=${n(0.26 * k)} ry="1.1" fill="#000" opacity="0.3" />
    <path d=${side} fill="#62625d" filter="url(#tex-stone)" />
    <path d=${front} fill="#8a8a84" filter="url(#tex-stone)" />
    <path d=${trap(0, 0.12, 0.075, 0.055)} fill=${iron} />
    <path d=${trap(0.12, 0.2, 0.05, 0.13)} fill=${iron} />
    <path d=${lanternGlass(x, y, k)} fill=${lit ? "#fff4d6" : "#9aa6ae"} opacity=${lit ? 1 : 0.85} />
    ${lit
      ? nothing
      : svg`${[-0.055, 0.055].map((dx) => svg`<rect x=${n(x + w(dx) - w(0.014))} y=${at(0.31)} width=${n(w(0.028))} height=${n(w(0.11))} fill="#ecebe5" />`)}`}
    <path d=${`M${n(x - w(0.125))} ${at(0.2)}L${n(x - w(0.155))} ${at(0.52)}M${n(x + w(0.125))} ${at(0.2)}L${n(x + w(0.155))} ${at(0.52)}M${n(x)} ${at(0.2)}V${at(0.52)}`} stroke=${iron} stroke-width="0.45" />
    <path d=${trap(0.52, 0.55, 0.165, 0.17)} fill=${iron} />
    <path d=${trap(0.55, 0.69, 0.18, 0.04)} fill=${iron} />
    <circle cx=${n(x)} cy=${at(0.71)} r=${n(w(0.03))} fill=${iron} />
    <path d=${`M${n(x - w(0.012))} ${at(0.73)}L${n(x)} ${at(LAMP.height - LAMP.post)}L${n(x + w(0.012))} ${at(0.73)}Z`} fill=${iron} />
  </g>`;
}

/** A black mailbox on a white post, by the front walk. */
function mailbox(): T {
  const { x, z } = MAILBOX;
  const [px, base] = project(x, SIDEWALK_Y, z);
  const k = scaleAt(z);
  const [, postTop] = project(x, 1.05, z);
  const side = path([[x - 0.1, 1.06, z - 0.22], [x - 0.1, 1.06, z + 0.32], [x - 0.1, 1.3, z + 0.32], [x - 0.1, 1.3, z - 0.22]]);
  const [ex, ey] = project(x - 0.1, 1.06, z - 0.22);
  const [fx] = project(x + 0.1, 1.06, z - 0.22);
  const r = (fx - ex) / 2;
  return svg`<g class="mailbox">
    <ellipse cx=${n(px + 2)} cy=${n(base)} rx=${n(0.2 * k)} ry="0.9" fill="#000" opacity="0.3" />
    <rect x=${n(px - 0.045 * k)} y=${n(postTop)} width=${n(0.09 * k)} height=${n(base - postTop)} fill="#e9e7e1" />
    <rect x=${n(px + 0.01 * k)} y=${n(postTop)} width=${n(0.035 * k)} height=${n(base - postTop)} fill="#000" opacity="0.12" />
    <path d=${side} fill="#24282b" />
    <path d=${`M${n(ex)} ${n(ey)}V${n(ey - 0.14 * k)}A${n(r)} ${n(r)} 0 0 1 ${n(fx)} ${n(ey - 0.14 * k)}V${n(ey)}Z`} fill="#2f3438" />
    <path d=${`M${n(ex + 0.4)} ${n(ey - 0.12 * k)}A${n(r - 0.4)} ${n(r - 0.4)} 0 0 1 ${n(fx - 0.4)} ${n(ey - 0.12 * k)}`} fill="none" stroke="#fff" stroke-opacity="0.15" stroke-width="0.4" />
    ${(() => {
      const [fx0, fy0] = project(x - 0.11, 1.12, z + 0.12);
      return svg`<rect x=${n(fx0 - 0.4)} y=${n(fy0 - 0.06 * k)} width="0.8" height=${n(0.1 * k)} fill="#b3261e" />`;
    })()}
  </g>`;
}
