import { svg, nothing, type SVGTemplateResult } from "lit";
import type { Stream } from "../config";
import type { Phase } from "../schedule";
import { guides, paints, placements, shape, shapeViewBox, truck } from "./actors";
import { glowLayer, landLayer } from "./land";
import { SKIES, matrix } from "./palette";
import { cloudLayer, skyLayer, weatherLayer } from "./sky";
import type { Weather } from "../weather";
import type { Season, Sky } from "./world";

export { SCENE_HEIGHT, SCENE_WIDTH, type Season, type Sky } from "./world";
export { paints, shape, shapeViewBox };

export interface SceneState {
  phase: Phase;
  sky: Sky;
  season: Season;
  /** What goes out for the pickup in view: this morning's after collection, otherwise the next one. */
  items: Stream[];
  /** Out at the curb, rather than by the side door. */
  atCurb: boolean;
  /** Show where everything goes: the evening before, or on pickup morning if it isn't out yet. */
  guides: boolean;
  animate: boolean;
  /** The weather now, when there's a weather entity to read. */
  weather?: Weather;
}

/**
 * The scene in layers, each its own SVG stacked over the last. The sky, clouds and land only change
 * with the light or the season, so animating the containers and the truck never redraws them.
 */
export interface SceneLayers {
  sky: SVGTemplateResult;
  clouds: SVGTemplateResult;
  land: SVGTemplateResult;
  actors: SVGTemplateResult;
  /** Rain, snow or fog in front of everything. */
  weather?: SVGTemplateResult;
  /** Lamplight, blended over everything to brighten it. Only when the lights are on. */
  glow?: SVGTemplateResult;
}

export function scene(state: SceneState): SceneLayers {
  return {
    sky: skyLayer(state.sky, state.season, state.weather),
    clouds: cloudLayer(state.sky, state.season, state.weather),
    land: landLayer(state.sky, state.season),
    actors: actors(state),
    weather: weatherLayer(state.sky, state.weather),
    glow: glowLayer(state.sky),
  };
}

function actors(state: SceneState): SVGTemplateResult {
  const look = SKIES[state.sky];
  const atCurb = state.atCurb;
  const collected = state.phase === "collected";
  const where = placements(state.items, atCurb);
  const grade = look.grade ? "url(#grade-actors)" : undefined;
  return svg`
    <defs>
      ${look.grade ? svg`<filter id="grade-actors" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=${matrix(look.grade)} /></filter>` : nothing}
    </defs>
    ${state.guides ? guides(state.items) : nothing}
    ${state.items.map((item, i) => {
      const p = where[i];
      // Bags go with the truck; bins stay, emptied, at the curb or back by the house.
      const gone = collected && item.kind === "bags";
      return svg`<g class=${`item ${gone ? "gone" : ""}`} style=${`transform: translate(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px) scale(${p.k.toFixed(4)}); transition-delay: ${i * 0.18}s`}>
        <g filter=${grade ?? nothing}>
          ${look.sun > 0 ? svg`<ellipse cx="30" cy="-1" rx="46" ry="8" fill="url(#pt-contact)" opacity=${0.5 * look.sun} />` : nothing}
          ${shape(item, collected && atCurb)}
        </g>
      </g>`;
    })}
    ${state.phase === "morning" ? truck(state.animate, look.lights, grade) : nothing}
  `;
}

/** A short description of the scene for screen readers. */
export function describeScene(state: SceneState): string {
  const names = state.items.map((s) => s.name).join(" and ");
  switch (state.phase) {
    case "morning":
      return state.atCurb ? `${names} at the curb, with the truck on its way.` : `${names} still beside the house, with the truck on its way.`;
    case "collected":
      return state.atCurb ? `${names} collected; the curb is clear.` : `${names} collected and back beside the house.`;
    case "tonight":
    case "tomorrow":
      return state.atCurb ? `${names} out at the curb, ready for pickup.` : `${names} beside the house, ready to go out to the curb.`;
    default:
      return `${names} beside the house.`;
  }
}
