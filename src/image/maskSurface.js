import {Point3D} from '../math/point.js';

/**
 * @import {Geometry} from './geometry.js';
 */

/**
 * Surface mesh: a closed triangulated surface in patient coordinates.
 *
 * @typedef {object} SurfaceMesh
 * @property {Float32Array} points The point coordinates (mm) in the
 *   frame of reference of the geometry, three values (x, y, z) per point.
 * @property {Uint32Array} triangles The triangle point indices,
 *   three per triangle, 1-based (PS3.3 C.27.2.1.1), in counter
 *   clockwise order seen from the outside.
 * @property {boolean} manifold True if the mesh is a 2-manifold: each
 *   edge is shared by exactly two triangles and the triangles around
 *   each point form a single fan.
 * @property {number[]} sliceRange The first and last slice index, in the
 *   geometry, of the voxels of the mesh component.
 */

/**
 * Get the offset of a cube corner: corner c has the offset
 *   (c & 1, (c >> 1) & 1, (c >> 2) & 1).
 *
 * @param {number} corner The corner index (0 to 7).
 * @returns {number[]} The corner offset.
 */
function getCornerOffset(corner) {
  return [corner & 1, (corner >> 1) & 1, (corner >> 2) & 1];
}

/**
 * Cube edges: pairs of corners that differ by one bit, the first corner
 *   being the lower one.
 *
 * @type {number[][]}
 */
const CubeEdges = [];
for (let c = 0; c < 8; ++c) {
  for (let a = 0; a < 3; ++a) {
    if (((c >> a) & 1) === 0) {
      CubeEdges.push([c, c | (1 << a)]);
    }
  }
}

/**
 * Get the index of the edge between two corners.
 *
 * @param {number} c0 The first corner.
 * @param {number} c1 The second corner.
 * @returns {number} The edge index.
 */
function getEdgeIndex(c0, c1) {
  const lo = Math.min(c0, c1);
  const hi = Math.max(c0, c1);
  return CubeEdges.findIndex((edge) => edge[0] === lo && edge[1] === hi);
}

/**
 * Get the middle of a cube edge.
 *
 * @param {number} edge The edge index.
 * @returns {number[]} The edge middle.
 */
function getEdgeMiddle(edge) {
  const o0 = getCornerOffset(CubeEdges[edge][0]);
  const o1 = getCornerOffset(CubeEdges[edge][1]);
  return [(o0[0] + o1[0]) / 2, (o0[1] + o1[1]) / 2, (o0[2] + o1[2]) / 2];
}

/**
 * Cube faces: the corners of each face in cyclic order and the face
 *   outward normal.
 *
 * @type {Array<{corners: number[], normal: number[]}>}
 */
const CubeFaces = [];
for (let a = 0; a < 3; ++a) {
  const u = (a + 1) % 3;
  const v = (a + 2) % 3;
  for (let s = 0; s < 2; ++s) {
    const corners = [[0, 0], [1, 0], [1, 1], [0, 1]].map(
      ([cu, cv]) => (s << a) | (cu << u) | (cv << v));
    const normal = [0, 0, 0];
    normal[a] = s === 1 ? 1 : -1;
    CubeFaces.push({corners, normal});
  }
}

/**
 * Orient a face segment: the segment goes from p to q if, seen from
 *   outside the cube, the given inside corner is on its right. Following
 *   the oriented segments then gives counter clockwise polygons seen from
 *   the outside of the surface.
 *
 * @param {number} e0 The first edge.
 * @param {number} e1 The second edge.
 * @param {number} insideCorner An inside corner of the face, on the
 *   inside side of the segment.
 * @param {number[]} normal The face outward normal.
 * @returns {number[]} The oriented segment as [from, to] edges.
 */
function orientSegment(e0, e1, insideCorner, normal) {
  const p = getEdgeMiddle(e0);
  const q = getEdgeMiddle(e1);
  const c = getCornerOffset(insideCorner);
  const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
  const w = [c[0] - p[0], c[1] - p[1], c[2] - p[2]];
  const cross = [
    d[1] * w[2] - d[2] * w[1],
    d[2] * w[0] - d[0] * w[2],
    d[0] * w[1] - d[1] * w[0]
  ];
  const dot = cross[0] * normal[0] + cross[1] * normal[1] +
    cross[2] * normal[2];
  return dot > 0 ? [e1, e0] : [e0, e1];
}

