// The house, in metres as in world.ts: a Cape with three dormers and a porch across the front,
// joined by a set-back entry to a two-car garage with a gable to the street. Cedar shingles,
// white trim, a dark green roof and standing-seam metal over the porch and the garage doors.
// Both renderers build the house from these numbers, so the two scenes stay the same place.

import { CAMERA_X, EYE, random } from "./world";

/**
 * The x at depth z that the camera sees over x on a wall at depth `wall`. Parts that stand in front
 * of a wall are laid out by where they line up against it, as in the photos: perspective would
 * spread them out from the camera's line of sight.
 */
const lineUp = (x: number, z: number, wall: number): number => CAMERA_X + ((x - CAMERA_X) * z) / wall;

/**
 * The garage: a gable to the street over two carriage doors and a metal pent roof. Behind the gable
 * a ridge runs side to side at the same height, over the garage and on over the side door until it
 * meets the house's gable, so the two ridges join.
 */
export const GARAGE = {
  left: -10.4,
  right: -3.8,
  front: 22,
  back: 29.3,
  /** Eaves on the front and back walls. */
  wall: 3.05,
  ridge: 5.75,
  /** Where the side-to-side ridge runs. */
  ridgeZ: 25.65,
  doorTop: 2.3,
  /** Two doors with the same margin at either corner, and a pier of shingles between them. */
  doors: [[-10.0, -7.3], [-6.9, -4.2]] as Array<[number, number]>,
  /** The corner boards' width, and the doors' casings'. */
  corner: 0.12,
  casing: 0.12,
};

/** The x at depth z that the camera sees over x on the garage's front wall (see lineUp). */
export const overGarage = (x: number, z: number): number => lineUp(x, z, GARAGE.front);

/**
 * The garage gable's rakes stand out 0.25 m in front of its wall. Seen straight on, as in the photos,
 * their feet show just past the corner boards, alike at both corners. The camera stands well to the
 * right, so in true perspective their front would spread out past the left corner; it is laid out by
 * where it lines up against the wall instead. reach is how far past each corner the feet show.
 */
export const GABLE = { out: 0.25, reach: 0.08 };

/**
 * The garage doors' panels, under their lites, as in the photos: four tall panels across each door,
 * two either side of a 0.2 m middle stile, with 0.16 m stiles at the edges, lined up under the two
 * banks of lites, and a narrow 6 cm stile between each pair. Gives each panel's left and right x, for
 * a door from x0 to x1; CARRIAGE_PANEL is their bottom and top.
 */
export const CARRIAGE_PANEL = [0.18, 1.58] as const;
export const carriagePanels = (x0: number, x1: number): Array<[number, number]> => {
  const mid = (x0 + x1) / 2;
  return [[x0 + 0.16, mid - 0.1], [mid + 0.1, x1 - 0.16]].flatMap(([s0, s1]): Array<[number, number]> => {
    const c = (s0 + s1) / 2;
    return [[s0, c - 0.03], [c + 0.03, s1]];
  });
};

/**
 * The pent roof across the garage front, carried on over the side door. It stands 0.85 m out and
 * drops 0.27 m, so from the street its metal shows as a band under the garage gable, as in the photos,
 * with the roof over the entry rising above it. Its left end shows 0.2 m past the garage's corner,
 * a little past the gable's rakes, as in the photos: seen edge-on, as from straight in front, because
 * it is laid out by where it lines up against the wall (see overGarage). In true perspective its front
 * would spread out about 0.7 m past the corner.
 */
export const PENT = { y: 3.05, drop: 0.27, out: 0.85, frieze: 2.62, reach: 0.2 };

/**
 * The three brackets under the pent roof, alike, each on shingles: centred on the strips between the
 * corner boards and the door casings, and on the pier between the doors, as in the photos. The x of
 * each is where its front, 0.34 m out from the wall, lines up over that strip; at the left corner
 * perspective would otherwise push it out past the wall.
 */
export const PENT_BRACKETS = (() => {
  const { left, right, front, corner, casing, doors } = GARAGE;
  const strips = [
    [left + corner, doors[0][0] - casing],
    [doors[0][1] + casing, doors[1][0] - casing],
    [doors[1][1] + casing, right - corner],
  ];
  return strips.map(([x0, x1]) => lineUp((x0 + x1) / 2, front - 0.34, front));
})();

/** The entry between the garage and the house, set back under the same roof, with the side door. */
export const WING = { left: -3.8, right: -2.0, front: 22.7, back: 29.3 };
/**
 * The camera stands in front of the main house, so in true perspective the seams and sides of the
 * roofs over the garage and the entry, off to its left, would all lean toward the house. They are
 * drawn as if seen from straight in front of their own middle, mid, instead, like the porch roof from
 * in front of the house. This gives how far over to move a point z deep, behind the garage's front.
 */
