import type { Season, Sky } from "./world";

/** A colour grade for everything under the sky: scale and offset for red, green and blue, as a camera's exposure and white balance would shift them. */
export type Grade = [number, number, number, number, number, number];

export interface SkyLook {
  /** The sky, top to horizon. */
  stops: Array<[number, string]>;
  /** Darkens and tints the land for this light. None in daylight. */
  grade?: Grade;
  /** Windows, the porch light and the lamp post are on. */
  lights: boolean;
  /** How strongly the sun casts shadows, from 0 to 1. */
  sun: number;
}

export const SKIES: Record<Sky, SkyLook> = {
  day: {
    stops: [[0, "#3c74b8"], [0.45, "#6b9cd2"], [0.8, "#a9c6e2"], [1, "#d3dfe8"]],
    lights: false,
    sun: 1,
  },
  dawn: {
    stops: [[0, "#36487c"], [0.42, "#7d7aa8"], [0.75, "#d9a3a0"], [1, "#f2cba1"]],
    grade: [0.8, 0.03, 0.74, 0.03, 0.82, 0.05],
    lights: true,
    sun: 0.35,
  },
  dusk: {
    stops: [[0, "#1d2852"], [0.38, "#504a7e"], [0.72, "#c9767a"], [1, "#efa262"]],
    grade: [0.74, 0.04, 0.6, 0.03, 0.62, 0.05],
    lights: true,
    sun: 0.3,
  },
  night: {
    stops: [[0, "#03060e"], [0.55, "#0a1329"], [0.86, "#18213b"], [1, "#2d2b3a"]],
    grade: [0.2, 0.012, 0.25, 0.018, 0.38, 0.045],
    lights: true,
    sun: 0,
  },
};

/** Winter daylight is paler and greyer. */
export const WINTER_DAY: Array<[number, string]> = [[0, "#4f7db6"], [0.45, "#82a8d1"], [0.8, "#bccfe2"], [1, "#dde4ea"]];

export interface SeasonLook {
  snow: boolean;
  /** Lawn, far to near. */
  lawn: [string, string];
  verge: string;
  /** The hazy line of trees on the horizon. */
  far: string;
  /** Crowns of the trees behind the house. */
  woods: string[];
  /** Pines and spruces among them. */
  conifer: string;
  /** The maple's leaves, dark to light; none in winter. */
  canopy?: [string, string, string];
  /** Foundation shrubs: evergreens, plus a seasonal accent shrub. */
  shrub: [string, string];
  accent?: [string, string];
  /** Fallen leaves or blossom on the lawn. */
  litter?: string[];
  road: [string, string];
}

export const SEASONS: Record<Season, SeasonLook> = {
  winter: {
    snow: true,
    lawn: ["#cdd6e0", "#eef2f6"],
    verge: "#e7ecf1",
    far: "#9a97a6",
    woods: ["#776d74", "#82767b", "#6c646c", "#8a8085"],
    conifer: "#2c3d35",
    shrub: ["#263b30", "#355040"],
    road: ["#5d6064", "#4a4d51"],
  },
  spring: {
    snow: false,
    lawn: ["#8fa665", "#6f9440"],
    verge: "#7a9c48",
    far: "#9fb0a2",
    woods: ["#8cae5c", "#a2c06e", "#77984c", "#bcd28c", "#e7cfd6"],
    conifer: "#30483a",
    canopy: ["#4f7a2c", "#76a142", "#a6c968"],
    shrub: ["#355a30", "#4b7a3a"],
    accent: ["#d9729c", "#f2a6c3"],
    road: ["#56595d", "#424549"],
  },
  summer: {
    snow: false,
    lawn: ["#6e8a45", "#4f7330"],
    verge: "#58792f",
    far: "#7f9486",
    woods: ["#3c5a2d", "#4a6c35", "#33502a", "#55783b"],
    conifer: "#263e2e",
    canopy: ["#24461d", "#3b6629", "#5e8c3c"],
    shrub: ["#2b4f25", "#3d6a30"],
    accent: ["#7f9a3e", "#a8bf5a"],
    road: ["#55585c", "#404347"],
  },
  autumn: {
    snow: false,
    lawn: ["#8a8d55", "#6f7a3c"],
    verge: "#76803f",
    far: "#a2978b",
    woods: ["#a9592a", "#c58a35", "#8a3a24", "#6c7438", "#d0a244", "#94683a"],
    conifer: "#2e4434",
    canopy: ["#8f2f17", "#c4561f", "#e49a3a"],
    shrub: ["#2f4d2b", "#3f6232"],
    accent: ["#a3211f", "#d2402c"],
    litter: ["#c4561f", "#e49a3a", "#a3361c", "#cf8a2d"],
    road: ["#56595d", "#424549"],
  },
};

/** The colour matrix for a grade. */
export function matrix([r, ro, g, go, b, bo]: Grade): string {
  return `${r} 0 0 0 ${ro}  0 ${g} 0 0 ${go}  0 0 ${b} 0 ${bo}  0 0 0 1 0`;
}