/**
 * Get the triangles of a marching cubes case.
 *
 * The case is triangulated from its faces: on each face, the edges
 *   that separate inside and outside corners are joined by segments,
 *   an ambiguous face (two diagonal inside corners) separating the inside
 *   corners. The decision only depends on the face corners, it is the same
 *   for the two cubes that share the face, so the mesh is closed.
 *   The segments form loops that are triangulated as fans.
 *
 * @param {number} caseIndex The case index: bit c is set if corner c
 *   is inside.
 * @returns {number[]} The triangles as edge indices, three per triangle.
 */
function getCaseTriangles(caseIndex) {
  const isInside = (corner) => ((caseIndex >> corner) & 1) === 1;
  /** @type {Map<number, number>} */
  const next = new Map();
  for (const face of CubeFaces) {
    const fc = face.corners;
    const crossing = [];
    for (let i = 0; i < 4; ++i) {
      if (isInside(fc[i]) !== isInside(fc[(i + 1) % 4])) {
        crossing.push(i);
      }
    }
    if (crossing.length === 2) {
      const insideCorner = fc.find(isInside);
      const [from, to] = orientSegment(
        getEdgeIndex(fc[crossing[0]], fc[(crossing[0] + 1) % 4]),
        getEdgeIndex(fc[crossing[1]], fc[(crossing[1] + 1) % 4]),
        insideCorner, face.normal);
      next.set(from, to);
    } else if (crossing.length === 4) {
      // ambiguous face: cut each inside corner from the others
      for (let i = 0; i < 4; ++i) {
        if (isInside(fc[i])) {
          const prev = fc[(i + 3) % 4];
          const after = fc[(i + 1) % 4];
          const [from, to] = orientSegment(
            getEdgeIndex(prev, fc[i]),
            getEdgeIndex(fc[i], after),
            fc[i], face.normal);
          next.set(from, to);
        }
      }
    }
  }
  // follow the segments to get the loops, triangulate them as fans
  const triangles = [];
  const done = new Set();
  for (const start of next.keys()) {
    if (done.has(start)) {
      continue;
    }
    const loop = [];
    let edge = start;
    while (!done.has(edge)) {
      done.add(edge);
      loop.push(edge);
      edge = next.get(edge);
    }
    for (let i = 1; i < loop.length - 1; ++i) {
      triangles.push(loop[0], loop[i], loop[i + 1]);
    }
  }
  return triangles;
}

/**
 * Marching cubes triangles of the 256 cases, as edge indices.
 *
 * @type {number[][]}
 */
const CaseTriangles = [];
for (let i = 0; i < 256; ++i) {
  CaseTriangles.push(getCaseTriangles(i));
}

/**
 * Get the voxels of a segment from its per slice buffers.
 *
 * @param {Record<number, Uint8Array>} sliceBuffers The binary slice
 *   buffers, indexed by slice index.
 * @param {number} width The slice width.
 * @param {number} height The slice height.
 * @returns {{min: number[], dims: number[], mask: Uint8Array}|undefined}
 *   The bounding box minimum and dimensions and the binary mask of
 *   the bounding box, undefined if there is no voxel.
 */
function getSegmentVoxels(sliceBuffers, width, height) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  const slices = Object.keys(sliceBuffers).map(Number);
  for (const k of slices) {
    const buffer = sliceBuffers[k];
    for (let j = 0; j < height; ++j) {
      for (let i = 0; i < width; ++i) {
        if (buffer[j * width + i] !== 0) {
          if (i < min[0]) {
            min[0] = i;
          }
          if (i > max[0]) {
            max[0] = i;
          }
          if (j < min[1]) {
            min[1] = j;
          }
          if (j > max[1]) {
            max[1] = j;
          }
          if (k < min[2]) {
            min[2] = k;
          }
          if (k > max[2]) {
            max[2] = k;
          }
        }
      }
    }
  }
  if (min[0] === Infinity) {
    return undefined;
  }
  const dims = [
    max[0] - min[0] + 1,
    max[1] - min[1] + 1,
    max[2] - min[2] + 1
  ];
  const mask = new Uint8Array(dims[0] * dims[1] * dims[2]);
  for (const k of slices) {
    if (k < min[2] || k > max[2]) {
      continue;
    }
    const buffer = sliceBuffers[k];
    const zOffset = (k - min[2]) * dims[0] * dims[1];
    for (let j = min[1]; j <= max[1]; ++j) {
      const yOffset = zOffset + (j - min[1]) * dims[0];
      for (let i = min[0]; i <= max[0]; ++i) {
        if (buffer[j * width + i] !== 0) {
          mask[yOffset + i - min[0]] = 1;
        }
      }
    }
  }
  return {min, dims, mask};
}

