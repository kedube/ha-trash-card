import {
  Color,
  DoubleSide,
  Euler,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  MeshDepthMaterial,
  MeshLambertMaterial,
  PlaneGeometry,
  Quaternion,
  RGBADepthPacking,
  Vector3,
  type Texture,
} from "three";
import { random } from "../scene/world";

/** A volume to fill with leaf cards: an ellipsoid crown, or a cone for a spruce. */
export interface Crown {
  center: Vector3;
  radii: Vector3;
  cone?: boolean;
  cards: number;
  size: [number, number];
  colors: string[];
}

/**
 * Leaves as alpha-tested cards, all trees in one instanced draw. Each card is shaded with the
 * normal of its crown's surface rather than its own, so a canopy lights like a ball of foliage:
 * bright where it faces the sun, dark underneath, without the flat look of single cards. With
 * `facing`, cards are turned roughly toward the camera, for trees seen only from afar.
 */
export function foliage(crowns: Crown[], map: Texture, seed: number, alphaTest = 0.5, facing = false): InstancedMesh {
  const total = crowns.reduce((n, c) => n + c.cards, 0);
  const geometry = new PlaneGeometry(1, 1);
  const centers = new Float32Array(total * 3);
  // Alpha to coverage feathers the cut-out edges of the leaves across the multisampled pixels.
  const material = new MeshLambertMaterial({ map, alphaTest, side: DoubleSide, alphaToCoverage: true });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec3 crown;")
      .replace(
        "#include <defaultnormal_vertex>",
        `vec3 leafPos = (instanceMatrix * vec4(position, 1.0)).xyz;
        vec3 outward = leafPos - crown;
        vec3 transformedNormal = normalize(normalMatrix * normalize(outward + vec3(0.0, 0.35 * length(outward), 0.0)));`,
      );
    // Keep the crown normal on both faces of a card, instead of flipping it for the back face.
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_begin>",
      `float faceDirection = 1.0;
      vec3 normal = normalize(vNormal);
      vec3 nonPerturbedNormal = normal;`,
    );
  };
  material.customProgramCacheKey = () => "crown-foliage";

  const mesh = new InstancedMesh(geometry, material, total);
  const r = random(seed);
  const m = new Matrix4();
  const q = new Quaternion();
  const e = new Euler();
  const p = new Vector3();
  const s = new Vector3();
  const color = new Color();
  let i = 0;
  for (const c of crowns) {
    for (let k = 0; k < c.cards; k++, i++) {
      if (c.cone) {
        // Up the spruce, narrowing toward the tip, mostly near its surface.
        const t = Math.pow(r(), 0.8);
        const a = r() * Math.PI * 2;
        const d = (1 - t) * (0.55 + 0.45 * Math.sqrt(r()));
        p.set(Math.cos(a) * d * c.radii.x, (t - 0.5) * 2 * c.radii.y, Math.sin(a) * d * c.radii.z);
      } else {
        // A point in the ellipsoid, pushed out toward its surface where leaves gather.
        const u = r() * 2 - 1;
        const a = r() * Math.PI * 2;
        const d = Math.pow(r(), 0.33) * (0.55 + 0.45 * r());
        const w = Math.sqrt(1 - u * u);
        p.set(Math.cos(a) * w * d * c.radii.x, u * d * c.radii.y, Math.sin(a) * w * d * c.radii.z);
      }
      p.add(c.center);
      // Far off, cards turned edge-on show as streaks: there, keep them roughly facing the camera.
      q.setFromEuler(facing ? e.set((r() - 0.5) * 1.1, (r() - 0.5) * 1.1, r() * Math.PI * 2) : e.set(r() * Math.PI, r() * Math.PI, r() * Math.PI));
      const size = c.size[0] + r() * (c.size[1] - c.size[0]);
      mesh.setMatrixAt(i, m.compose(p, q, s.set(size, size, size)));
      color.set(c.colors[Math.floor(r() * c.colors.length)]).multiplyScalar(0.85 + r() * 0.3);
      mesh.setColorAt(i, color);
      centers.set([c.center.x, c.center.y, c.center.z], i * 3);
    }
  }
  geometry.setAttribute("crown", new InstancedBufferAttribute(centers, 3));
  mesh.customDepthMaterial = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, map, alphaTest });
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  return mesh;
}
