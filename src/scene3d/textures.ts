import { CanvasTexture, ClampToEdgeWrapping, RepeatWrapping, SRGBColorSpace, NoColorSpace, type Texture } from "three";
import { random } from "../scene/world";

// Every surface texture is painted at runtime from seeded noise, so the card ships no images and
// draws the same every time. Textures are in metres: one repeat of each covers `size` metres.

type RGB = [number, number, number];

function canvas(width: number, height = width): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  return [c, c.getContext("2d", { willReadFrequently: false })!];
}

function hex(color: string): RGB {
  return [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)) as RGB;
}

/** Tileable fractal value noise, 0 to 1, for a size × size image. */
export function fbm(size: number, cells: number, octaves: number, seed: number, persistence = 0.5): Float32Array {
  const out = new Float32Array(size * size);
  let amplitude = 1;
  let total = 0;
  for (let o = 0; o < octaves; o++) {
    const n = cells << o;
    const r = random(seed + o * 101);
    const lattice = Float32Array.from({ length: n * n }, r);
    for (let y = 0; y < size; y++) {
      const fy = (y / size) * n;
      const y0 = Math.floor(fy);
      const ty = smooth(fy - y0);
      const r0 = (y0 % n) * n;
      const r1 = ((y0 + 1) % n) * n;
      for (let x = 0; x < size; x++) {
        const fx = (x / size) * n;
        const x0 = Math.floor(fx);
        const tx = smooth(fx - x0);
        const c0 = x0 % n;
        const c1 = (x0 + 1) % n;
        const top = lattice[r0 + c0] + (lattice[r0 + c1] - lattice[r0 + c0]) * tx;
        const bottom = lattice[r1 + c0] + (lattice[r1 + c1] - lattice[r1 + c0]) * tx;
        out[y * size + x] += (top + (bottom - top) * ty) * amplitude;
      }
    }
    total += amplitude;
    amplitude *= persistence;
  }
  for (let i = 0; i < out.length; i++) out[i] /= total;
  return out;
}

const smooth = (t: number) => t * t * (3 - 2 * t);