export const shiftToFace = (mid: number, z: number): number => (mid - CAMERA_X) * (z / GARAGE.front - 1);
/** The same, for the entry, for the shed dormer's sides and roof. */
export const entryShift = (z: number): number => shiftToFace((WING.left + WING.right) / 2, z);
/**
 * The side door. The main house hides the right end of the entry from the camera, so the door stands
 * a little left of the entry's middle: it shows with siding either side, as in the photos.
 */
export const SIDE_DOOR = { x: -3.15, half: 0.43, sill: 0.2, top: 2.27 };
/**
 * The low shed dormer over the entry, with two small windows. It sits well up the roof, as in the
 * photos, with metal roofing below it running down to the pent roof, and shingles above. It is 1.06 m
 * wide and 0.53 m tall, and stands where it shows centred over the side door; its roof keeps the same
 * low pitch back to the main slope.
 */
export const SHED = (() => {
  const z = 23.6;
  const mid = lineUp(SIDE_DOOR.x, z, WING.front);
  return { z, x0: mid - 0.53, x1: mid + 0.53, top: 4.76, meets: 5.11 };
})();
/** Half the width of each of the shed dormer's two windows, casing included, leaving 0.16 m of siding between them. */
export const shedWindow = (SHED.x1 - SHED.x0 - 0.16) / 4;
/**
 * The metal roofing over the entry, from the eave up to the foot of the shed dormer. It narrows from the
 * entry's full width at the eave to the dormer's width, so both its sides lean in and its seams fan
 * out, as on a roof seen from straight in front, like the porch roof's ends from in front of the house.
 * Gives the x at fraction t of the way across it, at depth z.
 */
export const entryMetalX = (t: number, z: number): number => {
  const k = (z - GARAGE.front) / (SHED.z - GARAGE.front);
  const left = WING.left + (SHED.x0 - WING.left) * k;
  const right = WING.right + (SHED.x1 - WING.right) * k;
  return left + (right - left) * t;
};

/** The main house: a Cape whose 12 in 12 roof comes down to meet the porch roof, with plain, close-cut gable ends. */
export const MAIN = { left: -2.0, right: 8.4, front: 21.6, back: 29.8, eave: 3.75, eaveZ: 21.4, ridge: 6.95, ridgeZ: 24.6 };

/**
 * The x at depth z that the camera sees over x on the front wall. The porch stands 2.4 m in front of
 * the wall, close enough that perspective spreads it about an eighth wider than the house behind, so
 * it is laid out by where its front lines up against the wall, as in the photos, and built that much
 * narrower. It is still drawn in true perspective, so its ends and columns show their depth like the
 * rest of the house.
 */
const overWall = (x: number, z: number): number => lineUp(x, z, MAIN.front);

/** Where the porch's front lines up against the wall: its ends, and its columns' centres. */
const PORCH_SEEN = { left: -1.85, right: 8.25, columns: [-1.4, 2.0, 4.4, 7.8] };

/**
 * The porch across the front: a deck, four square columns, and a shallow metal roof that runs on from
 * the main roof. Like everything on the front it is centred on the house. It stops short of the
 * corners by the same amount at each end, as in the photos, so the main roof's eave and the corner
 * boards show past it. The end columns stand just outside the outer windows' casings, with the beam
 * ending just past their caps, and the middle pair frame the door, so the middle bay is about 0.7 of
 * the outer two.
 */
export const PORCH = {
  left: overWall(PORCH_SEEN.left, 19.2),
  right: overWall(PORCH_SEEN.right, 19.2),
  front: 19.2,
  floor: 0.35,
  beam: 2.62,
  eave: 3.1,
  eaveZ: 19.0,
  // At the depth of the columns' front faces.
  columns: PORCH_SEEN.columns.map((x) => overWall(x, 19.23)),
  column: 0.17,
};

/** The front door, stained wood with glass, between two sidelights. The door, lanterns, windows and dormers are all centred on the house. */
export const DOOR = {
  x: 3.2,
  half: 0.43,
  top: 2.5,
  sidelights: [
    [2.37, 2.66],
    [3.74, 4.03],
  ] as Array<[number, number]>,
};
/** Black lanterns either side of the entry, just outside its casing; the middle columns stand right in front of them. */
export const LANTERNS = [1.96, 4.44];
/** Windows on the porch: six-over-one, glass from 1.05 m to 2.62 m, the outer pair the same distance in from each corner. */
export const WINDOWS = [-0.475, 1.175, 5.225, 6.875];
export const WINDOW = { half: 0.4, bottom: 1.05, top: 2.62 };
/** Gable dormers on the main roof, each with one window. They fill the roof from the porch roof nearly to the ridge, with gables of about 40°. */
export const DORMERS = [0.1, 3.2, 6.3];
export const DORMER = { z: 21.7, half: 1.12, wall: 1.36, peak: 2.27, glass: [0.12, 1.3] as [number, number], window: 0.36 };
/** The brick chimney, built against the outside of the right gable end and rising past the ridge. */
export const CHIMNEY = { x0: 8.47, x1: 9.32, z0: 24.1, z1: 25.1, top: 8.15 };
/** The granite step up to the porch. */
export const STEP = { x0: 2.025, x1: 4.375, z0: 18.62, z1: 19.2, y: 0.17 };