/**
 * Label the 26-connected components of a binary mask.
 *
 * @param {Uint8Array} mask The binary mask.
 * @param {number[]} dims The mask dimensions.
 * @returns {{labels: Int32Array, boxes: Array<{min: number[],
 *   max: number[]}>}} The component labels (1-based, 0 for background)
 *   and the bounding box of each component (labels[i] - 1 indexes boxes).
 */
export function labelComponents(mask, dims) {
  const [nx, ny, nz] = dims;
  const nxy = nx * ny;
  const labels = new Int32Array(mask.length);
  const stack = new Int32Array(mask.length);
  const boxes = [];
  for (let start = 0; start < mask.length; ++start) {
    if (mask[start] === 0 || labels[start] !== 0) {
      continue;
    }
    const label = boxes.length + 1;
    const box = {
      min: [Infinity, Infinity, Infinity],
      max: [-Infinity, -Infinity, -Infinity]
    };
    let top = 0;
    stack[top++] = start;
    labels[start] = label;
    while (top > 0) {
      const offset = stack[--top];
      const z = Math.floor(offset / nxy);
      const y = Math.floor((offset - z * nxy) / nx);
      const x = offset - z * nxy - y * nx;
      const pos = [x, y, z];
      for (let a = 0; a < 3; ++a) {
        if (pos[a] < box.min[a]) {
          box.min[a] = pos[a];
        }
        if (pos[a] > box.max[a]) {
          box.max[a] = pos[a];
        }
      }
      for (let dz = -1; dz <= 1; ++dz) {
        const zz = z + dz;
        if (zz < 0 || zz >= nz) {
          continue;
        }
        for (let dy = -1; dy <= 1; ++dy) {
          const yy = y + dy;
          if (yy < 0 || yy >= ny) {
            continue;
          }
          for (let dx = -1; dx <= 1; ++dx) {
            const xx = x + dx;
            if (xx < 0 || xx >= nx) {
              continue;
            }
            const neighbour = zz * nxy + yy * nx + xx;
            if (mask[neighbour] !== 0 && labels[neighbour] === 0) {
              labels[neighbour] = label;
              stack[top++] = neighbour;
            }
          }
        }
      }
    }
    boxes.push(box);
  }
  return {labels, boxes};
}

/**
 * Check if a triangle mesh is a 2-manifold: each edge is shared by
 *   exactly two triangles and the triangles around each point form
 *   a single fan.
 *
 * @param {Uint32Array|number[]} triangles The triangle point indices
 *   (any base).
 * @returns {boolean} True if the mesh is a 2-manifold.
 */
export function isManifoldMesh(triangles) {
  const nTriangles = triangles.length / 3;
  if (nTriangles === 0) {
    return false;
  }
  // edges: each one shared by exactly two triangles
  let maxIndex = 0;
  for (const index of triangles) {
    if (index > maxIndex) {
      maxIndex = index;
    }
  }
  const base = maxIndex + 1;
  /** @type {Map<number, number>} */
  const edgeCounts = new Map();
  for (let t = 0; t < nTriangles; ++t) {
    for (let e = 0; e < 3; ++e) {
      const a = triangles[3 * t + e];
      const b = triangles[3 * t + (e + 1) % 3];
      const key = Math.min(a, b) * base + Math.max(a, b);
      edgeCounts.set(key, (edgeCounts.get(key) ?? 0) + 1);
    }
  }
  for (const count of edgeCounts.values()) {
    if (count !== 2) {
      return false;
    }
  }
  // points: the opposite edges of the triangles around a point
  //   form a single cycle
  /** @type {Map<number, number[]>} */
  const links = new Map();
  for (let t = 0; t < nTriangles; ++t) {
    for (let e = 0; e < 3; ++e) {
      const p = triangles[3 * t + e];
      let link = links.get(p);
      if (typeof link === 'undefined') {
        link = [];
        links.set(p, link);
      }
      link.push(
        triangles[3 * t + (e + 1) % 3],
        triangles[3 * t + (e + 2) % 3]);
    }
  }
  for (const link of links.values()) {
    /** @type {Map<number, number[]>} */
    const adjacency = new Map();
    for (let i = 0; i < link.length; i += 2) {
      for (const [a, b] of [[link[i], link[i + 1]], [link[i + 1], link[i]]]) {
        const list = adjacency.get(a);
        if (typeof list === 'undefined') {
          adjacency.set(a, [b]);
        } else {
          list.push(b);
        }
      }
    }
    for (const list of adjacency.values()) {
      if (list.length !== 2) {
        return false;
      }
    }
    // walk the cycle from any node: it must visit all nodes
    const startNode = link[0];
    let previous = startNode;
    let current = adjacency.get(startNode)[0];
    let visited = 1;
    while (current !== startNode) {
      const neighbours = adjacency.get(current);
      const following = neighbours[0] === previous
        ? neighbours[1] : neighbours[0];
      previous = current;
      current = following;
      ++visited;
      if (visited > adjacency.size) {
        return false;
      }
    }
    if (visited !== adjacency.size) {
      return false;
    }
  }
  return true;
}