/** Fills an image from noise: colour a where the noise is low, b where it's high, plus fine grain. */
function paint(ctx: CanvasRenderingContext2D, size: number, noise: Float32Array, a: RGB, b: RGB, grain: number, seed: number): void {
  const img = ctx.createImageData(size, size);
  const r = random(seed);
  for (let i = 0; i < noise.length; i++) {
    const t = noise[i];
    const g = (r() - 0.5) * grain;
    img.data[i * 4] = a[0] + (b[0] - a[0]) * t + g;
    img.data[i * 4 + 1] = a[1] + (b[1] - a[1]) * t + g;
    img.data[i * 4 + 2] = a[2] + (b[2] - a[2]) * t + g;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

function texture(c: HTMLCanvasElement, size: [number, number], color = true): Texture {
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.colorSpace = color ? SRGBColorSpace : NoColorSpace;
  t.anisotropy = 8;
  t.repeat.set(1 / size[0], 1 / size[1]);
  return t;
}

/** Contrast-stretches noise around its middle. */
function stretch(noise: Float32Array, k: number): Float32Array {
  return noise.map((v) => Math.min(1, Math.max(0, 0.5 + (v - 0.5) * k)));
}

export function grass(dark: string, light: string, seed = 1): Texture {
  const size = 512;
  const [c, ctx] = canvas(size);
  paint(ctx, size, stretch(fbm(size, 4, 6, seed), 2.2), hex(dark), hex(light), 18, seed);
  // Blades: short strokes leaning every way, darker and lighter than the turf.
  const r = random(seed + 9);
  const [dr, dg, db] = hex(dark);
  ctx.lineCap = "round";
  for (let i = 0; i < 9000; i++) {
    const x = r() * size;
    const y = r() * size;
    const k = 0.55 + r() * 0.75;
    ctx.strokeStyle = `rgba(${dr * k | 0},${dg * k | 0},${db * k | 0},${0.35 + r() * 0.4})`;
    ctx.lineWidth = 0.8 + r();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (r() - 0.5) * 4, y - 3 - r() * 5);
    ctx.stroke();
  }
  return texture(c, [2, 2]);
}

export function snow(seed = 2): Texture {
  const size = 512;
  const [c, ctx] = canvas(size);
  paint(ctx, size, stretch(fbm(size, 3, 5, seed), 1.6), [214, 223, 233], [246, 249, 252], 6, seed);
  const r = random(seed);
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.5 + r() * 0.5})`;
    ctx.fillRect(r() * size, r() * size, 1, 1);
  }
  return texture(c, [4, 4]);
}

export function asphalt(base: string, seed = 3): Texture {
  const size = 512;
  const [c, ctx] = canvas(size);
  const b = hex(base);
  paint(ctx, size, stretch(fbm(size, 6, 5, seed), 1.8), b.map((v) => v * 0.86) as RGB, b.map((v) => v * 1.12) as RGB, 26, seed);
  const r = random(seed + 1);
  for (let i = 0; i < 7000; i++) {
    const light = r() < 0.5;
    ctx.fillStyle = light ? `rgba(200,200,195,${0.15 + r() * 0.3})` : `rgba(10,10,12,${0.2 + r() * 0.3})`;
    const s = 0.8 + r() * 1.6;
    ctx.fillRect(r() * size, r() * size, s, s);
  }
  return texture(c, [3, 3]);
}

/** A concrete slab with its joints along two edges: one repeat is one slab. */
export function concrete(base: string, slab: number, seed = 4): Texture {
  const size = 256;
  const [c, ctx] = canvas(size);
  const b = hex(base);
  paint(ctx, size, stretch(fbm(size, 4, 5, seed), 1.6), b.map((v) => v * 0.92) as RGB, b.map((v) => v * 1.06) as RGB, 14, seed);
  ctx.fillStyle = "rgba(40,38,34,0.45)";
  ctx.fillRect(0, 0, size, 2);
  ctx.fillRect(0, 0, 2, size);
  return texture(c, [slab, slab]);
}

/** Granite or fieldstone: mottled grey. */
export function stone(base: string, seed = 5): Texture {
  const size = 256;
  const [c, ctx] = canvas(size);
  const b = hex(base);
  paint(ctx, size, stretch(fbm(size, 8, 4, seed), 2), b.map((v) => v * 0.78) as RGB, b.map((v) => v * 1.15) as RGB, 30, seed);
  return texture(c, [1, 1]);
}

/** Painted clapboard: one repeat is a metre with boards 13 cm apart. Returns colour and bump. */
export function clapboard(base: string): [Texture, Texture] {
  const size = 256;
  const board = size / 7.7;
  const [c, ctx] = canvas(size);
  const [b, bctx] = canvas(size);
  const [r, g, bl] = hex(base);
  const grain = fbm(size, 16, 3, 8);
  const img = ctx.createImageData(size, size);
  const bump = bctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    // Within a board: the lap's shadow at the top, light down the face, a bright lower edge.
    const t = (y % board) / board;
    const shade = t < 0.08 ? 0.68 + t * 3 : t > 0.93 ? 1.08 : 0.96 + t * 0.08;
    const height = t < 0.08 ? 0 : 0.35 + t * 0.65;
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const k = shade * (0.97 + grain[y * size + x] * 0.06);
      img.data[i] = r * k;
      img.data[i + 1] = g * k;
      img.data[i + 2] = bl * k;
      img.data[i + 3] = 255;
      bump.data[i] = bump.data[i + 1] = bump.data[i + 2] = height * 255;
      bump.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  bctx.putImageData(bump, 0, 0);
  return [texture(c, [1, 1]), texture(b, [1, 1], false)];
}

/** Asphalt shingles: staggered tabs in slightly different greys. Returns colour and bump. */
export function shingles(base: string, seed = 6): [Texture, Texture] {
  const size = 512;
  const rows = 14; // 14 cm courses over 2 m
  const rowH = size / rows;
  const tab = size / 6; // 33 cm tabs
  const [c, ctx] = canvas(size);
  const [b, bctx] = canvas(size);
  const [r0, g0, b0] = hex(base);
  const r = random(seed);
  paint(ctx, size, fbm(size, 16, 3, seed), [r0 * 0.9, g0 * 0.9, b0 * 0.9], [r0 * 1.1, g0 * 1.1, b0 * 1.1], 30, seed);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, size, size);
  for (let row = 0; row < rows; row++) {
    const y = row * rowH;
    const offset = (row % 2) * tab * 0.5 + r() * 10;
    for (let x = -tab; x < size + tab; x += tab) {
      const k = 0.86 + r() * 0.26;
      ctx.fillStyle = `rgba(${r0 * k | 0},${g0 * k | 0},${b0 * k | 0},0.55)`;
      ctx.fillRect(x + offset, y, tab - 2, rowH);
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillRect(x + offset + tab - 2, y + rowH * 0.35, 2, rowH * 0.65);
    }
    // Each course overlaps the one above it, casting a thin shadow.
    const grad = ctx.createLinearGradient(0, y + rowH - 5, 0, y + rowH);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(1, "rgba(0,0,0,0.45)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, y + rowH - 5, size, 5);
    const bg = bctx.createLinearGradient(0, y, 0, y + rowH);
    bg.addColorStop(0, "#606060");
    bg.addColorStop(1, "#d0d0d0");
    bctx.fillStyle = bg;
    bctx.fillRect(0, y, size, rowH);
  }
  return [texture(c, [2, 2]), texture(b, [2, 2], false)];
}

export function brick(seed = 7): Texture {
  const size = 256;
  const [c, ctx] = canvas(size);
  ctx.fillStyle = "#cbbcae";
  ctx.fillRect(0, 0, size, size);
  const r = random(seed);
  const rows = 15;
  const h = size / rows;
  const w = size / 4.4;
  for (let row = 0; row < rows; row++) {
    const offset = (row % 2) * w * 0.5;
    for (let x = -w; x < size; x += w) {
      const k = 0.8 + r() * 0.35;
      ctx.fillStyle = `rgb(${142 * k | 0},${66 * k | 0},${50 * k | 0})`;
      ctx.fillRect(x + offset + 1.5, row * h + 1.5, w - 3, h - 3);
    }
  }
  return texture(c, [1, 1]);
}

/** A clump of leaves on a transparent card, in greys so each card can be tinted. */
export function leaves(seed = 8): Texture {
  const size = 256;
  const [c, ctx] = canvas(size);
  const r = random(seed);
  for (let i = 0; i < 150; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * size * 0.38;
    const x = size / 2 + Math.cos(a) * d;
    const y = size / 2 + Math.sin(a) * d;
    const len = 9 + r() * 12;
    const k = 150 + r() * 105;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(r() * Math.PI * 2);
    ctx.fillStyle = `rgb(${k | 0},${k | 0},${k | 0})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, len, len * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = ClampToEdgeWrapping;
  return t;
}

