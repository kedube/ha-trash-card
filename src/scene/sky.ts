import { svg, nothing, type SVGTemplateResult } from "lit";
import { cloudDarkness, type Weather } from "../weather";
import { SKIES, WINTER_DAY } from "./palette";
import { SCENE_HEIGHT, SCENE_WIDTH, n, random, type Season, type Sky } from "./world";

/** The grey of a sky under full cloud, by the light. */
const OVERCAST: Record<Sky, string> = { day: "#a9b0b6", dawn: "#8d8a93", dusk: "#6e6872", night: "#14161c" };
/** The same under storm cloud. */
const STORM: Record<Sky, string> = { day: "#6c747c", dawn: "#5a5861", dusk: "#47434d", night: "#0b0c11" };

/** How far past a plain overcast the cloud has darkened, 0 to 1, for rain and thunderstorms. */
function stormy(weather: Weather | undefined): number {
  return weather ? Math.min(1, Math.max(0, (cloudDarkness(weather) - 0.32) / 0.6)) : 0;
}

/** How overcast the sky is, 0 to 1: nothing until about half the sky is cloud. */
export function overcast(weather: Weather | undefined): number {
  if (!weather) return 0;
  const t = Math.min(1, Math.max(0, (weather.clouds - 0.5) / 0.45));
  return t * t * (3 - 2 * t);
}

function mix(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}

/** The sky: its gradient, the sun's glow or the moon and stars. Drawn behind everything. */
export function skyLayer(sky: Sky, season: Season, weather?: Weather): SVGTemplateResult {
  const grey = overcast(weather);
  const cloud = mix(OVERCAST[sky], STORM[sky], stormy(weather));
  const stops = (sky === "day" && season === "winter" ? WINTER_DAY : SKIES[sky].stops).map(([o, c]): [number, string] => [o, mix(c, cloud, grey * 0.92)]);
  return svg`
    <defs>
      <linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="122">
        ${stops.map(([o, c]) => svg`<stop offset=${o} stop-color=${c} />`)}
      </linearGradient>
      <radialGradient id="sun-glow">
        <stop offset="0" stop-color="#fffaf0" stop-opacity="0.85" />
        <stop offset="0.25" stop-color="#fff4dc" stop-opacity="0.35" />
        <stop offset="1" stop-color="#fff4dc" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="horizon-glow">
        <stop offset="0" stop-color=${sky === "dawn" ? "#ffe1b8" : "#ffc184"} stop-opacity="0.9" />
        <stop offset="0.4" stop-color=${sky === "dawn" ? "#f6b9a0" : "#f39a6a"} stop-opacity="0.35" />
        <stop offset="1" stop-color="#f39a6a" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="moon-glow">
        <stop offset="0" stop-color="#dfe6ff" stop-opacity="0.32" />
        <stop offset="0.3" stop-color="#aebbe0" stop-opacity="0.1" />
        <stop offset="1" stop-color="#aebbe0" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="moon-face" cx="0.42" cy="0.4" r="0.65">
        <stop offset="0" stop-color="#fbf8ee" />
        <stop offset="1" stop-color="#d9d5c6" />
      </radialGradient>
      <radialGradient id="city-glow" cx="0.5" cy="1" r="0.8">
        <stop offset="0" stop-color="#6b5a52" stop-opacity="0.55" />
        <stop offset="1" stop-color="#6b5a52" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width=${SCENE_WIDTH} height="130" fill="url(#sky)" />
    ${sky === "day" && grey < 0.6 ? svg`<circle cx="18" cy="-30" r="210" fill="url(#sun-glow)" opacity=${n(1 - grey)} />` : nothing}
    ${sky === "dawn" ? svg`<ellipse cx="60" cy="116" rx="300" ry="78" fill="url(#horizon-glow)" opacity=${n(1 - grey * 0.7)} />` : nothing}
    ${sky === "dusk" ? svg`<ellipse cx="120" cy="118" rx="320" ry="86" fill="url(#horizon-glow)" opacity=${n(1 - grey * 0.7)} />` : nothing}
    ${sky === "night" && grey < 0.7 ? night() : nothing}
  `;
}

const STARS = (() => {
  const r = random(42);
  return Array.from({ length: 110 }, () => {
    const y = Math.pow(r(), 1.4) * 100;
    return { x: r() * SCENE_WIDTH, y, size: 0.18 + Math.pow(r(), 3) * 0.75, alpha: (0.35 + r() * 0.65) * (1 - y / 140), twinkle: r() < 0.18 };
  });
})();

