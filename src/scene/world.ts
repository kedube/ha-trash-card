// The scene is a view across the street, drawn with a real camera's perspective so it reads as a
// place, not a diagram. Everything is placed in metres and projected onto a 480 × 210 picture.

export type Sky = "day" | "dawn" | "dusk" | "night";
export type Season = "winter" | "spring" | "summer" | "autumn";

export const SCENE_WIDTH = 480;
export const SCENE_HEIGHT = 210;

/** Where the camera stands across the street: square in front of the main house, so its two ends look alike. */
export const CAMERA_X = 3.2;
/**
 * Where the horizon is and where lines going straight away from the camera meet. The lens is
 * shifted, as an architect's camera is, so the whole house, garage to porch, sits in the middle of
 * the picture while the camera faces the main house square on.
 */
export const HORIZON_X = 298;
export const HORIZON_Y = 105;
/** Focal length in scene units: a metre 12 m away is 28 units across. */
export const FOCAL = 336;
/** Camera height: standing on the far sidewalk, a little up the slope. */
export const EYE = 2.64;

/** World x (right), y (up) and z (away from the camera), in metres, to scene coordinates. */
export function project(x: number, y: number, z: number): [number, number] {
  return [HORIZON_X + (FOCAL * (x - CAMERA_X)) / z, HORIZON_Y - (FOCAL * (y - EYE)) / z];
}

/** Scene units per metre at depth z. */
export const scaleAt = (z: number): number => FOCAL / z;

/** The scene y of the ground at depth z. */
export const groundY = (z: number): number => HORIZON_Y + (FOCAL * EYE) / z;

/** One decimal is plenty at this size, and keeps the markup small. */
export const n = (v: number): string => String(Math.round(v * 10) / 10);

/** An SVG path through world points. */
export function path(points: Array<[number, number, number]>, close = true): string {
  return (
    points
      .map(([x, y, z], i) => {
        const [sx, sy] = project(x, y, z);
        return `${i ? "L" : "M"}${n(sx)} ${n(sy)}`;
      })
      .join("") + (close ? "Z" : "")
  );
}

/** A flat rectangle on the ground (or at height y), from x0 to x1 and z0 to z1. */
export function groundRect(x0: number, x1: number, z0: number, z1: number, y = 0): string {
  return path([
    [x0, y, z0],
    [x1, y, z0],
    [x1, y, z1],
    [x0, y, z1],
  ]);
}

/** A small, fast, seeded random number generator (mulberry32), so the scene draws the same every time. */
export function random(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Where things are, in metres ----------

/** The near edge of the far curb, where the road meets it. */
export const CURB_Z = 12;
/** The back of the sidewalk; a grass strip runs behind it to the lawn. */
export const SIDEWALK_BACK_Z = 13.5;
export const VERGE_BACK_Z = 14.3;
export const SIDEWALK_Y = 0.12;

/** Everything the house and its porch cover, for keeping things off it. The parts are in home.ts. */
export const HOUSE = { left: -10.4, right: 9.32, front: 19.2, back: 30 };

/** The gravel driveway: wide across the garage front, narrowing a little to the street. */
export const DRIVEWAY = { left: -9.2, right: -1.8, garageLeft: -10.6, garageRight: -2.0, garageZ: 22 };

/** Where the containers stand between pickups: on a gravel pad left of the garage, in front of the boulder wall. */
export const HOME = { x: -11.5, z: 19.6, right: -10.75 };
/** That pad: crushed stone like the driveway, which it joins along the driveway's edge. Corners as (x, z), counter-clockwise seen from above. */
export const BIN_PAD: Array<[number, number]> = [
  [-12.6, 18.5],
  [-10.226, 18.5],
  [-10.535, 20.4],
  [-12.9, 20.4],
];
/** Where they stand on pickup day: on the sidewalk just past the end of the driveway. */
export const CURB_SPOT = { x: -0.45, z: 12.6 };
/**
 * The lamp post beside the curb spot, which lights it at night: a square granite post, its top
 * `post` metres up, carrying a lantern whose finial reaches `height`. The lantern's glass runs from
 * 0.2 to 0.52 m above the post.
 */
export const LAMP = { x: 1.3, z: 13.95, post: 1.85, height: 2.6 };
/** The middle of the lantern's glass, where its light comes from. */
export const LAMP_LIGHT_Y = LAMP.post + 0.36;
/** The mailbox, on the other side of the driveway. */
export const MAILBOX = { x: -10.1, z: 12.75 };
/** The big tree on the bank beside the garage. */
export const MAPLE = { x: -13.5, z: 31 };
/** The garbage truck's lane: the one on the house's side, as it drives to the right. */
export const TRUCK_Z = 10.6;
/**
 * Where the truck's front bumper is on pickup morning. The truck is on its way: stopped at the
 * neighbour's on the left with its cab toward the containers, which are next. Only the cab and the
 * front of the body come into the picture, beside the garage, so it hides nothing of the house.
 * (Stopped at the containers it would hide the garage or the house, since they stand mid-picture.)
 */
export const TRUCK_FRONT_X = -3.1;