/** Fine bare twigs on a transparent card, for winter woods seen from afar. */
export function twigs(seed = 9): Texture {
  const size = 256;
  const [c, ctx] = canvas(size);
  const r = random(seed);
  ctx.strokeStyle = "#d8d8d8";
  ctx.lineCap = "round";
  const grow = (x: number, y: number, angle: number, length: number, width: number, depth: number) => {
    const ex = x + Math.cos(angle) * length;
    const ey = y + Math.sin(angle) * length;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    if (depth === 0) return;
    for (let i = 0; i < 3; i++) grow(ex, ey, angle + (r() - 0.5) * 1.4, length * (0.6 + r() * 0.2), width * 0.7, depth - 1);
  };
  for (let i = 0; i < 4; i++) grow(size * (0.3 + r() * 0.4), size, -Math.PI / 2 + (r() - 0.5) * 0.8, size * 0.28, 3, 5);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/** The recycling symbol, white on transparent, for the front of a bin. */
export function recycleDecal(): Texture {
  const size = 128;
  const [c, ctx] = canvas(size);
  ctx.translate(size / 2, size / 2);
  ctx.scale(size / 13, size / 13);
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 1.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const d of ["M-4.6 0.4A4.6 4.6 0 0 1 3.6 -2.9", "M1.4 -4.6L3.8 -2.8L1.2 -1.4", "M4.6 -0.4A4.6 4.6 0 0 1 -3.6 2.9", "M-1.4 4.6L-3.8 2.8L-1.2 1.4"]) {
    ctx.stroke(new Path2D(d));
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

export function leafDecal(): Texture {
  const size = 128;
  const [c, ctx] = canvas(size);
  ctx.translate(size / 2, size / 2);
  ctx.scale(size / 13, size / 13);
  ctx.fillStyle = "#fff";
  ctx.fill(new Path2D("M-4.5 4C-5 -3 0 -5.5 5 -5.5C5 1 1 4.6 -4.5 4Z"));
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/** A lit room seen through a window: warm, brighter in the middle, curtains at the sides. */
export function litWindow(): Texture {
  const [c, ctx] = canvas(64, 128);
  const g = ctx.createRadialGradient(32, 60, 4, 32, 64, 70);
  g.addColorStop(0, "#fff0c8");
  g.addColorStop(0.6, "#ffc46a");
  g.addColorStop(1, "#d9822e");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 128);
  ctx.fillStyle = "rgba(150,70,20,0.55)";
  ctx.fillRect(0, 0, 11, 128);
  ctx.fillRect(53, 0, 11, 128);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/** The moon: a soft-edged disc with a few darker seas. */
export function moon(): Texture {
  const size = 128;
  const [c, ctx] = canvas(size);
  const glow = ctx.createRadialGradient(64, 64, 10, 64, 64, 64);
  glow.addColorStop(0, "rgba(220,228,255,0.5)");
  glow.addColorStop(0.35, "rgba(170,185,230,0.12)");
  glow.addColorStop(1, "rgba(170,185,230,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#f4f1e6";
  ctx.beginPath();
  ctx.arc(64, 64, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(150,145,130,0.35)";
  for (const [x, y, r] of [[59, 60, 4], [68, 67, 3], [62, 70, 2.5], [70, 58, 2]]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/** Slow blotches of light and dark, 0 to 1, to break up the repeats of a ground texture. Grey, linear. */
export function blotches(seed = 10): Texture {
  const size = 128;
  const [c, ctx] = canvas(size);
  paint(ctx, size, stretch(fbm(size, 3, 4, seed, 0.55), 1.8), [0, 0, 0], [255, 255, 255], 0, seed);
  const t = texture(c, [1, 1], false);
  t.repeat.set(1, 1);
  return t;
}

/** A soft dark pool, opaque at the middle and fading to nothing: shade where things meet the ground. */
export function contact(): Texture {
  const size = 64;
  const [c, ctx] = canvas(size);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,0.6)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = ClampToEdgeWrapping;
  return t;
}

/**
 * Cedar shingles, weathered and painted pale grey: courses 15 cm apart, each a row of shingles of
 * random widths with dark joints between them and a shadow under the butt. Returns colour and bump.
 */
export function cedar(base: string, seed = 11): [Texture, Texture] {
  const size = 512;
  const courses = 14; // over 2 m
  const rowH = size / courses;
  const [c, ctx] = canvas(size);
  const [b, bctx] = canvas(size);
  const [r0, g0, b0] = hex(base);
  const r = random(seed);
  paint(ctx, size, fbm(size, 32, 3, seed), [r0 * 0.95, g0 * 0.95, b0 * 0.95], [r0 * 1.04, g0 * 1.04, b0 * 1.04], 10, seed);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, size, size);
  for (let row = 0; row < courses; row++) {
    const y = row * rowH;
    let x = -r() * 40;
    while (x < size) {
      const w = 22 + r() * 60;
      const k = 0.94 + r() * 0.1;
      ctx.fillStyle = `rgba(${r0 * k | 0},${g0 * k | 0},${b0 * k | 0},0.6)`;
      ctx.fillRect(x, y, w - 1.5, rowH);
      ctx.fillStyle = "rgba(40,40,40,0.45)";
      ctx.fillRect(x + w - 1.5, y, 1.5, rowH);
      bctx.fillStyle = "#404040";
      bctx.fillRect(x + w - 1.5, y, 1.5, rowH);
      x += w;
    }
    const grad = ctx.createLinearGradient(0, y + rowH - 5, 0, y + rowH);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(1, "rgba(0,0,0,0.42)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, y + rowH - 5, size, 5);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(0, y, size, 1.5);
    const bg = bctx.createLinearGradient(0, y, 0, y + rowH);
    bg.addColorStop(0, "#585858");
    bg.addColorStop(1, "#c8c8c8");
    bctx.globalCompositeOperation = "multiply";
    bctx.fillStyle = bg;
    bctx.fillRect(0, y, size, rowH);
    bctx.globalCompositeOperation = "source-over";
  }
  return [texture(c, [2, 2]), texture(b, [2, 2], false)];
}

/** Standing-seam metal: flat pans 45 cm wide between raised seams. Returns colour and bump; the seams run along v. */
export function seam(base: string): [Texture, Texture] {
  const [c, ctx] = canvas(64, 64);
  const [b, bctx] = canvas(64, 64);
  const [r0, g0, b0] = hex(base);
  for (let x = 0; x < 64; x++) {
    // A slight oil-canning across each pan, and the seam itself at the edge.
    const k = x < 3 ? 1.35 : x < 5 ? 0.7 : 0.97 + Math.sin((x / 64) * Math.PI) * 0.05;
    ctx.fillStyle = `rgb(${Math.min(255, r0 * k) | 0},${Math.min(255, g0 * k) | 0},${Math.min(255, b0 * k) | 0})`;
    ctx.fillRect(x, 0, 1, 64);
    const h = x < 3 ? 255 : x < 5 ? 60 : 128 + Math.sin((x / 64) * Math.PI) * 18;
    bctx.fillStyle = `rgb(${h | 0},${h | 0},${h | 0})`;
    bctx.fillRect(x, 0, 1, 64);
  }
  return [texture(c, [0.45, 1]), texture(b, [0.45, 1], false)];
}

/** A crushed-stone driveway: pale grey chips packed tight, a few darker and a few nearly white. */
export function gravel(seed = 12): Texture {
  const size = 512;
  const [c, ctx] = canvas(size);
  paint(ctx, size, stretch(fbm(size, 8, 4, seed), 1.4), [118, 116, 110], [150, 148, 142], 20, seed);
  const r = random(seed + 1);
  for (let i = 0; i < 16000; i++) {
    const x = r() * size;
    const y = r() * size;
    const s = 1.2 + r() * 3.2;
    const tone = r();
    const k = tone < 0.12 ? 70 + r() * 30 : tone > 0.85 ? 205 + r() * 40 : 140 + r() * 50;
    const warm = (r() - 0.5) * 14;
    ctx.fillStyle = `rgb(${k + warm | 0},${k | 0},${k - warm * 0.6 | 0})`;
    ctx.beginPath();
    ctx.ellipse(x, y, s, s * (0.6 + r() * 0.4), r() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(x - s * 0.4, y - s * 0.5, s * 0.5, s * 0.3);
  }
  return texture(c, [1.6, 1.6]);
}

/** The floor of the woods: old leaves, brown and grey, with bits of green. */
export function forestFloor(seed = 13): Texture {
  const size = 512;
  const [c, ctx] = canvas(size);
  paint(ctx, size, stretch(fbm(size, 6, 5, seed), 1.8), [62, 48, 36], [112, 92, 70], 22, seed);
  const r = random(seed + 2);
  for (let i = 0; i < 5000; i++) {
    const x = r() * size;
    const y = r() * size;
    const tone = r();
    ctx.fillStyle = tone < 0.15 ? `rgba(80,92,52,0.5)` : tone < 0.6 ? `rgba(${120 + r() * 50 | 0},${86 + r() * 30 | 0},${50 + r() * 20 | 0},0.55)` : `rgba(40,30,22,0.45)`;
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + r() * 3, 1 + r() * 1.6, r() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  return texture(c, [3, 3]);
}

/**
 * Weathered field granite, one repeat a metre: grey with black and white speckle, darker stains
 * and pale lichen blotches. Returns colour and bump.
 */
export function granite(base: string, seed = 40): [Texture, Texture] {
  const size = 256;
  const [c, ctx] = canvas(size);
  const [bc, bctx] = canvas(size);
  const [r0, g0, b0] = hex(base);
  const broad = stretch(fbm(size, 3, 4, seed), 1.8);
  const lichen = stretch(fbm(size, 6, 4, seed + 7), 3.2);
  const pits = fbm(size, 32, 2, seed + 3);
  const r = random(seed + 11);
  const img = ctx.createImageData(size, size);
  const bump = bctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const speck = r();
    // Feldspar flecks light, biotite dark, quartz in between.
    const fleck = speck < 0.07 ? 0.55 : speck > 0.94 ? 1.28 : 0.93 + (speck - 0.5) * 0.16;
    const stain = 0.78 + broad[i] * 0.34;
    let [rr, gg, bb] = [r0 * fleck * stain, g0 * fleck * stain, b0 * fleck * stain];
    // Lichen: pale grey-green, crusted in patches.
    const l = Math.max(0, lichen[i] - 0.62) * 2.6;
    if (l > 0) {
      const k = Math.min(1, l) * 0.6;
      rr += (176 - rr) * k;
      gg += (182 - gg) * k;
      bb += (160 - bb) * k;
    }
    img.data[i * 4] = rr;
    img.data[i * 4 + 1] = gg;
    img.data[i * 4 + 2] = bb;
    img.data[i * 4 + 3] = 255;
    bump.data[i * 4] = bump.data[i * 4 + 1] = bump.data[i * 4 + 2] = (pits[i] * 0.7 + broad[i] * 0.3 + l * 0.15) * 255;
    bump.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  bctx.putImageData(bump, 0, 0);
  return [texture(c, [1, 1]), texture(bc, [1, 1], false)];
}

/**
 * Salt-and-pepper granite with hand-pitched faces, for the lamp post: light grey with black biotite
 * and white feldspar flecks, and a bump of shallow chips, longer than they are wide, as the
 * pitching tool leaves them down a post.
 */
export function pitchedGranite(seed = 61): [Texture, Texture] {
  const size = 256;
  const [c, ctx] = canvas(size);
  const [bc, bctx] = canvas(size);
  const [r0, g0, b0] = hex("#8e8f89");
  const broad = stretch(fbm(size, 3, 3, seed), 1.5);
  const chips = stretch(fbm(size, 12, 3, seed + 5), 0.45);
  const grain = fbm(size, 48, 2, seed + 9);
  const r = random(seed + 13);
  const img = ctx.createImageData(size, size);
  const bump = bctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const speck = r();
    const fleck = speck < 0.2 ? 0.32 : speck > 0.92 ? 1.25 : 0.95 + (speck - 0.5) * 0.16;
    const tone = (0.84 + broad[i] * 0.28) * fleck;
    img.data[i * 4] = r0 * tone;
    img.data[i * 4 + 1] = g0 * tone;
    img.data[i * 4 + 2] = b0 * tone;
    img.data[i * 4 + 3] = 255;
    // Chips: flat-bottomed hollows with sharp rims, then the stone's own grain.
    const chip = Math.min(1, Math.max(0, (chips[i] - 0.38) * 3.2));
    bump.data[i * 4] = bump.data[i * 4 + 1] = bump.data[i * 4 + 2] = (chip * 0.7 + grain[i] * 0.3) * 255;
    bump.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  bctx.putImageData(bump, 0, 0);
  return [texture(c, [1, 1]), texture(bc, [1, 1], false)];
}
