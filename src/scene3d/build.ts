import {
  BoxGeometry,
  BufferGeometry,
  CylinderGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  Quaternion,
  Vector3,
  type Material,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/** World metres (x right, y up, z away from the camera) to three.js, where the camera looks down -z. */
export const v = (x: number, y: number, z: number): Vector3 => new Vector3(x, y, -z);

const UP = new Vector3(0, 1, 0);

/**
 * Collects static geometry by material, then merges each material's pieces into one mesh, so a
 * street of hundreds of parts draws in a handful of calls. Texture coordinates are in metres.
 */
export class Builder {
  private parts = new Map<Material, BufferGeometry[]>();

  add(material: Material, geometry: BufferGeometry): void {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    if (!g.getAttribute("uv")) g.setAttribute("uv", new Float32BufferAttribute(new Float32Array((g.getAttribute("position").count) * 2), 2));
    let list = this.parts.get(material);
    if (!list) this.parts.set(material, (list = []));
    list.push(g);
  }

  /** A box between two corners in world metres; z0 is the near face. */
  box(material: Material, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): void {
    const w = x1 - x0;
    const h = y1 - y0;
    const d = z1 - z0;
    const g = new BoxGeometry(w, h, d);
    metreUVs(g, w, h, d);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, -(z0 + z1) / 2);
    this.add(material, g);
  }

  /** A flat polygon through world points, wound counter-clockwise as seen from its front, with UVs from `uv`. */
  poly(material: Material, points: Vector3[], uv: (p: Vector3) => [number, number]): void {
    const pos: number[] = [];
    const uvs: number[] = [];
    for (let i = 1; i < points.length - 1; i++) {
      for (const p of [points[0], points[i], points[i + 1]]) {
        pos.push(p.x, p.y, p.z);
        uvs.push(...uv(p));
      }
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
    g.computeVertexNormals();
    this.add(material, g);
  }

  /** A round or square rod from a to b. */
  rod(material: Material, a: Vector3, b: Vector3, radiusA: number, radiusB = radiusA, sides = 8): void {
    const dir = b.clone().sub(a);
    const g = new CylinderGeometry(radiusB, radiusA, dir.length(), sides, 1, false);
    g.applyQuaternion(new Quaternion().setFromUnitVectors(UP, dir.normalize()));
    g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    this.add(material, g);
  }

  /** A board from one point to another: width across it in x, depth in z, before it's turned to lie along the line. */
  beam(material: Material, from: Vector3, to: Vector3, width: number, depth: number): void {
    const dir = to.clone().sub(from);
    const g = new BoxGeometry(width, dir.length(), depth);
    g.applyQuaternion(new Quaternion().setFromUnitVectors(UP, dir.normalize()));
    g.translate((from.x + to.x) / 2, (from.y + to.y) / 2, (from.z + to.z) / 2);
    this.add(material, g);
  }

  build(cast = true, receive = true): Group {
    const group = new Group();
    for (const [material, list] of this.parts) {
      const mesh = new Mesh(mergeGeometries(list, false)!, material);
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      group.add(mesh);
      for (const g of list) g.dispose();
    }
    this.parts.clear();
    return group;
  }
}

/** Gives a box's faces texture coordinates in metres, so textures keep their scale on any size of box. */
export function metreUVs(g: BoxGeometry, w: number, h: number, d: number): void {
  const uv = g.getAttribute("uv");
  // Faces in order: +x, -x, +y, -y, +z, -z; four vertices each.
  const sizes: Array<[number, number]> = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) {
    for (let i = 0; i < 4; i++) {
      const k = f * 4 + i;
      uv.setXY(k, uv.getX(k) * sizes[f][0], uv.getY(k) * sizes[f][1]);
    }
  }
  uv.needsUpdate = true;
}