/**
 * Index to world transform: world = sliceOrigin(z) + x * axes[0] +
 *   y * axes[1].
 *
 * @typedef {object} IndexToWorld
 * @property {number[][]} axes The in-plane axes (column and row
 *   directions scaled by the spacing) and the mean slice step.
 * @property {function(number): number[]} getSliceOrigin Get the origin
 *   of a possibly fractional slice index.
 */

/**
 * Get the transform from index to world coordinates of a geometry.
 *
 * The slice origins are the geometry ones: the slices can be unevenly
 *   spaced or not aligned with the orientation normal (gantry tilt).
 *   The origin of a fractional slice index is interpolated between the
 *   neighbouring slices, and extrapolated with the first or last slice
 *   step outside of the geometry.
 *
 * @param {Geometry} geometry The geometry.
 * @returns {IndexToWorld} The transform.
 */
function getIndexToWorld(geometry) {
  const toArray = (p) => [p.getX(), p.getY(), p.getZ()];
  const origin = toArray(geometry.pointToWorld(new Point3D(0, 0, 0)));
  const axes = [
    new Point3D(1, 0, 0),
    new Point3D(0, 1, 0),
    new Point3D(0, 0, 1)
  ].map((unit) => {
    const p = toArray(geometry.pointToWorld(unit));
    return [p[0] - origin[0], p[1] - origin[1], p[2] - origin[2]];
  });
  const origins = geometry.getOrigins().map(toArray);
  const n = origins.length;
  const diff = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  let firstStep = axes[2];
  let lastStep = axes[2];
  if (n > 1) {
    firstStep = diff(origins[1], origins[0]);
    lastStep = diff(origins[n - 1], origins[n - 2]);
    // mean slice step
    axes[2] = diff(origins[n - 1], origins[0]).map((v) => v / (n - 1));
  }
  const getIntegerSliceOrigin = (k) => {
    if (k < 0) {
      return origins[0].map((v, d) => v + k * firstStep[d]);
    } else if (k >= n) {
      return origins[n - 1].map((v, d) => v + (k - n + 1) * lastStep[d]);
    }
    return origins[k];
  };
  const getSliceOrigin = (z) => {
    const k = Math.floor(z);
    const f = z - k;
    const o0 = getIntegerSliceOrigin(k);
    if (f === 0) {
      return o0;
    }
    const o1 = getIntegerSliceOrigin(k + 1);
    return o0.map((v, d) => v + f * (o1[d] - v));
  };
  return {axes, getSliceOrigin};
}

/**
 * Get the surface mesh of a connected component with marching cubes.
 *
 * The component is padded with one background voxel so that its
 *   surface is closed, even at the border of the volume. The binary
 *   voxel values are used with a 0.5 iso level: the points are the
 *   middles of the edges between inside and outside voxels.
 *
 * @param {Int32Array} labels The component labels.
 * @param {number[]} dims The label array dimensions.
 * @param {number} label The component label.
 * @param {{min: number[], max: number[]}} box The component bounding box.
 * @param {number[]} offset The index of the first label voxel in the
 *   geometry.
 * @param {IndexToWorld} toWorld The index to world transform.
 * @param {boolean} flip True to flip the triangle orientation (index to
 *   world transform with a negative determinant).
 * @returns {SurfaceMesh} The mesh.
 */