/** Height of the main roof's front slope at depth z. */
export const mainRoofY = (z: number): number => MAIN.eave + (z - MAIN.eaveZ) * ((MAIN.ridge - MAIN.eave) / (MAIN.ridgeZ - MAIN.eaveZ));
/** Height of the porch roof at depth z. */
export const porchRoofY = (z: number): number => PORCH.eave + ((z - PORCH.eaveZ) * (MAIN.eave - PORCH.eave)) / (MAIN.eaveZ - PORCH.eaveZ);
/** Height of the side-to-side roof over the garage and entry, on its front slope, at depth z. */
export const sideRoofY = (z: number): number => GARAGE.wall + ((z - GARAGE.front) * (GARAGE.ridge - GARAGE.wall)) / (GARAGE.ridgeZ - GARAGE.front);
/** Depth at which that slope reaches height y. */
export const sideRoofZ = (y: number): number => GARAGE.front + ((y - GARAGE.wall) * (GARAGE.ridgeZ - GARAGE.front)) / (GARAGE.ridge - GARAGE.wall);

/**
 * The x of the left end of the garage's side-to-side roof at height y. The camera stands square to
 * the main house, about 13 m right of this end, and in true perspective the end would lean far in
 * and hide behind the gable's rake. Seen from in front of the garage it stands nearly upright, as
 * in the photos, so the end is drawn out along the ridge to lean in only as much as the main
 * roof's right end does, mirrored. Behind the roof, nothing shows the difference.
 */
export const garageEndX = (() => {
  const { left, front, wall, ridge, ridgeZ } = GARAGE;
  const x0 = left - 0.06;
  const top = ridge + 0.04;
  // How far the main roof's right end leans in on the picture for each unit it rises there.
  const r = MAIN.right + 0.06 - CAMERA_X;
  const lean = (r / MAIN.eaveZ - r / MAIN.ridgeZ) / ((MAIN.ridge - EYE) / MAIN.ridgeZ - (MAIN.eave - EYE) / MAIN.eaveZ);
  const rise = (top - EYE) / ridgeZ - (wall - EYE) / front;
  const atRidge = CAMERA_X + ((x0 - CAMERA_X) / front + lean * rise) * ridgeZ;
  return (y: number): number => x0 + ((atRidge - x0) * Math.max(0, y - wall)) / (top - wall);
})();


/** Foundation plantings in front of the porch: x, size, and whether it's the flowering kind. */
export const SHRUBS: Array<[number, number, boolean]> = [
  [-1.75, 0.42, true],
  [-0.65, 0.34, false],
  [0.45, 0.46, false],
  [1.55, 0.36, true],
  [5.35, 0.62, false],
  [6.45, 0.78, false],
  [7.65, 0.82, false],
  [8.75, 0.72, false],
];
export const SHRUB_Z = PORCH.front - 0.5;

/** Stepping stones across the lawn from the driveway to the porch step. */
export const STONES: Array<[number, number, number]> = [
  [-1.05, 17.55, 0.62],
  [-0.05, 17.35, 0.55],
  [0.95, 17.45, 0.6],
  [1.9, 17.75, 0.56],
  [2.75, 18.2, 0.5],
];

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

const bankNoise = wander(83);

/** The boulder wall beside the garage: two tiers, the lower in front. Rows by depth, base and height. */
export const WALL = {
  rows: [
    { z: 20.95, y: 0, height: 0.78, depth: 0.95 },
    { z: 22.35, y: 0.62, height: 0.72, depth: 1.0 },
    { z: 22.6, y: 1.18, height: 0.66, depth: 0.9 },
  ],
  /** The planted step between the tiers. */
  step: { y: 0.72, z0: 21.25, z1: 22.9 },
};

/** Ground height on the wooded bank left of the garage, which rises away from the street. */
export function hillY(x: number, z: number): number {
  if (x > GARAGE.left - 0.05 || z < 22.9) return 0;
  const rise = Math.min(1, (z - 22.9) / 0.6);
  return rise * (1.95 + (z - 22.9) * 0.1 + bankNoise(x * 0.3 + z * 0.17) * 0.55 + Math.max(0, -12 - x) * 0.035);
}