function night(): SVGTemplateResult {
  const still = STARS.filter((s) => !s.twinkle);
  const twinkling = STARS.filter((s) => s.twinkle);
  const dot = (s: (typeof STARS)[number]) => `M${n(s.x)} ${n(s.y)}m-${n(s.size)} 0a${n(s.size)} ${n(s.size)} 0 1 0 ${n(s.size * 2)} 0a${n(s.size)} ${n(s.size)} 0 1 0 -${n(s.size * 2)} 0`;
  return svg`
    <rect y="60" width=${SCENE_WIDTH} height="70" fill="url(#city-glow)" />
    <path d=${still.map(dot).join("")} fill="#fff" opacity="0.8" />
    ${twinkling.map((s, i) => svg`<circle class="star" cx=${n(s.x)} cy=${n(s.y)} r=${n(s.size)} fill="#fff" opacity=${n(s.alpha)} style=${`animation-delay: -${(i * 0.83) % 5}s`} />`)}
    <circle cx="214" cy="30" r="46" fill="url(#moon-glow)" />
    <mask id="moon-lit">
      <rect x="190" y="6" width="50" height="50" fill="#000" />
      <circle cx="214" cy="30" r="7.2" fill="#fff" />
      <circle cx="218.6" cy="27.6" r="6.9" fill="#000" filter="url(#moon-edge)" />
    </mask>
    <filter id="moon-edge" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.5" /></filter>
    <circle cx="214" cy="30" r="7.2" fill="#2b3550" opacity="0.55" />
    <g mask="url(#moon-lit)">
      <circle cx="214" cy="30" r="7.2" fill="url(#moon-face)" />
      <circle cx="211" cy="28" r="1.6" fill="#b9b4a4" opacity="0.35" />
      <circle cx="209.8" cy="32.6" r="1.1" fill="#b9b4a4" opacity="0.3" />
    </g>
  `;
}

interface CloudLook {
  /** Cloud cover: higher is more. */
  cover: number;
  /** Shadow and highlight colours as RGB from 0 to 1. */
  shade: [number, number, number];
  light: [number, number, number];
  opacity: number;
}

const CLOUDS: Record<Sky, CloudLook | undefined> = {
  day: { cover: 0.47, shade: [0.66, 0.7, 0.78], light: [1, 1, 1], opacity: 0.95 },
  dawn: { cover: 0.44, shade: [0.47, 0.44, 0.6], light: [1, 0.86, 0.8], opacity: 0.85 },
  dusk: { cover: 0.45, shade: [0.32, 0.27, 0.42], light: [1, 0.72, 0.56], opacity: 0.85 },
  night: { cover: 0.4, shade: [0.07, 0.08, 0.13], light: [0.2, 0.22, 0.3], opacity: 0.6 },
};

/**
 * Clouds from fractal noise, lit from above so they have tops and undersides. They're wider than
 * the picture, so they can drift; drifting moves the whole layer, which the browser does without redrawing.
 */
export function cloudLayer(sky: Sky, season: Season, weather?: Weather): SVGTemplateResult {
  const look = CLOUDS[sky]!;
  // Fewer, thinner clouds in summer, more in winter; or as many as the weather says.
  const cover = weather ? 0.62 - weather.clouds * 0.42 : look.cover + (season === "winter" ? 0.03 : season === "summer" ? -0.04 : 0);
  // Noise is about 0.5 on average; this turns the part above `cover` into cloud.
  const contrast = 4.2;
  // Darker underneath, and duller on top, the stormier it is.
  const dark = stormy(weather);
  const [sr, sg, sb] = look.shade.map((c) => c * (1 - dark * 0.5));
  const [lr, lg, lb] = look.light.map((c) => c * (1 - dark * 0.35));
  return svg`
    <defs>
      <linearGradient id="cloud-band" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="112">
        <stop offset="0" stop-color="#fff" stop-opacity="0.5" />
        <stop offset="0.3" stop-color="#fff" stop-opacity="1" />
        <stop offset="0.7" stop-color="#fff" stop-opacity="0.55" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <filter id="clouds" filterUnits="userSpaceOnUse" x="-60" y="0" width="600" height="116" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.0075 0.024" numOctaves="5" seed="9" result="noise" />
        <feColorMatrix in="noise" type="matrix" values=${`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  ${contrast} 0 0 0 ${-contrast * cover}`} result="mass" />
        <feComposite in="mass" in2="SourceGraphic" operator="arithmetic" k1="1" result="cloud" />
        <feGaussianBlur in="cloud" stdDeviation="1.6" result="height" />
        <feDiffuseLighting in="height" surfaceScale="7" diffuseConstant="1" lighting-color="#fff" result="lit">
          <feDistantLight azimuth="255" elevation="38" />
        </feDiffuseLighting>
        <feComponentTransfer in="lit" result="tinted">
          <feFuncR type="linear" slope=${lr - sr} intercept=${sr} />
          <feFuncG type="linear" slope=${lg - sg} intercept=${sg} />
          <feFuncB type="linear" slope=${lb - sb} intercept=${sb} />
        </feComponentTransfer>
        <feComposite in="tinted" in2="cloud" operator="in" />
      </filter>
    </defs>
    <rect x="-60" width="600" height="116" fill="url(#cloud-band)" filter="url(#clouds)" opacity=${look.opacity} />
    ${weather ? shafts(sky, weather) : nothing}
    ${weather?.lightning ? bolt() : nothing}
  `;
}