function getComponentMesh(labels, dims, label, box, offset, toWorld, flip) {
  const [nx, ny, nz] = dims;
  const isInside = (x, y, z) =>
    x >= 0 && x < nx && y >= 0 && y < ny && z >= 0 && z < nz &&
    labels[(z * ny + y) * nx + x] === label;

  // point index by edge key, edge key from the padded box
  const px = box.max[0] - box.min[0] + 3;
  const py = box.max[1] - box.min[1] + 3;
  /** @type {Map<number, number>} */
  const pointIndices = new Map();
  const points = [];
  const triangles = [];

  const getPointIndex = (x, y, z, edge) => {
    const [c0, c1] = CubeEdges[edge];
    const o0 = getCornerOffset(c0);
    const axis = Math.log2(c0 ^ c1);
    const ex = x + o0[0];
    const ey = y + o0[1];
    const ez = z + o0[2];
    const key = (((ez - box.min[2] + 1) * py + (ey - box.min[1] + 1)) * px +
      (ex - box.min[0] + 1)) * 3 + axis;
    let index = pointIndices.get(key);
    if (typeof index === 'undefined') {
      index = points.length / 3;
      pointIndices.set(key, index);
      const p = [ex + offset[0], ey + offset[1], ez + offset[2]];
      p[axis] += 0.5;
      const sliceOrigin = toWorld.getSliceOrigin(p[2]);
      for (let d = 0; d < 3; ++d) {
        points.push(sliceOrigin[d] +
          p[0] * toWorld.axes[0][d] +
          p[1] * toWorld.axes[1][d]);
      }
    }
    return index;
  };

  // cubes from the voxel before the box to the last box voxel
  for (let z = box.min[2] - 1; z <= box.max[2]; ++z) {
    for (let y = box.min[1] - 1; y <= box.max[1]; ++y) {
      for (let x = box.min[0] - 1; x <= box.max[0]; ++x) {
        let caseIndex = 0;
        for (let c = 0; c < 8; ++c) {
          if (isInside(x + (c & 1), y + ((c >> 1) & 1), z + ((c >> 2) & 1))) {
            caseIndex |= 1 << c;
          }
        }
        if (caseIndex === 0 || caseIndex === 255) {
          continue;
        }
        const edges = CaseTriangles[caseIndex];
        for (let t = 0; t < edges.length; t += 3) {
          const i0 = getPointIndex(x, y, z, edges[t]);
          const i1 = getPointIndex(x, y, z, edges[t + 1]);
          const i2 = getPointIndex(x, y, z, edges[t + 2]);
          // 1-based indices
          if (flip) {
            triangles.push(i0 + 1, i2 + 1, i1 + 1);
          } else {
            triangles.push(i0 + 1, i1 + 1, i2 + 1);
          }
        }
      }
    }
  }

  const triangleArray = new Uint32Array(triangles);
  return {
    points: new Float32Array(points),
    triangles: triangleArray,
    manifold: isManifoldMesh(triangleArray),
    sliceRange: [box.min[2] + offset[2], box.max[2] + offset[2]]
  };
}

/**
 * Get the surface meshes of a segment: one closed mesh per
 *   26-connected component of the segment voxels, in patient coordinates.
 *
 * The marching cubes cases separate the voxels that only touch at an
 *   edge or a corner: the mesh of such a component has several closed
 *   shells (one for each part connected by faces).
 *
 * @param {Record<number, Uint8Array>} sliceBuffers The segment slice
 *   buffers (non zero for the segment voxels), indexed by slice index.
 * @param {Geometry} geometry The geometry of the buffers.
 * @returns {SurfaceMesh[]} The meshes, empty if the segment has no voxel.
 */
export function getSegmentSurfaceMeshes(sliceBuffers, geometry) {
  const size = geometry.getSize();
  const voxels = getSegmentVoxels(sliceBuffers, size.get(0), size.get(1));
  if (typeof voxels === 'undefined') {
    return [];
  }
  const {labels, boxes} = labelComponents(voxels.mask, voxels.dims);

  const toWorld = getIndexToWorld(geometry);
  const [a0, a1, a2] = toWorld.axes;
  const determinant =
    a0[0] * (a1[1] * a2[2] - a1[2] * a2[1]) -
    a0[1] * (a1[0] * a2[2] - a1[2] * a2[0]) +
    a0[2] * (a1[0] * a2[1] - a1[1] * a2[0]);
  const flip = determinant < 0;

  return boxes.map((box, index) => getComponentMesh(
    labels, voxels.dims, index + 1, box, voxels.min, toWorld, flip));
}