/**
 * Shafts of rain hanging from the cloud down to the treeline, streaked and leaning with the wind,
 * as in the 3D scene. Columns of noise that don't change down the picture make the shafts.
 */
function shafts(sky: Sky, weather: Weather): SVGTemplateResult | typeof nothing {
  const amount = Math.min(1, weather.rain + weather.snow * 0.4);
  if (amount <= 0) return nothing;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(mix(STORM[sky], "#000000", 0.18).slice(i, i + 2), 16) / 255);
  const lean = Math.max(-12, Math.min(12, -weather.wind * 0.9));
  return svg`
    <defs>
      <linearGradient id="shaft-fade" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="118">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.3" stop-color="#fff" stop-opacity="1" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.5" />
      </linearGradient>
      <filter id="shafts" filterUnits="userSpaceOnUse" x="-60" y="10" width="600" height="108" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.016 0" numOctaves="2" seed="4" result="columns" />
        <feColorMatrix in="columns" type="matrix" values=${`0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${b}  7 0 0 0 -3.6`} result="rain" />
        <feTurbulence type="fractalNoise" baseFrequency="0.8 0.02" numOctaves="1" seed="6" result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.9 0 0 0 0.2" result="streaks" />
        <feComposite in="rain" in2="streaks" operator="arithmetic" k1="1" result="streaked" />
        <feComposite in="streaked" in2="SourceGraphic" operator="in" />
      </filter>
    </defs>
    <g transform=${`skewX(${n(lean)})`} opacity=${n(amount * 0.75)}>
      <rect x="-60" y="10" width="600" height="108" fill="url(#shaft-fade)" filter="url(#shafts)" />
    </g>
  `;
}

/**
 * A lightning bolt over the house, from the cloud down behind the trees, with a fork. It shows only
 * for a moment, with the flash in the weather layer, when the scene is animated.
 */
const BOLT = (() => {
  const r = random(19);
  let main = "M332 4";
  let fork = "";
  let [x, y] = [332, 4];
  for (let i = 0; i < 14; i++) {
    x += (r() - 0.5) * 9;
    y += 4 + r() * 2.5;
    main += `L${n(x)} ${n(y)}`;
    if (i === 5) {
      let [fx, fy] = [x, y];
      fork = `M${n(fx)} ${n(fy)}`;
      for (let j = 0; j < 5; j++) {
        fx += 2 + r() * 4;
        fy += 3 + r() * 2;
        fork += `L${n(fx)} ${n(fy)}`;
      }
    }
  }
  return main + fork;
})();

function bolt(): SVGTemplateResult {
  return svg`<g class="bolt" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <path d=${BOLT} stroke="#dfe6ff" stroke-opacity="0.35" stroke-width="3.2" />
    <path d=${BOLT} stroke="#fff" stroke-width="0.9" />
  </g>`;
}

/**
 * Rain or snow falling in front of everything, and fog over it all. The streaks are a tile repeated
 * down a strip twice the height of the picture; sliding the strip by one tile loops them for ever.
 */
export function weatherLayer(sky: Sky, weather: Weather | undefined): SVGTemplateResult | undefined {
  if (!weather || (!weather.rain && !weather.snow && !weather.fog && !weather.lightning)) return undefined;
  const night = sky === "night";
  const r = random(7);
  const tile = 70;
  const slant = Math.min(0.5, weather.wind * 0.04);
  const rain = Array.from({ length: Math.round(60 * weather.rain) }, () => {
    const x = r() * SCENE_WIDTH;
    const y = r() * tile;
    const l = 5 + r() * 6;
    return `M${n(x)} ${n(y)}l${n(-l * slant)} ${n(l)}`;
  }).join("");
  const snow = Array.from({ length: Math.round(80 * weather.snow) }, () => `M${n(r() * SCENE_WIDTH)} ${n(r() * tile)}m-0.6 0a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0`).join("");
  const strip = (d: string, style: string, cls: string) => svg`<g class=${cls}>${[0, 1, 2, 3, 4].map((i) => svg`<path d=${d} transform=${`translate(0 ${i * tile - tile})`} style=${style} />`)}</g>`;
  return svg`
    ${weather.fog ? svg`<rect width=${SCENE_WIDTH} height=${SCENE_HEIGHT} fill=${night ? "#2a2f38" : "#d7dce0"} opacity=${n(weather.fog * 0.45)} />` : nothing}
    ${rain ? strip(rain, `stroke: ${night ? "#8a96a8" : "#eef2f6"}; stroke-opacity: ${night ? 0.35 : 0.5}; stroke-width: 0.35`, "rain") : nothing}
    ${snow ? strip(snow, `fill: ${night ? "#c3cad6" : "#fff"}; opacity: 0.85`, "snow") : nothing}
    ${weather.lightning ? svg`<g class="flash"><rect width=${SCENE_WIDTH} height=${SCENE_HEIGHT} fill="#eef2ff" fill-opacity=${night ? 0.3 : 0.4} /></g>` : nothing}
  `;
}
