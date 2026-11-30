var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// scene-kit/scenes/coastal-race/geometry.cjs
var require_geometry = __commonJS({
  "scene-kit/scenes/coastal-race/geometry.cjs"(exports, module) {
    var axes = [[1, 2], [2, 0], [0, 1]];
    function mesh(transformFace) {
      const positions = [], normals = [], uvs = [], indices = [], names = [];
      const motionRanges = [];
      function withMotion(motion, build) {
        const first = names.length;
        build();
        if (names.length > first) motionRanges.push({ first, end: names.length, motion });
      }
      function quad(points, normal, material, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        if (transformFace) {
          const face = transformFace(points, normal);
          if (!face) return;
          ({ points, normal } = face);
        }
        const vertex = positions.length / 3;
        for (let i = 0; i < 4; i++) {
          positions.push(...points[i]);
          normals.push(...normal);
          uvs.push(...uv[i]);
        }
        indices.push(vertex, vertex + 1, vertex + 2, vertex, vertex + 2, vertex + 3);
        names.push(material, material);
      }
      function rect(d, sign, slice, u0, v0, u1, v1, material, transform = (point) => point, mapNormal = (n) => n) {
        const [u, v] = axes[d];
        const point = (a, b) => {
          const value = [0, 0, 0];
          value[d] = slice;
          value[u] = a;
          value[v] = b;
          return transform(value);
        };
        const normal = [0, 0, 0];
        normal[d] = sign;
        const points = [point(u0, v0), point(u1, v0), point(u1, v1), point(u0, v1)];
        quad(sign > 0 ? points : [points[0], points[3], points[2], points[1]], mapNormal(normal), material);
      }
      function box(low, high, material, transform, mapNormal) {
        for (let d = 0; d < 3; d++) {
          const [u, v] = axes[d];
          rect(d, -1, low[d], low[u], low[v], high[u], high[v], material, transform, mapNormal);
          rect(d, 1, high[d], low[u], low[v], high[u], high[v], material, transform, mapNormal);
        }
      }
      function make(K, id, materials) {
        const slots = [...new Set(names)];
        const materialIndices = new Map(slots.map((name, index) => [name, index]));
        return K.sceneMeshes.create({
          id,
          objectId: id,
          positions,
          normals,
          uvs,
          indices,
          faceMaterials: names.map((name) => materialIndices.get(name)),
          materials: slots.map((name) => ({ id: name, ...materials[name] }))
        });
      }
      function makeParts(K, id, materials) {
        const parts = [];
        const trianglesPerPart = 96e3;
        for (let first = 0; first < names.length; first += trianglesPerPart) {
          const end = Math.min(names.length, first + trianglesPerPart);
          const partNames = names.slice(first, end);
          const slots = [...new Set(partNames)];
          const materialIndices = new Map(slots.map((name, index) => [name, index]));
          const from = first * 2, to = end * 2;
          const partId = id + "-" + parts.length;
          const asset = K.sceneMeshes.create({
            id: partId,
            objectId: id,
            partId,
            positions: positions.slice(from * 3, to * 3),
            normals: normals.slice(from * 3, to * 3),
            uvs: uvs.slice(from * 2, to * 2),
            indices: indices.slice(first * 3, end * 3).map((index) => index - from),
            faceMaterials: partNames.map((name) => materialIndices.get(name)),
            materials: slots.map((name) => ({ id: name, ...materials[name] }))
          });
          parts.push({ asset, first, end, id: partId });
        }
        return parts;
      }
      return { quad, rect, box, make, makeParts, withMotion, motionRanges };
    }
    function grid(dimensions) {
      const [nx, ny, nz] = dimensions;
      const cells = new Array(nx * ny * nz);
      const index = (x, y, z) => (y * nz + z) * nx + x;
      return {
        dimensions,
        get(p) {
          return p.some((value, i) => value < 0 || value >= dimensions[i]) ? void 0 : cells[index(...p)];
        },
        fill(low, high, material) {
          for (let y = low[1]; y < high[1]; y++) for (let z = low[2]; z < high[2]; z++) for (let x = low[0]; x < high[0]; x++) {
            cells[index(x, y, z)] = material;
          }
        }
      };
    }
    function skin(output, voxels, cell, origin, yaw = 0) {
      const { dimensions: size, get } = voxels;
      const c = Math.cos(yaw), s = Math.sin(yaw);
      const turn = ([x, y, z]) => [x * c + z * s, y, -x * s + z * c];
      const toWorld = (p) => turn(p.map((n) => n * cell)).map((value, i) => value + origin[i]);
      for (let d = 0; d < 3; d++) for (const sign of [-1, 1]) {
        const [u, v] = axes[d], width = size[u], height = size[v];
        const mask = new Array(width * height);
        for (let slice = 0; slice < size[d]; slice++) {
          const at = [0, 0, 0], neighbour = [0, 0, 0];
          at[d] = slice;
          neighbour[d] = slice + sign;
          for (let row = 0; row < height; row++) for (let col = 0; col < width; col++) {
            at[u] = neighbour[u] = col;
            at[v] = neighbour[v] = row;
            mask[row * width + col] = get(neighbour) ? void 0 : get(at);
          }
          for (let row = 0; row < height; row++) for (let col = 0; col < width; col++) {
            const material = mask[row * width + col];
            if (!material) continue;
            let right = col + 1, bottom = row + 1;
            while (right < width && mask[row * width + right] === material) right++;
            rows: while (bottom < height) {
              for (let i = col; i < right; i++) if (mask[bottom * width + i] !== material) break rows;
              bottom++;
            }
            for (let j = row; j < bottom; j++) for (let i = col; i < right; i++) mask[j * width + i] = void 0;
            output.rect(d, sign, slice + (sign === 1 ? 1 : 0), col, row, right, bottom, material, toWorld, turn);
          }
        }
      }
    }
    module.exports = { mesh, grid, skin };
  }
});

// scene-kit/scenes/coastal-race/coast.cjs
var require_coast = __commonJS({
  "scene-kit/scenes/coastal-race/coast.cjs"(exports, module) {
    var { mesh, grid, skin } = require_geometry();
    var capped = (x, max) => Math.min(x, max);
    function easedCap(x, max) {
      const radius = 0.27;
      const t = (x - max + radius) / (2 * radius);
      if (t <= 0) return x;
      if (t >= 1) return max;
      return max - radius + radius * t * (2 - t);
    }
    function coastBend(s, cap) {
      return s < -16 ? -8 * (1 - Math.cos(cap((-s - 16) / 29, 1.62))) - 31 * (1 - Math.cos(Math.max(0, cap((-s - 52) / 47, 1.55)))) : s < 21 ? 0 : 6 * (1 - Math.cos(cap((s - 21) / 24, 2.6))) - 24 * (1 - Math.cos(Math.max(0, cap((s - 77) / 42, 1.56))));
    }
    var bend2 = (s) => coastBend(s, capped);
    function endTurn(s) {
      const t = Math.min(1, Math.max(0, (Math.abs(s) - (s < 0 ? 228 : 469)) / 89));
      return (s < 0 ? -21 : -35) * t * t * (3 - 2 * t);
    }
    var previewCourse = { roadStart: -154, roadEnd: 183, gates: [33], bend: bend2 };
    var circuitStart = -151;
    var circuitLength = 4160;
    var circuitRadius = 148;
    var shortcutShoulderWidth = 2.18;
    var circuitStraight = (circuitLength - 2 * Math.PI * circuitRadius) / 2;
    var smooth = (t) => {
      const u = Math.min(1, Math.max(0, t));
      return u * u * (3 - 2 * u);
    };
    var wrap2 = (s) => ((s - circuitStart) % circuitLength + circuitLength) % circuitLength;
    var shortcuts = [
      { entry: 785, exit: 978, excursion: 35, width: 5.24, peak: 0.5, name: "quay", surface: "quay-road" },
      { entry: 1890, exit: 2118, excursion: -39, width: 5.18, peak: 0.37, name: "quarry", surface: "quarry-road" },
      { entry: 2600, exit: 2823, excursion: 43, width: 5.31, peak: 0.64, name: "cove", surface: "cove-road" },
      { entry: 3385, exit: 3655, excursion: -38, width: 5.42, peak: 0.53, name: "orchard", surface: "orchard-road" }
    ];
    var routeWindow = (s) => shortcuts.find((cut) => s >= cut.entry && s <= cut.exit);
    function cutOffset(s, cut) {
      if (!cut) return 0;
      const progress = (s - cut.entry) / (cut.exit - cut.entry);
      const t = progress < cut.peak ? progress / cut.peak : (1 - progress) / (1 - cut.peak);
      return smooth(t) * cut.excursion;
    }
    function loopFrame2(s) {
      const d = (wrap2(s) + 125) % circuitLength;
      if (d < circuitStraight) return { x: 0, z: -d, yaw: 0 };
      const north = d - circuitStraight, turn = Math.PI * circuitRadius;
      if (north < turn) {
        const a2 = north / circuitRadius;
        return { x: circuitRadius * (Math.cos(a2) - 1), z: -circuitStraight - circuitRadius * Math.sin(a2), yaw: a2 };
      }
      const west = north - turn;
      if (west < circuitStraight) return { x: -2 * circuitRadius, z: west - circuitStraight, yaw: Math.PI };
      const a = (west - circuitStraight) / circuitRadius;
      return { x: -circuitRadius * (1 + Math.cos(a)), z: circuitRadius * Math.sin(a), yaw: Math.PI + a };
    }
    function loopPoint2([x, y, z]) {
      const frame2 = loopFrame2(-z);
      return [frame2.x + x * Math.cos(frame2.yaw), y, frame2.z - x * Math.sin(frame2.yaw)];
    }
    function loopDistance(x, z) {
      let d;
      if (z < -circuitStraight) {
        const angle = Math.atan2(-z - circuitStraight, x + circuitRadius);
        d = circuitStraight + angle * circuitRadius;
      } else if (z > 0) {
        const angle = Math.atan2(z, -x - circuitRadius);
        d = 2 * circuitStraight + (Math.PI + angle) * circuitRadius;
      } else if (x >= -circuitRadius) {
        d = -z;
      } else {
        d = 2 * circuitStraight + Math.PI * circuitRadius + z;
      }
      return (d - 125 + circuitLength) % circuitLength;
    }
    function passingWidth(s) {
      const at = wrap2(s);
      return Math.max(...[[242, 480], [1025, 1215], [1725, 1965], [2325, 2490]].map(([a, b]) => smooth((at - a) / 44) * smooth((b - at) / 48)));
    }
    function highwayWidth(s) {
      const at = wrap2(s);
      return smooth((at - 3040) / 68) * smooth((3340 - at) / 68);
    }
    function laneLayout(s) {
      const highway = highwayWidth(s), passing = smooth((passingWidth(s) - 0.18) / 0.82);
      if (highway > 0) {
        const step = 5.08 / 3;
        const inner = smooth((highway - 0.27) / 0.73), outer = smooth((highway - 0.53) / 0.47);
        const first = 5.08 - (5.08 - step) * inner, second = 5.08 - (5.08 - 2 * step) * outer;
        const outside = 2.54 + (step * 2.5 - 2.54) * smooth((highway - 0.4) / 0.6);
        return {
          center: 0,
          forward: outside,
          reverse: -outside,
          lines: [-second, -first, first, second],
          highway
        };
      }
      const shift = 1.68 * passing;
      const side = wrap2(s) > 1650 ? -1 : 1;
      return {
        center: -side * shift,
        forward: 2.54 + shift * 0.5,
        reverse: -2.54 - shift * 0.5,
        lines: [side * (5.08 - (5.08 - 1.68) * smooth((passing - 0.24) / 0.76))],
        highway
      };
    }
    function circuitBend(s) {
      const p = wrap2(s), local = circuitStart + p;
      const base2 = coastBend(local, easedCap) + endTurn(local);
      const original = (base2 - (coastBend(circuitStart, easedCap) + endTurn(circuitStart))) * smooth(p / 58) * smooth((700 - p) / 135);
      const winding = smooth((p - 620) / 115) * smooth((circuitLength - p) / 115) * (10 * Math.sin(p * 0.015) + 5.2 * Math.sin(p * 0.029 + 0.7));
      const plazaTurn = smooth((local - 2875) / 60) * smooth((3076 - local) / 66) * 19 * Math.sin((local - 2875) * 0.028);
      return original + winding + plazaTurn - cutOffset(local, routeWindow(local));
    }
    var sprintCourse = {
      roadStart: circuitStart,
      roadEnd: circuitStart + circuitLength,
      start: circuitStart,
      finish: circuitStart + circuitLength,
      gates: [circuitStart],
      vehicleScale: [0.84, 0.92, 0.92],
      bend: circuitBend,
      passingWidth,
      loopFrame: loopFrame2,
      loopPoint: loopPoint2,
      loopDistance,
      wrap: wrap2,
      shortcuts,
      shortcutShoulderWidth,
      length: circuitLength,
      sectionLength: 80
    };
    var sprintHeading = (s) => Math.atan2(sprintCourse.bend(s + 1) - sprintCourse.bend(s - 1), 2);
    function solidCenterLine(s) {
      const layout = laneLayout(s);
      return layout.highway > 0.03 || Math.abs(layout.center) > 0.1 || Math.abs(sprintHeading(s + 12) - sprintHeading(s - 12)) > 0.19;
    }
    sprintCourse.crossSection = (s) => (0.99 + 0.3 * passingWidth(s) + 1.1 * highwayWidth(s)) / Math.cos(sprintHeading(s));
    sprintCourse.laneLayout = laneLayout;
    sprintCourse.solidCenterLine = solidCenterLine;
    function remapOffset(offset, scale) {
      const width = Math.abs(offset), taper = 1 - smooth((width - 29) / 36);
      const shoulder = 1.67 * Math.min(1, Math.max(0, (width - 5.08) / 0.52));
      return offset + Math.sign(offset) * (Math.min(5.6, width) * (scale - 1) + shoulder) * taper;
    }
    function shortcutAt(s) {
      const local = circuitStart + wrap2(s), cut = routeWindow(local);
      if (!cut) return null;
      const offset = cutOffset(local, cut), center = circuitBend(s), scale = sprintCourse.crossSection(s);
      return {
        ...cut,
        offset,
        center: center + remapOffset(offset, scale),
        left: center + remapOffset(offset - cut.width, scale),
        right: center + remapOffset(offset + cut.width, scale)
      };
    }
    function roadBands(s) {
      const center = circuitBend(s), width = remapOffset(5.6, sprintCourse.crossSection(s)), cut = shortcutAt(s);
      const main = { left: center - width, right: center + width, center, cutLeft: false, cutRight: false }, bands = [main];
      if (cut) {
        const branch = { ...cut, cutLeft: true, cutRight: true };
        if (cut.left > main.right) bands.push(branch);
        else if (cut.right < main.left) bands.unshift(branch);
        else {
          if (cut.left < main.left) {
            main.left = cut.left;
            main.cutLeft = true;
          }
          if (cut.right > main.right) {
            main.right = cut.right;
            main.cutRight = true;
          }
        }
      }
      return bands;
    }
    sprintCourse.shortcutAt = shortcutAt;
    sprintCourse.roadBands = roadBands;
    sprintCourse.edgeAt = (s, side, onCut) => {
      const cut = onCut && shortcutAt(s);
      if (cut) return side < 0 ? cut.left : cut.right;
      return circuitBend(s) + side * remapOffset(5.6, sprintCourse.crossSection(s));
    };
    function sprintWorld() {
      const sections = /* @__PURE__ */ new Map();
      function section2(z) {
        let value = sections.get(z);
        if (!value) {
          value = [sprintCourse.bend(-z), sprintCourse.crossSection(-z) - 1];
          sections.set(z, value);
        }
        return value;
      }
      function warpX(x, z) {
        const [center, stretch] = section2(z);
        return center + remapOffset(x - center, stretch + 1);
      }
      function face(points, normal) {
        const [nx, ny, nz] = normal;
        const transformed = points.map(([x2, y, z2]) => loopPoint2([warpX(x2, z2), y, z2]));
        const x = (points[0][0] + points[2][0]) * 0.5, z = (points[0][2] + points[2][2]) * 0.5;
        if (ny !== 0 && nx === 0 && nz === 0) return { points: transformed, normal };
        const deltaX = (warpX(x + 0.05, z) - warpX(x - 0.05, z)) * 10;
        const deltaZ = (warpX(x, z + 0.05) - warpX(x, z - 0.05)) * 10;
        const a = nx / deltaX, c = nz - deltaZ * a, length3 = Math.hypot(a, ny, c);
        const { yaw } = loopFrame2(-z);
        const cos = Math.cos(yaw), sin = Math.sin(yaw);
        return { points: transformed, normal: [(a * cos + c * sin) / length3, ny / length3, (c * cos - a * sin) / length3] };
      }
      const point = ([x, y, z]) => loopPoint2([warpX(x, z), y, z]);
      function roadsideFace(points, normal) {
        const height = Math.max(...points.map((point2) => point2[1]));
        if (height <= -0.045) return face(points, normal);
        if (crossesShortcut(points, 0.38)) return null;
        if (height < -7e-3) return face(points, normal);
        const offset = points.reduce((sum, [x, , z]) => sum + x - sprintCourse.bend(-z), 0);
        const side = offset < 0 ? -1 : 1;
        const clear = points.map(([x, y, z]) => {
          const center = sprintCourse.bend(-z);
          return [center + side * Math.max(6.16, (x - center) * side), y, z];
        });
        if (crossesShortcut(clear, 0.4)) return null;
        return face(clear, normal);
      }
      return { point, face, roadsideFace };
    }
    function crossesShortcut(points, clearance) {
      const start2 = Math.min(...points.map((point) => -point[2]));
      const end = Math.max(...points.map((point) => -point[2]));
      if (!shortcuts.some((cut) => start2 <= cut.exit && end >= cut.entry)) return false;
      const steps = Math.max(1, Math.ceil((end - start2) / 0.65));
      for (let step = 0; step <= steps; step++) {
        const s = start2 + (end - start2) * step / steps;
        const cut = routeWindow(s), offset = cutOffset(s, cut);
        if (!cut || Math.abs(offset) + cut.width <= 5.58) continue;
        const center = circuitBend(s) + offset;
        const slice = [];
        for (let i = 0; i < 4; i++) {
          const a = points[i], b = points[(i + 1) % 4], span = a[2] - b[2];
          if (Math.abs(span) < 1e-8) {
            if (Math.abs(s + a[2]) < 1e-7) slice.push(a[0], b[0]);
            continue;
          }
          const t = (s + a[2]) / span;
          if (t >= -1e-7 && t <= 1 + 1e-7) slice.push(a[0] + (b[0] - a[0]) * t);
        }
        if (slice.length && Math.min(...slice) < center + cut.width + clearance && Math.max(...slice) > center - cut.width - clearance) return true;
      }
      return false;
    }
    var up = [0, 1, 0];
    var cliffX = -18.55;
    var villageCenters = [-135, -69, 125, 255, 375, 447, 1204, 1650];
    var villageSites = villageCenters.flatMap((center, group) => [
      [-8, 9, 2.94],
      [-2, 10.35, 3.46],
      [3, 8.9, 3.02],
      [8, 10, 2.71],
      [-5.1, 14.1, 3.18],
      [0.6, 13.9, 3.78],
      [7, 15.8, 3.22]
    ].map(([delta, setback, width], index) => ({
      s: center + delta,
      setback,
      width,
      group,
      index
    })));
    villageSites.push(
      ...[[565, 12.5, 3.6], [571, 15.2, 3.3], [577, 17.8, 3.1], [587, 20.4, 3.3]].map(([s, setback, width], index) => ({ s, setback, width, group: 8, index, style: "terrace" })),
      ...[[1169, 10.7, 3.2], [1175, 10.9, 3.7], [1181, 12.1, 3.1], [1280, 11.4, 3.1], [1285, 14.8, 3.6]].map(([s, setback, width], index) => ({ s, setback, width, group: 9, index, style: "harbor" })),
      ...[[1530, 13.8, 3.2], [1546, 18.3, 3.8], [1553, 20.9, 3.3], [1560, 23.2, 3.2]].map(([s, setback, width], index) => ({ s, setback, width, group: 10, index, style: "farm" })),
      ...[[1864, 14, 3.1], [1872, 17, 3.6], [1881, 19.1, 3.2]].map(([s, setback, width], index) => ({ s, setback, width, group: 11, index, style: "terrace" })),
      ...[[2290, 11.7, 3.6], [2300, 14.5, 3.9], [2307, 19.5, 3.2], [2320, 24, 3.8], [2490, 15.2, 3]].map(([s, setback, width], index) => ({ s, setback, width, group: 12, index, style: "terrace" })),
      ...[
        [2885, 10.6, 3.7],
        [2892, 11.8, 3.1],
        [2900, 15.4, 3.6],
        [2909, 17.1, 3.6],
        [2921, 16.2, 4.1],
        [2944, 18.9, 3.4],
        [2986, 20.4, 3.6],
        [3196, 12, 3.5],
        [3204, 15.2, 3.4]
      ].map(([s, setback, width], index) => ({ s, setback, width, group: 13, index, style: "farm" })),
      ...[
        [3346, 12, 3.7],
        [3360, 15.2, 3.4],
        [3374, 18.1, 3.9],
        [3679, 14.1, 3.6],
        [3690, 16, 3.9],
        [3699, 18.7, 3.5],
        [3775, 15.2, 3.8],
        [3785, 20.3, 3.6],
        [3810, 23.1, 3.7]
      ].map(([s, setback, width], index) => ({ s, setback, width, group: 14, index, style: "farm" }))
    );
    var lighthouseVillage = [
      [-13.15, 52, 3.37],
      [-12.38, 56.65, 3.2],
      [-11.36, 61, 3.4],
      [-15.38, 63, 3.5],
      [-11.36, 65.7, 3.17],
      [-8.45, 68.25, 3.44],
      [-12.9, 70.4, 3.3],
      [-10.9, 75.3, 3.5]
    ];
    function inVillage(s, setback) {
      return villageSites.some((site) => Math.abs(site.s - s) < 3.2 && Math.abs(site.setback - setback) < 2.85);
    }
    function roadSurface(bend3) {
      const sweep = (s, offset, y) => [bend3(s) + offset, y, -s];
      const ribbon = (surface, start2, end, left, right, y, material) => surface.quad(
        [sweep(start2, left, y), sweep(start2, right, y), sweep(end, right, y), sweep(end, left, y)],
        up,
        material
      );
      return { sweep, ribbon };
    }
    function shortcutOpening(s, side = 1) {
      const local = circuitStart + wrap2(s), cut = routeWindow(local);
      const offset = cutOffset(local, cut) * side;
      return cut && offset + cut.width > 5.6 && offset - cut.width <= 5.6;
    }
    function nearShortcut(s, offset, margin = 0) {
      const cut = routeWindow(s);
      const branch = cutOffset(s, cut);
      return cut && Math.abs(branch) + cut.width > 5.58 && Math.abs(offset - branch) < cut.width + margin;
    }
    function railPieces(start2, end, visible) {
      const pieces = [];
      let from = start2, active = visible(start2);
      for (let step = 1; step <= 4; step++) {
        const right = start2 + (end - start2) * step / 4, next = visible(right);
        if (next === active) continue;
        let lo = right - (end - start2) / 4, hi = right;
        for (let i = 0; i < 11; i++) {
          const mid = (lo + hi) * 0.5;
          if (visible(mid) === active) lo = mid;
          else hi = mid;
        }
        const at = (lo + hi) * 0.5;
        if (active && at - from > 0.035) pieces.push([from, at]);
        from = at;
        active = next;
      }
      if (active && end - from > 0.035) pieces.push([from, end]);
      return pieces;
    }
    function quarryTunnel(m, bend3, cut) {
      const entry = 1945, exit = 2013, wall = cut.width + 0.33;
      const profile = [
        [-wall, 4.02],
        [-wall + 0.42, 4.58],
        [-wall + 1.1, 5.03],
        [0, 5.25],
        [wall - 1.1, 5.03],
        [wall - 0.42, 4.58],
        [wall, 4.02]
      ];
      const point = (s, x, y) => [bend3(s) + cutOffset(s, cut) + x, y, -s];
      const span = (s, end, a, b, normal, material) => m.quad(
        [point(s, ...a), point(s, ...b), point(end, ...b), point(end, ...a)],
        normal,
        material
      );
      const skins = ["granite", "granite-light", "rock-deep", "granite", "rock-dark"];
      for (let s = entry; s < exit; s++) {
        for (const side of [-1, 1]) {
          const edge = side * wall, outer = side * (wall + 0.64);
          const innerBottom = [edge, -0.44], innerTop = [edge, 4.02];
          const material = skins[(s - entry + Number(side > 0) * 2) % skins.length];
          const a = side < 0 ? innerBottom : innerTop, b = side < 0 ? innerTop : innerBottom;
          span(s, s + 1, a, b, [side < 0 ? 1 : -1, 0, 0], material);
          span(s, s + 1, [outer, -0.42], [outer, 4.62], [side, 0, 0], "rock-dark");
          const trim = edge - side * 0.014;
          span(s, s + 1, [trim, 0.02], [trim, 0.26], [-side, 0, 0], "basalt");
          span(s, s + 1, [trim, 1.15], [trim, 1.24], [-side, 0, 0], "village-cream");
          span(s, s + 1, [outer, 4.62], [edge, 4.62], [0, 1, 0], "rock-dark");
        }
        for (let i = 0; i < profile.length - 1; i++) {
          const a = profile[i], b = profile[i + 1];
          const normal = [b[1] - a[1], a[0] - b[0], 0];
          const scale = Math.hypot(...normal);
          span(s, s + 1, b, a, normal.map((n) => n / scale), i % 2 ? "granite" : "rock-deep");
          span(s, s + 1, [b[0], b[1] + 0.6], [a[0], a[1] + 0.6], [0, 1, 0], "rock-dark");
        }
      }
      for (let s = entry; s <= exit; s += 4) {
        const portal = s === entry || s === exit, depth = portal ? 0.44 : 0.12;
        const place = ([x, y, z]) => point(s - z, x, y);
        const box = (lo, hi, material) => m.box(lo, hi, material, place);
        for (const side of [-1, 1]) {
          const edge = side * wall, outer = side * (wall + (portal ? 0.82 : 0.35));
          box([Math.min(edge, outer), -0.25, -depth], [Math.max(edge, outer), 4.32, depth], "rock-vein");
          if (!portal && s % 8 === entry % 8) {
            const inner = side * (wall - 0.17);
            box([Math.min(edge, inner), 3.69, -0.27], [Math.max(edge, inner), 3.91, 0.27], "rail-joint");
            box([Math.min(edge, inner), 3.64, -0.2], [Math.max(edge, inner), 3.69, 0.2], "beacon-honey");
          }
        }
        for (let i = 0; i < profile.length - 1; i++) {
          const a = profile[i], b = profile[i + 1];
          const top = portal ? 0.53 : 0.16;
          m.quad([
            point(s - depth, ...a),
            point(s - depth, ...b),
            point(s - depth, b[0], b[1] + top),
            point(s - depth, a[0], a[1] + top)
          ], [0, 0, 1], "rock-vein");
          m.quad([
            point(s + depth, ...b),
            point(s + depth, ...a),
            point(s + depth, a[0], a[1] + top),
            point(s + depth, b[0], b[1] + top)
          ], [0, 0, -1], "rock-vein");
        }
      }
    }
    function shortcutShoulder(s, edge, side) {
      const scale = sprintCourse.crossSection(s);
      const outer = remapOffset(edge, scale);
      let low = 0, high = 3.4;
      for (let i = 0; i < 10; i++) {
        const width = (low + high) * 0.5;
        if (Math.abs(outer - remapOffset(edge - side * width, scale)) < shortcutShoulderWidth) low = width;
        else high = width;
      }
      return edge - side * (low + high) * 0.5;
    }
    function shortcutRoad(m, bend3) {
      const { sweep } = roadSurface(bend3);
      for (const cut of shortcuts) {
        const turn = Math.sign(cut.excursion);
        const edges = (s) => {
          const offset = cutOffset(s, cut);
          return [offset - cut.width, offset + cut.width];
        };
        for (let s = cut.entry; s < cut.exit; s++) {
          const [lo, hi] = edges(s), [endLo, endHi] = edges(s + 1);
          if (Math.max(turn * lo, turn * hi, turn * endLo, turn * endHi) <= 5.6) continue;
          const quad = (a, b, c, d, y, paint) => m.quad(
            [sweep(s, a, y), sweep(s, b, y), sweep(s + 1, c, y), sweep(s + 1, d, y)],
            up,
            paint
          );
          const left = shortcutShoulder(s, lo, -1), right = shortcutShoulder(s, hi, 1);
          const endLeft = shortcutShoulder(s + 1, endLo, -1), endRight = shortcutShoulder(s + 1, endHi, 1);
          quad(left, right, endRight, endLeft, -9e-3, cut.surface);
          quad(lo, left, endLeft, endLo, -9e-3, "shoulder-road");
          quad(right, hi, endHi, endRight, -9e-3, "shoulder-road");
          if (Math.min(Math.abs(right), Math.abs(endRight)) > 5.62)
            quad(right - 0.047, right + 0.047, endRight + 0.047, endRight - 0.047, 6e-3, "road-line");
          if (Math.min(Math.abs(left), Math.abs(endLeft)) > 5.62)
            quad(left - 0.047, left + 0.047, endLeft + 0.047, endLeft - 0.047, 6e-3, "road-line");
          if (turn > 0 && Math.min(turn * lo, turn * hi, turn * endLo, turn * endHi) > 6.05)
            for (const [a, b, side] of [[lo, endLo, -1], [hi, endHi, 1]]) {
              const points = [
                sweep(s, a, -1.24),
                sweep(s + 1, b, -1.24),
                sweep(s + 1, b, -0.01),
                sweep(s, a, -0.01)
              ];
              m.quad(side > 0 ? points.reverse() : points, [side, 0, 0], "rock-vein");
            }
          if (turn < 0) for (const [a, b, side] of [[lo, endLo, -1], [hi, endHi, 1]]) {
            const backOf = (edge) => side > 0 ? Math.min(edge + 3.8, -5.86) : edge - 3.8;
            const height = (edge) => smooth((-edge - 6.35) / 4) * smooth((Math.abs(backOf(edge) - edge) - 0.48) / 1.9) * (cut.name === "quarry" ? 2.04 : 0.7);
            const h = height(a), endH = height(b);
            if (h < 0.03 || endH < 0.03) continue;
            const outer = a + side * 0.29, outerEnd = b + side * 0.29;
            const back = backOf(a), backEnd = backOf(b);
            if (side * (back - outer) <= 0.12 || side * (backEnd - outerEnd) <= 0.12) continue;
            const slab = (bottom, top, nextBottom, nextTop, color) => {
              const face = [
                sweep(s, outer, bottom),
                sweep(s + 1, outerEnd, nextBottom),
                sweep(s + 1, outerEnd, nextTop),
                sweep(s, outer, top)
              ];
              m.quad(side < 0 ? face : face.reverse(), [-side, 0, 0], color);
            };
            const granite = cut.name === "quarry";
            slab(-0.48, h * 0.3, -0.48, endH * 0.3, granite ? "basalt" : "rock-dark");
            slab(h * 0.3, h * 0.82, endH * 0.3, endH * 0.82, granite ? "granite" : "sandstone");
            slab(h * 0.82, h, endH * 0.82, endH, granite ? "granite-light" : "rock-vein");
            const cap = [sweep(s, outer, h), sweep(s, back, h), sweep(s + 1, backEnd, endH), sweep(s + 1, outerEnd, endH)];
            m.quad(side > 0 ? cap : cap.reverse(), up, granite ? "quarry-cap" : "orchard-cap");
          }
        }
        for (let s = cut.entry; s < cut.exit - 2.55; s += 2.55) {
          for (const side of [0, 1]) for (const [start2, end] of railPieces(s, s + 2.55, (at) => turn * edges(at)[side] > 5.6)) {
            const outward = side * 2 - 1, offset = outward * 0.115;
            const [x, , z] = sweep(start2, edges(start2)[side] + offset, 0);
            const run = end - start2, dx = bend3(end) + edges(end)[side] + offset - x;
            const post = x + outward * 0.033;
            m.box([post - 0.09, -0.17, z - 0.09], [post + 0.09, 0.39, z + 0.09], "steel");
            m.box(
              [-0.09, 0.39, -run],
              [0.09, 0.53, 0],
              cut.name === "cove" ? "rail" : "shortcut-edge",
              ([u, y, v]) => [x + u - dx * v / run, y, z + v]
            );
          }
        }
        const signs = [[cut.entry - 21, turn]];
        if (cut.name !== "quarry") signs.push([cut.exit - 37, -turn]);
        for (const [s, arrow] of signs) {
          const [x, , z] = sweep(s, turn * Math.max(8, turn * edges(s)[turn > 0 ? 1 : 0] + 1.65), 0);
          m.box([x - 0.07, -0.23, z - 0.07], [x + 0.07, 1.24, z + 0.07], "steel");
          m.box([x - 0.64, 1.07, z - 0.12], [x + 0.64, 1.69, z + 0.12], "shortcut-edge");
          for (let row = 0; row < 7; row++) {
            const shift = -arrow * Math.abs(row - 3) * 0.1;
            m.box([x + 0.29 - shift, 1.17 + row * 0.06, z + 0.12], [x + 0.44 - shift, 1.24 + row * 0.06, z + 0.145], "white");
            m.box([x - 0.18 - shift, 1.17 + row * 0.06, z + 0.12], [x - 0.03 - shift, 1.24 + row * 0.06, z + 0.145], "white");
          }
        }
        if (cut.name === "quarry") quarryTunnel(m, bend3, cut);
      }
    }
    function road(m, { roadStart, roadEnd, gates, finish, bend: bend3 } = previewCourse) {
      const { sweep, ribbon } = roadSurface(bend3);
      const playing = finish !== void 0;
      const pave = playing ? 5.08 : 5.6;
      for (let s = roadStart; s < roadEnd; s++) {
        ribbon(m, s, s + 1, -pave, pave, -5e-3, "warm-road");
        if (playing) for (const side of [-1, 1]) {
          const left = side < 0 ? -5.6 : 5.08, right = side < 0 ? -5.08 : 5.6;
          ribbon(m, s, s + 1, left, right, -5e-3, "shoulder-road");
        }
        if (s % 2 === 0) for (const side of [-1, 1]) {
          const a = side * 5.34, b = side * 5.94;
          ribbon(m, s, s + 2, Math.min(a, b), Math.max(a, b), -0.012, "coarse-sand");
        }
        const progress = playing ? wrap2(s) : 0;
        const crossedGate = playing && (progress < 1 || progress > circuitLength - 2);
        for (const side of [-1, 1]) {
          if (finish !== void 0 && shortcutOpening(s + 0.5, side)) continue;
          if (crossedGate) continue;
          const line = side * (playing ? 5.025 : 5.08), width = playing ? 0.07 / sprintCourse.crossSection(s) : 0.17;
          ribbon(m, s, s + 1, line - width, line + width, 6e-3, "road-line");
        }
        const dash = ((s + 12) % 8 + 8) % 8;
        if (!playing && dash < 3) {
          const end = s + (dash === 2 ? 0.75 : 1);
          ribbon(m, s, end, -0.21, 0.21, 8e-3, "road-line");
        }
        if (playing && !crossedGate) {
          const first = laneLayout(s), last = laneLayout(s + 1);
          const paint = (a, b, width, material) => {
            const near = width / sprintCourse.crossSection(s), far = width / sprintCourse.crossSection(s + 1);
            m.quad([
              sweep(s, a - near, 8e-3),
              sweep(s, a + near, 8e-3),
              sweep(s + 1, b + far, 8e-3),
              sweep(s + 1, b - far, 8e-3)
            ], up, material);
          };
          if (solidCenterLine(s)) {
            const near = 0.133 / sprintCourse.crossSection(s), far = 0.133 / sprintCourse.crossSection(s + 1);
            for (const side of [-1, 1]) paint(first.center + side * near, last.center + side * far, 0.055, "road-line");
          } else if (dash < 3) {
            paint(first.center, last.center, 0.065, "road-line");
          }
          if (dash < 3 && first.lines.length === last.lines.length) first.lines.forEach((line, i) => {
            const next = last.lines[i];
            if (Math.max(Math.abs(line), Math.abs(next)) < 4.74 && Math.min(Math.abs(line), Math.abs(next)) > 0.52)
              paint(line, next, 0.062, "road-line");
          });
        }
      }
      const railStep = finish === void 0 ? 2.55 : circuitLength / Math.round(circuitLength / 2.55);
      const railStart = finish === void 0 ? -12 - Math.floor((-roadStart - 12) / railStep) * railStep : roadStart;
      for (let index = 0; railStart + index * railStep < roadEnd; index++) for (const side of [-1, 1]) {
        const at = railStart + index * railStep;
        const parts = playing ? railPieces(at, at + railStep, (s) => !shortcutOpening(s, side)) : [[at, at + railStep + 0.01]];
        for (const [s, end] of parts) {
          const [x, , z] = sweep(s, side * 5.735, 0);
          const post = x + side * 0.114;
          m.box([post - 0.143, -0.2, z - 0.15], [post + 0.143, 0.55, z + 0.15], "steel");
          m.box([post - 0.148, 0.45, z - 0.157], [post + 0.148, 0.56, z + 0.157], "rail-joint");
          if (index % 3 === 0) {
            const marker = x + side * 0.028;
            m.box([marker - 0.04, 0.755, z - 0.039], [marker + 0.04, 0.801, z + 0.039], "rail-joint");
            m.box([marker - 0.034, 0.787, z - 0.037], [marker + 0.034, 0.814, z + 0.037], "reflector");
          }
          const mismatch = Math.abs(bend3((s + end) * 0.5) - (bend3(s) + bend3(end)) * 0.5);
          const parts2 = Math.max(1, Math.ceil(Math.sqrt(mismatch / 0.012)));
          for (let part = 0; part < parts2; part++) {
            const from = s + (end - s) * part / parts2, to = s + (end - s) * (part + 1) / parts2;
            const run = to - from, a = bend3(from) + side * 5.735, dx = bend3(to) - bend3(from);
            m.box([-0.118, 0.53, -run], [0.118, 0.76, 0], "rail", (p) => [a + p[0] - dx * p[2] / run, p[1], -from + p[2]]);
          }
        }
      }
      for (const s of gates) {
        const x = bend3(s);
        const lower = finish === void 0 ? 3.38 : 4.4;
        const gateHalf = finish === void 0 ? 4.85 : 6.32;
        const postOffset = finish === void 0 ? 5.03 : 6.35;
        const rise = lower - 3.38;
        const tile = gateHalf / 8;
        for (const side of [-1, 1]) {
          const post = x + side * postOffset;
          m.box([post - 0.37, 0, -s - 0.32], [post + 0.37, 4.3 + rise, -s + 0.32], "steel");
          for (let y = 0.46; y < 4 + rise; y += 0.52) m.box([post - 0.4, y, -s - 0.36], [post + 0.4, y + 0.052, -s + 0.36], "rail-joint");
          m.box([post - 0.033, 4.15 + rise, -s], [post + 0.033, 5.15 + rise, -s + 0.07], "steel");
          if (finish === void 0) m.box([post, 4.75, -s], [post + 0.47, 5.06, -s + 0.09], "red");
          else m.withMotion([post, side * 0.85, -s, 17], () => {
            for (let i = 0; i < 5; i++) {
              const from = post + i * 0.114, top = 5.08 - Math.max(0, i - 2) * 0.025;
              m.box([from, 4.74 + rise + i * 0.016, -s], [from + 0.114, top + rise, -s + 0.052], i === 4 ? "red-dark" : "red");
            }
          });
        }
        for (let i = 0; i < 16; i++) for (let row = 0; row < 2; row++) {
          const left = x - gateHalf + i * (finish === void 0 ? 0.606 : tile), y = lower + row * 0.54;
          m.box([left, y, -s - 0.22], [left + (finish === void 0 ? 0.608 : tile + 2e-3), y + 0.54, -s + 0.18], (i + row) % 2 ? "white" : "check");
        }
        if (finish !== void 0) for (let i = 0; i < 26; i++) for (let row = 0; row < 2; row++) {
          const size = 10.16 / 26, left = -5.08 + i * size;
          ribbon(m, s - size + row * size, s + row * size, left, left + size, 0.011, (i + row) % 2 ? "road-line" : "check");
        }
      }
      const chevrons = [5.2, 13.8, 24.7, 43.2, 55.6];
      if (finish !== void 0) for (const d of [650, 671, 692, 1048, 1070, 1092, 1814, 1836, 1858, 2210, 2232, 2254])
        chevrons.push(roadStart + d);
      for (const s of chevrons) {
        if (playing && s >= 2013 && s <= 2140) continue;
        const direction = (at) => sprintHeading(at) - loopFrame2(at).yaw;
        const change = direction(s + 22) - direction(s - 5);
        const arrow = Math.sign(Math.atan2(Math.sin(change), Math.cos(change))) || 1;
        const side = playing ? -arrow : -1;
        const x = bend3(s) + side * (playing ? 6.45 : 6.02), w = s < 6 ? 1.96 : 1.73, y = 0.69;
        const heading = (playing ? 0 : Math.PI / 2) - Math.atan(bend3(s + 0.5) - bend3(s - 0.5));
        const c = Math.cos(heading), sn = Math.sin(heading);
        const place = ([u, v, t]) => [x + u * c + t * sn, v, -s - u * sn + t * c];
        const turn = ([u, v, t]) => [u * c + t * sn, v, -u * sn + t * c];
        const sign = (lo, hi, material) => m.box(lo, hi, material, place, turn);
        sign([-0.049, -0.18, -0.07], [0.049, y + 0.19, 0.066], "steel");
        sign([-w / 2 - 0.027, y - 0.02, -0.048], [w / 2 + 0.027, y + 0.782, 0.057], "steel");
        sign([-w / 2, y, 0.055], [w / 2, y + 0.76, 0.07], "white");
        for (let arrow2 = 0; arrow2 < 2; arrow2++) for (let row = 0; row < 9; row++) {
          const tip = (playing ? arrow2 : 1) * (4 - Math.abs(4 - row)) * w * 0.046;
          const left = -w * 0.39 + arrow2 * w * 0.37 + tip;
          sign([left, y + 0.079 + row * 0.067, 0.07], [left + w * 0.13, y + 0.148 + row * 0.067, 0.079], "red");
        }
      }
      if (finish !== void 0) shortcutRoad(m, bend3);
    }
    var coastDistricts = [
      { start: -151, end: 170, rise: 3.2, shore: 7.5, front: "sandstone", seam: "rock-vein", tree: "pine" },
      { start: 170, end: 515, rise: 2.4, shore: 9.5, front: "rock-sun", seam: "rock-vein", tree: "pine" },
      { start: 515, end: 835, rise: 3.4, shore: 7.7, front: "rock-sun", seam: "rock-vein", tree: "pine" },
      { start: 835, end: 1147, rise: 0.82, shore: 13.2, front: "coarse-sand", seam: "sandstone", tree: "scrub" },
      { start: 1147, end: 1458, rise: 1.56, shore: 8.8, front: "sandstone", seam: "rock-dark", tree: "pine" },
      { start: 1458, end: 1775, rise: 2.92, shore: 8, front: "rock-vein", seam: "rock-deep", tree: "cypress" },
      { start: 1775, end: 2249, rise: 1.98, shore: 10.6, front: "rock-dark", seam: "rock-vein", tree: "scrub" },
      { start: 2249, end: 2610, rise: 3.25, shore: 8.9, front: "granite", seam: "granite-light", tree: "pine" },
      { start: 2610, end: 2845, rise: 1.06, shore: 13.9, front: "coarse-sand", seam: "rock-vein", tree: "scrub" },
      { start: 2845, end: 3100, rise: 2.62, shore: 8.44, front: "sandstone", seam: "rock-sun", tree: "cypress" },
      { start: 3100, end: 3385, rise: 2.2, shore: 8.65, front: "rock-sun", seam: "rock-vein", tree: "pine" },
      { start: 3385, end: 3720, rise: 1.65, shore: 10.7, front: "sandstone", seam: "granite", tree: "cypress" },
      { start: 3720, end: 4009, rise: 3.15, shore: 9.2, front: "rock-sun", seam: "granite-light", tree: "pine" }
    ];
    var districtAt = (s) => coastDistricts.find((zone) => s < zone.end) ?? coastDistricts.at(-1);
    function loopLand(m, B, { bend: bend3 }, first, last, terrainMesh) {
      const cell = 1.25, columns = 38, edge = 6.35, bottom = -1.23;
      const rows = Math.ceil((last - first) / cell);
      const heights = new Uint8Array(rows * columns);
      const terrain = grid([columns, 22, rows]);
      const sample = (row, col) => heights[row * columns + col];
      for (let row = 0; row < rows; row++) {
        const s = first + (row + 0.5) * cell, zone = districtAt(s);
        const next = coastDistricts[coastDistricts.indexOf(zone) + 1] ?? zone;
        const blend = smooth((s - zone.end + 44) / 44);
        const rise = zone.rise + (next.rise - zone.rise) * blend;
        const broad = B.n3(s * 0.025, 3, 4);
        const inlet = smooth((Math.sin(s * 0.039) + 0.34) * 0.68);
        const foot = 1.1 + 3.4 * inlet + 2 * broad;
        for (let col = 0; col < columns; col++) {
          const depth = (col + 0.5) * cell;
          if ([s - cell * 0.5, s, s + cell * 0.5].some((at) => nearShortcut(at, -edge - depth, cell * 0.9))) continue;
          const grain = B.n3(s * 0.17, col * 0.27, 5);
          const shoulder = smooth((depth - foot) / 9);
          const ridge = smooth((depth - 4 - foot + 2 * Math.sin(s * 0.11)) / 22);
          const cuts = 2 * Math.sin(s * 0.09 + col * 0.19) + 1.3 * Math.cos(s * 0.043 - col * 0.3);
          const relief = shoulder * (rise * (1.2 + ridge * 3.6) * (1 + broad * 0.33) - inlet + grain * 2.7 + cuts);
          const dunes = zone.front === "coarse-sand" ? shoulder * Math.max(0, Math.sin(s * 0.06 + depth * 0.21)) * 1.9 : 0;
          const levels = Math.max(1, Math.min(22, Math.round((1.05 + relief + dunes) / cell)));
          heights[row * columns + col] = levels;
          for (let y = 0; y < levels; y++) {
            const pigment = B.n3(s * 0.13, col * 0.26, y * 0.21 + 2.5);
            const cap = col > 5 && zone.front !== "coarse-sand" ? 0.34 : 0.62;
            const grassy = col > 1 && (y === levels - 1 && pigment > cap || y === levels - 2 && pigment > cap + 0.19);
            const seam = (y + Math.round(cuts)) % 5 === 0;
            const stone = col === 0 ? "coarse-sand" : pigment > 0.7 ? "rock-sun" : seam || pigment < 0.26 ? zone.seam : zone.front;
            const color = grassy ? pigment > 0.72 ? "leaf-top" : pigment > 0.5 ? "land-green" : "fern" : stone;
            const x = columns - 1 - col, z = rows - 1 - row;
            terrain.fill([x, y, z], [x + 1, y + 1, z + 1], color);
          }
        }
      }
      skin({ rect(d, sign, slice, u0, v0, u1, v1, mat, place, normal) {
        const zAxis = d === 0 ? 2 : d === 1 ? 1 : 0;
        const end = zAxis === 1 ? u1 : v1;
        const warp = (p) => {
          const [x, y, z] = place(p), s = Math.min(last, -z);
          return [bend3(s) + x, y, -s];
        };
        if (!zAxis) {
          terrainMesh.rect(d, sign, slice, u0, v0, u1, v1, mat, warp, normal);
          return;
        }
        for (let a = zAxis === 1 ? u0 : v0; a < end; a += 2) {
          const b = Math.min(a + 2, end);
          if (zAxis === 1) terrainMesh.rect(d, sign, slice, a, v0, b, v1, mat, warp, normal);
          else terrainMesh.rect(d, sign, slice, u0, a, u1, b, mat, warp, normal);
        }
      } }, terrain, cell, [-edge - columns * cell, bottom, -first - rows * cell]);
      const height = (x, s) => {
        if (s < first || s >= last) return void 0;
        const col = Math.floor((bend3(s) - x - edge) / cell);
        if (col < 0 || col >= columns) return void 0;
        const top = sample(Math.floor((s - first) / cell), col);
        return top ? bottom + top * cell : void 0;
      };
      for (let s = first + 2.8; s < last - 2; s += 3.7) {
        const zone = districtAt(s);
        for (const [depth, threshold] of [[7.8, 0.52], [11.7, 0.46], [17.5, 0.5], [23, 0.47], [37.1, 0.52]]) {
          const patch = B.n3(s * 0.18, depth * 0.43, 9);
          if (patch < threshold) continue;
          const at = s + (patch - 0.5) * 3.4, offset = depth + (patch - 0.5) * 2.6;
          if (inVillage(at, offset) || nearShortcut(at, -offset, 1.48)) continue;
          const x = bend3(at) - offset, y = height(x, at), z = -at;
          if (y === void 0) continue;
          const size = 0.45 + patch * 0.75, low = depth < 10 || zone.tree === "scrub" && patch < 0.7;
          const foliage = grid([7, 9, 7]);
          for (let a = 0; a < 7; a++) for (let c = 0; c < 7; c++) for (let b = 0; b < 9; b++) {
            const dy = b / (low ? 4 : 8), r = Math.hypot(a - 3, c - 3);
            const taper = zone.tree === "cypress" && !low ? 1 - dy * 0.84 : Math.sin(dy * Math.PI) * 0.78 + 0.19;
            const jag = B.n3(a * 0.37 + at, b * 0.39, c * 0.43);
            if (dy > 1 || r > 2.9 * taper + jag * 0.85) continue;
            foliage.fill([a, b, c], [a + 1, b + 1, c + 1], b < 2 ? "fern" : jag > 0.62 && b > 2 ? "leaf-top" : "land-green");
          }
          if (!low) m.box([x - 0.16, y - 0.15, z - 0.15], [x + 0.17, y + size * 1.21, z + 0.16], "bark-dark");
          else if (zone.front === "coarse-sand") m.box([x - 0.42, y - 0.09, z - 0.36], [x + 0.43, y + 0.19, z + 0.33], "rock-vein");
          const unit2 = size * (zone.tree === "cypress" && !low ? 0.36 : 0.29);
          skin(m, foliage, unit2, [x - 3.5 * unit2, y + (low ? -0.08 : size * 0.8), z - 3.5 * unit2]);
        }
      }
      return height;
    }
    function roadsideDetails(m, B, course2, cliffHeight, beachWidth) {
      const { bend: bend3, roadStart, roadEnd } = course2;
      const { ribbon } = roadSurface(bend3);
      for (let s = roadStart + 7; s < roadEnd - 2; s += 2.8) {
        const zone = districtAt(s);
        const tone = B.n3(s * 0.19, 8.12, 5);
        if (tone < 0.43) continue;
        const offset = 6.75 + (beachWidth(s) - 7) * 0.36 + tone * 0.72;
        const x = bend3(s) + offset, z = -s, size = 0.28 + 0.26 * tone;
        const plant = zone.front !== "coarse-sand" && tone > 0.52;
        m.box([x - size, -0.47, z - size * 0.82], [x + size * 0.66, -0.19 + size * 0.35, z + size * 0.79], zone.front);
        if (plant) {
          m.box([x - size * 0.62, -0.27, z - size * 0.55], [x + size * 0.74, 0.1 + size * 0.49, z + size * 0.57], "fern");
          m.box([x - size * 0.31, 0.01, z - size * 0.35], [x + size * 0.43, 0.2 + size * 0.51, z + size * 0.47], "land-green");
          m.box([x - 0.03, 0.1, z - size * 0.21], [x + size * 0.37, 0.31 + size * 0.52, z + size * 0.19], "leaf-top");
        } else for (const drift of [-0.19, 0.07, 0.24]) {
          m.box(
            [x + drift - 0.032, -0.21, z + drift * 0.55 - 0.03],
            [x + drift + 0.033, 0.06 + tone * 0.18, z + drift * 0.55 + 0.034],
            "dry-grass"
          );
        }
      }
      for (const [start2, length3, look] of [
        [-110, 9, "wall"],
        [112, 8, "overlook"],
        [298, 10, "wall"],
        [468, 8, "orchard"],
        [634, 12, "wall"],
        [777, 8, "overlook"],
        [954, 10, "dunes"],
        [1072, 8, "dunes"],
        [1166, 13, "pier"],
        [1274, 12, "pier"],
        [1398, 9, "wall"],
        [1518, 12, "orchard"],
        [1635, 13, "wall"],
        [1750, 9, "orchard"],
        [1885, 9, "overlook"],
        [1994, 11, "wall"],
        [2143, 8, "overlook"],
        [2314, 10, "overlook"],
        [2410, 15, "wall"],
        [2571, 12, "pier"],
        [2692, 8, "dunes"],
        [2866, 10, "orchard"],
        [2953, 16, "wall"],
        [3015, 10, "orchard"],
        [3118, 8, "overlook"],
        [3250, 10, "wall"],
        [3330, 10, "orchard"],
        [3492, 12, "overlook"],
        [3588, 15, "pier"],
        [3706, 12, "orchard"],
        [3820, 12, "wall"],
        [3938, 8, "overlook"]
      ]) {
        const inland = look === "wall" || look === "orchard", side = inland ? -1 : 1;
        const stone = look === "pier" ? "bark-dark" : look === "wall" ? "rock-vein" : "sandstone";
        for (let j = 0; j < length3; j += 0.72) {
          const s = start2 + j, x = bend3(s) + side * 6.92;
          const base2 = inland ? cliffHeight(x, s) ?? 0.02 : -0.2;
          if (look === "wall") {
            const place = ([dx, y, dz]) => [bend3(s - dz) + dx, y, -s + dz];
            for (let row = 0; row < 3; row++) {
              const y = base2 - 0.14 + row * 0.27, face = -6.65 - row * 0.08;
              m.box([face - 0.76, y, -0.35], [face, y + 0.255, 0.35], (row + j * 2) % 3 < 1 ? "sandstone" : stone, place);
            }
          } else {
            const lo = side > 0 ? 6.55 : -9.15, hi = side > 0 ? 9.15 : -6.55;
            ribbon(m, s - 0.36, s + 0.36, lo, hi, base2 + 0.035, look === "pier" ? "bark" : "beach-sand");
          }
        }
        for (const j of [0.25, length3 * 0.5, length3 - 0.5]) {
          const s = start2 + j, x = bend3(s) + side * (look === "wall" ? 6.95 : 8.4), z = -s;
          const base2 = inland ? cliffHeight(x, s) ?? 0.02 : -0.2;
          if (look === "overlook" || look === "wall") {
            m.box([x - 0.24, base2 - 0.32, z - 0.22], [x + 0.24, base2 + 0.91, z + 0.22], stone);
            m.box([x - 0.28, base2 + 0.9, z - 0.27], [x + 0.28, base2 + 1.04, z + 0.27], "rock-sun");
          } else if (look === "pier") {
            const long = j < 1 ? 0.4 : 0.61;
            m.box([x - 0.39, base2 - 0.14, z - long], [x + 0.37, base2 + 0.51, z + long], "bark");
            for (const a of [-0.26, 0.24]) m.box(
              [x + a - 0.047, base2 - 0.13, z - long - 0.025],
              [x + a + 0.047, base2 + 0.55, z + long + 0.025],
              "bark-dark"
            );
          } else {
            m.box([x - 0.045, base2 - 0.28, z - 0.05], [x + 0.046, base2 + 0.98, z + 0.05], "bark-dark");
            m.box([x - 0.16, base2 + 0.45, z - 0.16], [x + 0.16, base2 + 0.72, z + 0.16], look === "dunes" ? "white" : "fern");
          }
        }
      }
    }
    function streetLights(course2) {
      const groups = [-136, 219, 535, 690, 1069, 1253, 1454, 1685, 2183, 2333, 2489, 2838, 2995, 3123, 3280, 3741, 3892];
      return groups.flatMap((start2, i) => Array.from({ length: i % 3 === 0 ? 5 : 4 }, (_, j) => ({
        s: start2 + j * 26,
        side: i % 3 === 0 && j % 2 === 1 ? 1 : -1
      }))).concat([-45, -11, 10].map((s) => ({ s, side: -1 }))).filter(({ s }) => s > course2.roadStart && s < course2.roadEnd && !shortcuts.some((cut) => s > cut.entry - 26 && s < cut.exit + 17));
    }
    sprintCourse.streetLights = () => streetLights(sprintCourse);
    function cliffsidePromenade(m, bend3, cliffHeight) {
      const { ribbon } = roadSurface(bend3);
      for (const [start2, end] of [[-51, -19], [-16, 17]]) {
        for (let s = start2; s < end; s++) {
          ribbon(m, s, s + 1, -10.72, -7.84, 0.075, s % 4 === 0 ? "rock-vein" : "granite-light");
          ribbon(m, s, s + 1, -8.02, -7.84, 0.092, "sandstone");
        }
      }
      const build = (s, depth, parts) => {
        const base2 = Math.max(0.07, (cliffHeight(bend3(s) - depth, s) ?? -0.043) + 0.04);
        const place = ([x, y, z]) => [bend3(s - z) - depth + x, base2 + y, -s + z];
        parts((lo, hi, material) => m.box(lo, hi, material, place));
      };
      for (const [s, half, cafe] of [[-36, 3.15, true], [-13, 1.33, false], [8, 2.32, true]]) {
        build(s, 9.77, (box) => {
          const paint = cafe ? "village-cream" : "village-blue", trim = s < 0 ? "village-blue" : "roof-tile";
          box([-1.13, -0.14, -half - 0.18], [1.19, 0.12, half + 0.18], "rock-vein");
          box([-0.96, 0, -half], [0.76, 2.36, half], paint);
          box([-1.17, 2.32, -half - 0.22], [1.01, 2.5, half + 0.22], trim);
          box([-0.85, 2.5, -half + 0.1], [0.6, 2.63, half - 0.1], "roof-tile");
          const openings = cafe ? [[-half + 0.34, -0.47], [0.35, half - 0.38]] : [[-0.81, 0.75]];
          for (const [a, b] of openings) {
            box([0.754, 0.85, a], [0.79, 1.86, b], "street-window");
            box([0.79, 0.72, a - 0.1], [0.91, 0.86, b + 0.1], "bark");
            for (const z of [a, (a + b) * 0.5, b]) box([0.786, 0.85, z - 0.033], [0.84, 1.89, z + 0.033], "bark-dark");
          }
          if (cafe) box([0.75, 0.14, -0.3], [0.79, 1.73, 0.23], "bark-dark");
          for (let i = 0; i < 10; i++) {
            const a = -half + 0.12 + i * (2 * half - 0.24) / 10, b = -half + 0.12 + (i + 1) * (2 * half - 0.24) / 10;
            box([0.72, 1.96, a], [1.46, 2.06, b], i % 2 ? "white" : trim);
            box([1.39, 1.83, a], [1.48, 1.98, b], i % 2 ? "white" : trim);
          }
          for (const z of [-half + 0.24, half - 0.24]) {
            box([1.36, 0.08, z - 0.04], [1.44, 1.97, z + 0.04], "bark-dark");
            box([0.81, 1.6, z - 0.11], [0.91, 1.79, z + 0.11], "street-lamp");
          }
          if (!cafe) return;
          for (const z of [-half - 1.22, half + 1.12]) {
            box([0.13, 0.06, z - 0.06], [0.23, 0.72, z + 0.06], "steel");
            box([-0.18, 0.69, z - 0.34], [0.52, 0.78, z + 0.34], "bark");
            box([0.27, 0.07, z + 0.53], [0.7, 0.4, z + 0.88], "bark-dark");
            box([0.27, 0.38, z + 0.81], [0.7, 0.72, z + 0.9], "bark");
          }
        });
      }
      for (const s of [-49, -43, -30, -20, -7, -0.5, 14, 18]) {
        const depth = s < -5 ? 10.37 : 10.62;
        build(s, depth, (box) => {
          box([-0.5, -0.07, -1.22], [0.52, 0.36, 1.17], "sandstone");
          box([-0.55, 0.31, -1.27], [0.56, 0.45, 1.22], "rock-vein");
          for (const [z, h] of [[-0.77, 0.48], [-0.17, 0.69], [0.51, 0.58]]) {
            box([-0.36, 0.43, z - 0.37], [0.36, 0.55 + h * 0.58, z + 0.35], "fern");
            box([-0.24, 0.62, z - 0.24], [0.28, 0.64 + h * 0.78, z + 0.28], "land-green");
            box([-0.15, 0.73, z - 0.14], [0.18, 0.69 + h * 0.91, z + 0.15], "leaf-top");
          }
        });
      }
    }
    function roadsideStops(m, course2, cliffHeight) {
      const { bend: bend3 } = course2;
      cliffsidePromenade(m, bend3, cliffHeight);
      for (const [s, side, kind] of [
        [218, 1, "cafe"],
        [326, -1, "stall"],
        [458, -1, "cafe"],
        [548, -1, "stall"],
        [618, -1, "stall"],
        [696, -1, "cafe"],
        [1064, -1, "cafe"],
        [1208, -1, "stall"],
        [1241, -1, "cafe"],
        [1334, -1, "stall"],
        [1638, -1, "stall"],
        [1676, -1, "cafe"],
        [1714, -1, "stall"],
        [1260, 1, "stall"],
        [1477, -1, "cafe"],
        [1681, 1, "stall"],
        [2324, -1, "cafe"],
        [2514, -1, "stall"],
        [2869, 1, "cafe"],
        [3278, -1, "stall"],
        [3748, 1, "cafe"],
        [3900, -1, "stall"]
      ]) {
        const x = bend3(s) + side * 10.7, z = -s, cafe = kind === "cafe";
        const ground = side < 0 ? cliffHeight(x, s) ?? 0.02 : -0.21;
        const base2 = side < 0 ? Math.max(0.05, ground + 0.08) : 0.1, depth = cafe ? 1.65 : 1.04, half = cafe ? 2.42 : 1.48;
        const wall = cafe ? 2.49 : 1.98, trim = side < 0 ? "village-blue" : "roof-tile";
        const normal = ([u, y, v]) => [-side * u, y, -side * v];
        const place = (p) => normal(p).map((value, i) => value + [x, base2, z][i]);
        const part = (lo, hi, color) => m.box(lo, hi, color, place, normal);
        part([-depth - 0.23, -Math.max(0.72, base2 - ground + 0.39), -half - 0.26], [depth + 0.21, 0.08, half + 0.26], "rock-vein");
        part([-depth, 0, -half], [depth, wall, half], cafe ? "village-cream" : "bark");
        part([-depth - 0.22, wall, -half - 0.28], [depth + 0.25, wall + 0.18, half + 0.28], trim);
        part([depth - 0.02, 0.75, -half * 0.7], [depth + 0.065, 1.82, half * 0.61], "street-window");
        for (const v of [-half * 0.71, 0, half * 0.63])
          part([depth - 0.025, 0.71, v - 0.06], [depth + 0.12, 1.91, v + 0.06], "bark-dark");
        part([depth - 0.035, 0.63, -half * 0.78], [depth + 0.28, 0.79, half * 0.71], "bark-dark");
        for (let stripe = 0; stripe < 10; stripe++) {
          const v = -half + stripe / 10 * half * 2;
          part([depth, 1.93, v], [depth + 1.18, 2.08, v + half * 0.2], stripe % 2 ? "white" : trim);
          part([depth + 1.09, 1.82, v], [depth + 1.2, 2.02, v + half * 0.2], stripe % 2 ? "white" : trim);
        }
        for (const v of [-half + 0.1, half - 0.1]) {
          part([depth + 1.1, -0.06, v - 0.048], [depth + 1.18, 1.94, v + 0.048], "bark");
          if (cafe) {
            const y = 0.61 - cafe * 0.03;
            part([depth + 0.43, -0.02, v - 0.04], [depth + 0.53, y, v + 0.04], "rail-joint");
            part([depth + 0.2, y, v - 0.28], [depth + 0.79, y + 0.09, v + 0.28], "white");
          } else {
            part([depth + 0.31, 0.02, v - 0.24], [depth + 0.71, 0.29, v + 0.23], "bark-dark");
            part([depth + 0.36, 0.28, v - 0.18], [depth + 0.67, 0.41, v + 0.18], "amber");
          }
        }
      }
      for (const [s, length3] of [[493, 12], [521, 10], [568, 15], [649, 11]]) {
        const { ribbon } = roadSurface(bend3);
        for (let at = s; at < s + length3; at++) {
          ribbon(m, at, at + 1, -10.1, -7.2, 0.025, "rock-vein");
          if ((at - s) % 3 === 0) ribbon(m, at, at + 1, -10.1, -9.47, 0.055, "granite-light");
        }
        for (const at of [s + 2, s + length3 - 2]) {
          const x = bend3(at) - 8.72, z = -at;
          m.box([x - 0.28, 0.075, z - 0.16], [x + 0.27, 0.27, z + 0.16], "rock-dark");
          m.box([x - 0.41, 0.26, z - 0.75], [x + 0.39, 0.36, z + 0.75], "bark");
          m.box([x - 0.45, 0.34, z - 0.75], [x - 0.33, 0.77, z + 0.75], "bark-dark");
          const planter = x - 1.74;
          m.box([planter - 0.48, -0.05, z - 0.46], [planter + 0.47, 0.42, z + 0.46], "sandstone");
          m.box([planter - 0.37, 0.37, z - 0.34], [planter + 0.3, 0.76, z + 0.36], "fern");
          m.box([planter - 0.23, 0.67, z - 0.2], [planter + 0.27, 0.96, z + 0.24], "leaf-top");
          m.box([planter - 0.08, 0.88, z - 0.16], [planter + 0.09, 1.02, z - 0.03], "roof-light");
        }
      }
      for (const [s, length3] of [
        [1186, 12],
        [1223, 11],
        [1278, 17],
        [1320, 9],
        [1649, 11],
        [1694, 14],
        [1737, 10]
      ]) {
        const { ribbon } = roadSurface(bend3);
        for (let at = s; at < s + length3; at++) {
          ribbon(m, at, at + 1, -11.4, -7.35, 0.047, "rock-vein");
          const x = bend3(at) - 10.74, z = -at;
          const rise = at < s + 2 || at >= s + length3 - 2 ? 0.39 : 0.67;
          m.box([x - 0.43, 0.03, z - 1], [x + 0.43, rise, z], at % 3 === 0 ? "granite-light" : "sandstone");
          m.box([x - 0.47, rise, z - 1], [x + 0.47, rise + 0.13, z], "rock-vein");
        }
        for (let at = s + 2; at < s + length3; at += 3.3) {
          const x = bend3(at) - 10.55, z = -at, size = 0.71 + at % 5 * 0.061;
          for (const v of [-0.58, 0.46]) {
            const a = x + v * 0.31, b = z + v;
            m.box([a - size * 0.57, 0.74, b - size * 0.58], [a + size * 0.63, 1.16, b + size * 0.62], "fern");
            m.box([a - size * 0.34, 1.02, b - size * 0.37], [a + size * 0.39, 1.44, b + size * 0.4], "land-green");
            m.box([a - size * 0.1, 1.29, b - size * 0.26], [a + size * 0.42, 1.58, b + size * 0.22], "leaf-top");
          }
        }
      }
      for (const [start2, length3] of [
        [109, 13],
        [278, 16],
        [367, 12],
        [506, 11],
        [585, 14],
        [667, 13],
        [1136, 11],
        [1210, 9],
        [1298, 15],
        [1621, 14],
        [1658, 11],
        [1724, 12],
        [2351, 14],
        [3242, 12]
      ]) {
        const { ribbon } = roadSurface(bend3);
        for (let s = start2; s < start2 + length3; s++) {
          const x = bend3(s) - 8.45, z = -s, y = cliffHeight(x, s) ?? 0.02;
          if (y > 1.35 || nearShortcut(s, -8.45, 1.15)) continue;
          ribbon(m, s, s + 1, -9.42, -7.51, y + 0.035, "granite-light");
          m.box([x - 0.79, y - 0.08, z - 0.5], [x - 0.55, y + 0.25, z + 0.49], "sandstone");
          if ((s - start2) % 4 === 1) {
            m.box([x - 0.77, y + 0.22, z - 0.62], [x - 0.34, y + 0.55, z + 0.64], "fern");
            m.box([x - 0.65, y + 0.49, z - 0.46], [x - 0.23, y + 0.82, z + 0.44], "land-green");
            m.box([x - 0.56, y + 0.69, z - 0.2], [x - 0.27, y + 0.88, z + 0.09], "leaf-top");
          } else if ((s - start2) % 6 === 3) {
            m.box([x - 0.18, y + 0.025, z - 0.24], [x + 0.27, y + 0.39, z + 0.24], "bark-dark");
            m.box([x - 0.32, y + 0.37, z - 0.44], [x + 0.38, y + 0.49, z + 0.42], "bark");
            m.box([x - 0.34, y + 0.47, z - 0.43], [x - 0.25, y + 0.8, z + 0.43], "bark-dark");
          }
        }
      }
      for (const { s, side } of streetLights(course2)) {
        const x = bend3(s) + side * 7.46, z = -s;
        const base2 = side < 0 ? Math.min(0.25, cliffHeight(x, s) ?? 0) : -0.2;
        const tip = bend3(s) + side * 6.49;
        m.box([x - 0.18, base2 - 0.36, z - 0.19], [x + 0.18, base2 + 0.21, z + 0.19], "rock-vein");
        m.box([x - 0.069, base2, z - 0.075], [x + 0.069, 5.12, z + 0.075], "rail-joint");
        m.box([Math.min(x, tip) - 0.07, 4.96, z - 0.067], [Math.max(x, tip) + 0.07, 5.09, z + 0.067], "steel");
        m.box([tip - 0.35, 4.85, z - 0.18], [tip + 0.35, 5.03, z + 0.18], "rail-joint");
        m.box([tip - 0.27, 4.79, z - 0.132], [tip + 0.27, 4.86, z + 0.132], "street-lamp");
        for (const [dx, dz] of [[0.26, 0.14], [-0.22, -0.24]]) {
          const moth = [tip + dx, 4.56, z + dz];
          m.withMotion([...moth, 26], () => m.box(moth.map((v) => v - 0.025), moth.map((v) => v + 0.025), "street-moth"));
        }
      }
    }
    function extensionLandmarks(m, course2, cliffHeight) {
      const { bend: bend3 } = course2;
      const { ribbon } = roadSurface(bend3);
      for (const [s2, width] of [[2499, 9], [2512, 10], [2526, 12], [2541, 9]]) {
        for (let row = 0; row < 2; row++) {
          const left = 10.4 + row * 7.6, right = left + 6.9;
          ribbon(m, s2, s2 + width, left - 0.3, right + 0.3, -0.43, "granite-light");
          ribbon(m, s2 + 0.37, s2 + width - 0.36, left + 0.33, right - 0.31, -0.42, row === 0 ? "salt-water" : "salt-crust");
          for (const [x2, delta] of [[left, 0.27], [right - 0.25, 0.27]]) {
            ribbon(m, s2, s2 + width, x2, x2 + delta, -0.23, "salt-crust");
            for (let j = 0; j < width; j += 2.2) {
              const b = bend3(s2 + j) + x2;
              m.box([b - 0.14, -0.47, -s2 - j - 0.16], [b + 0.13, -0.15, -s2 - j + 0.17], "rock-vein");
            }
          }
        }
      }
      const s = 3182, x = bend3(s) - 19.7, z = -s, y = cliffHeight(x, s) ?? 5.4;
      m.box([x - 2.2, y - 1.2, z - 1.9], [x + 2.2, y + 0.35, z + 1.9], "granite");
      m.box([x - 1.4, y + 0.33, z - 1.28], [x + 1.4, y + 7.25, z + 1.28], "village-cream");
      for (let level = 1; level <= 3; level++) {
        const h = y + level * 1.29;
        m.box([x + 1.38, h, z - 0.28], [x + 1.48, h + 0.69, z + 0.28], "window-blue");
        m.box([x + 1.37, h - 0.08, z - 0.38], [x + 1.56, h + 0.02, z + 0.37], "granite-light");
      }
      m.box([x - 1.65, y + 5.84, z - 1.53], [x + 1.65, y + 6.05, z + 1.53], "granite-light");
      for (const side of [-1, 1]) m.box(
        [x + side * 0.92 - 0.29, y + 6.05, z - 1.29],
        [x + side * 0.92 + 0.29, y + 7.13, z + 1.29],
        "village-blue"
      );
      for (let tier = 0; tier < 6; tier++) {
        const w = 1.69 - tier * 0.228;
        m.box([x - w, y + 7.14 + tier * 0.17, z - w], [x + w, y + 7.32 + tier * 0.17, z + w], "village-roof");
      }
      for (const s2 of [3425, 3462, 3517, 3561, 3611]) {
        const cut = routeWindow(s2), offset = cutOffset(s2, cut) - cut.width - 2.4;
        for (let row = 0; row < 3; row++) for (let tree = 0; tree < 4; tree++) {
          const at = s2 + tree * 3.6, x2 = bend3(at) + offset - row * 2.5, z2 = -at;
          const y2 = cliffHeight(x2, at) ?? 0.03;
          m.box([x2 - 0.81, y2 - 0.2, z2 - 1.6], [x2 + 0.75, y2 + 0.02, z2 + 1.62], "sandstone");
          m.box([x2 - 0.1, y2, z2 - 0.1], [x2 + 0.11, y2 + 1.3, z2 + 0.12], "bark-dark");
          m.box([x2 - 0.73, y2 + 0.87, z2 - 0.68], [x2 + 0.62, y2 + 1.77, z2 + 0.62], "fern");
          m.box([x2 - 0.49, y2 + 1.36, z2 - 0.45], [x2 + 0.53, y2 + 2.14, z2 + 0.49], "land-green");
          m.box([x2 + 0.03, y2 + 1.64, z2 + 0.13], [x2 + 0.48, y2 + 2, z2 + 0.52], "leaf-top");
          for (const [dx, dz] of [[-0.32, 0.4], [0.42, -0.27]])
            m.box([x2 + dx - 0.09, y2 + 1.24, z2 + dz - 0.09], [x2 + dx + 0.09, y2 + 1.43, z2 + dz + 0.09], "amber");
        }
      }
    }
    function circuitLandmarks(m, course2, cliffHeight) {
      const { bend: bend3 } = course2;
      const archS = 710, arch = grid([13, 23, 38]);
      for (let x2 = 0; x2 < 13; x2++) for (let y2 = 0; y2 < 23; y2++) for (let z2 = 0; z2 < 38; z2++) {
        const a = (z2 - 18.5) / 18.5, b = y2 / 23, c = (x2 - 6) / 7;
        const silhouette = a * a + b * b * 0.78 + c * c * 0.58;
        if (silhouette > 1 || Math.abs(a) < 0.55 * (1 - b * b) && b < 0.57) continue;
        const stone = y2 < 4 ? "rock-dark" : y2 % 7 < 2 ? "rock-vein" : "rock-sun";
        arch.fill([x2, y2, z2], [x2 + 1, y2 + 1, z2 + 1], stone);
      }
      skin(m, arch, 0.43, [bend3(archS) + 24, -1.57, -archS - 8], 0.19);
      const duneS = 952;
      for (let bank = 0; bank < 8; bank++) {
        const s2 = duneS + bank * 5.6, x2 = bend3(s2) + 8.1 + 0.7 * Math.sin(bank), z2 = -s2;
        const dune = grid([16, 6, 11]);
        for (let i = 0; i < 16; i++) for (let j = 0; j < 11; j++) {
          const height = Math.round(3.7 * (1 - ((i - 6) / 9) ** 2 - ((j - 5) / 6) ** 2) + 0.5 * Math.sin(i + j + bank));
          for (let y2 = 0; y2 < height; y2++)
            dune.fill([i, y2, j], [i + 1, y2 + 1, j + 1], y2 === height - 1 ? "beach-sand" : "coarse-sand");
        }
        skin(m, dune, 0.29, [x2, -0.55, z2 - 1.38]);
        if (bank % 2 === 1) m.box([x2 + 0.25, 0.42, z2 - 0.24], [x2 + 0.63, 0.68, z2 + 0.32], "dry-grass");
      }
      for (const [s2, reach] of [[1166, 10], [1174.5, 6.8]]) {
        const x2 = bend3(s2) + 10, z2 = -s2;
        for (let i = 0; i < Math.round(reach / 0.36); i++) {
          const edge = x2 + i * 0.36;
          m.box([edge, -0.87, z2 - 0.91], [edge + 0.365, -0.78, z2 + 0.91], i % 4 === 0 ? "bark-dark" : "bark");
        }
        for (let i = 0.3; i < reach; i += 1.85) for (const side of [-1, 1]) {
          const p = z2 + side * 0.77;
          m.box([x2 + i - 0.105, -2.2, p - 0.1], [x2 + i + 0.105, -0.68, p + 0.1], "bark-dark");
        }
        m.box([x2 + reach - 0.31, -0.78, z2 - 0.68], [x2 + reach + 0.33, -0.68, z2 + 0.68], "bark-dark");
        for (const side of [-1, 1]) {
          const p = z2 + side * 1.24;
          m.box([x2 + reach - 1.55, -1.025, p - 0.35], [x2 + reach + 0.11, -0.88, p + 0.35], "hull");
          m.box([x2 + reach - 1.43, -0.88, p - 0.29], [x2 + reach - 0.11, -0.83, p + 0.29], "white");
        }
      }
      const s = 1538, x = bend3(s) - 14, z = -s, y = cliffHeight(x, s) ?? 0;
      m.box([x - 1.52, y - 0.25, z - 1.37], [x + 1.52, y + 0.36, z + 1.37], "rock-vein");
      for (let i = 0; i < 9; i++) {
        const half = 1.31 - i * 0.032, base2 = y + 0.35 + i * 0.55;
        m.box([x - half, base2, z - half], [x + half, base2 + 0.552, z + half], i < 3 ? "sandstone" : i < 6 ? "white" : "village-cream");
      }
      m.box([x - 1.42, y + 5.29, z - 1.4], [x + 1.42, y + 5.51, z + 1.4], "roof-tile");
      m.box([x - 0.91, y + 5.51, z - 0.88], [x + 0.91, y + 6.21, z + 0.88], "village-blue");
      for (let i = 0; i < 5; i++) {
        const half = 1.22 - i * 0.18;
        m.box([x - half, y + 6.17 + i * 0.12, z - half], [x + half, y + 6.294 + i * 0.12, z + half], "roof-tile");
      }
      for (const [s2, h, span] of [[1912, 12, 2.7], [1926, 7, 1.9], [1936, 9, 2.1]]) {
        const x2 = bend3(s2) + 28 + s2 % 7 * 2, z2 = -s2;
        for (let tier = 0; tier < h; tier++) {
          const size = span * (1 - tier / (h + 3)) + 0.21 * Math.sin(tier * 1.19);
          const drift = 0.28 * tier;
          m.box(
            [x2 - size + drift, -1.27 + tier * 0.66, z2 - size * 0.78],
            [x2 + size + drift, -0.61 + tier * 0.66, z2 + size * 0.91],
            tier === h - 1 ? "fern" : tier % 4 === 1 ? "rock-vein" : "rock-dark"
          );
        }
      }
    }
    function cliffs(m, B, course2 = previewCourse, terrainMesh = m) {
      const { roadStart, roadEnd, bend: bend3 } = course2;
      const sprint = course2 === sprintCourse;
      const { sweep, ribbon } = roadSurface(bend3);
      const unit2 = 0.57, originalRows = 176;
      const shape = [22, 25, originalRows + Math.ceil(57 / unit2)], field = grid(shape);
      const originZ = 9 - (originalRows - 1) * unit2;
      for (let z = 0; z < shape[2]; z++) {
        const s = -originZ - z * unit2;
        if (sprint && s > 86) continue;
        for (let x = 0; x < shape[0]; x++) {
          const worldX = cliffX + x * unit2;
          const center = bend3(s);
          const shore = center * (s < -9 ? 1 : 0.72) - 7.08;
          const surface = B.n3(x * 0.29, 2, s * 0.115);
          const bank = shore + 0.47 * Math.sin(s * 0.31) + 0.65 * (surface - 0.5);
          const setback = bank - worldX;
          if (setback < 0 || (sprint ? worldX + unit2 * 0.5 > center - 6.16 : s < -9 && worldX > center - 5.88)) continue;
          const deep = Math.max(0, setback + 0.54 * Math.sin(s * 0.39 + worldX * 0.72) + 0.91 * (surface - 0.5));
          const slope = Math.max(0, deep - 2.95);
          const foothill = 0.52 + 0.24 * Math.min(deep, 2.75);
          const ravine = 1.26 * Math.exp(-(((s - 19.3) / 5.1) ** 2)) + 0.94 * Math.exp(-(((s + 23) / 6.1) ** 2));
          const height = foothill + 0.73 * slope + 0.142 * slope * slope - ravine * Math.min(1, slope * 0.38);
          const bluff = Math.min(1, slope * 0.37);
          const rise = 0.46 + 0.54 * Math.min(1, Math.abs(s) * 0.023);
          const shelf = ((surface - 0.5) * 2.66 + 0.79 * Math.sin(s * 0.11 + worldX * 0.5)) * bluff;
          const crest = Math.min(23, Math.max(1, Math.floor((height * rise + shelf + 0.85) / unit2)));
          for (let y = 0; y <= crest; y++) {
            const pigment = B.n3(x * 0.31, y * 0.46, s * 0.22);
            const grown = B.n3(x * 0.38, 0.73, s * 0.26);
            const turf = grown + 0.15 * Math.sin(s * 0.43 + x * 0.72);
            const greenCap = deep > 6.35 + 0.67 * Math.sin(s * 0.23);
            const grassy = y === crest && (greenCap || turf > (deep < 2.8 ? 0.3 : 0.51)) || y === crest - 1 && (greenCap && turf > 0.37 || deep < 2.2 && turf > 0.58);
            const layer = y + 1.13 * Math.sin(s * 0.12) + 0.38 * Math.cos(s * 0.34) - x * 0.16;
            const seam = Math.abs(layer % 6 - 3.15) < 0.55;
            const material = grassy ? grown < 0.33 ? "fern" : grown > 0.63 ? "leaf-top" : "land-green" : pigment < 0.26 ? "rock-deep" : pigment > 0.67 ? "rock-sun" : seam ? pigment > 0.47 ? "rock-vein" : "rock-dark" : "sandstone";
            field.fill([x, y, z], [x + 1, y + 1, z + 1], material);
          }
        }
      }
      skin(m, field, unit2, [cliffX, -0.85, originZ]);
      if (sprint) for (let s = roadStart; s < roadEnd; s += 2) {
        ribbon(m, s, s + 2, -35, -5.53, -0.043, "coarse-sand");
        ribbon(m, s, s + 2, -132, -21, -0.58, "sandstone");
        m.quad([
          sweep(s, -5.52, -1.25),
          sweep(s, -5.52, -0.043),
          sweep(s + 2, -5.52, -0.043),
          sweep(s + 2, -5.52, -1.25)
        ], [1, 0, 0], "rock-sun");
      }
      const groves = [
        [-16.1, 37, 5, 1.06],
        [-15.4, 45, 6, 1.21],
        [-14.8, 54, 5, 1.12],
        [-13.9, 62, 4, 0.95],
        [-12.8, 73, 4, 0.98],
        [-9.1, 78, 5, 1.1],
        [-8.1, 86, 5, 1.02],
        [-11, 37, 5, 0.86],
        [-11, 46, 4, 0.86],
        [-8.7, 50, 4, 0.73],
        [-8.1, 59, 5, 0.83],
        [-8, 68, 4, 0.76],
        [-16, -28, 5, 0.94],
        [-13.8, -19, 5, 0.84],
        [-15.8, 12, 4, 1.02]
      ];
      for (const [cx, s, count, scale] of groves) for (let i = 0; i < count; i++) {
        const patch = B.n3(s * 0.17, i * 0.79, 4.2);
        const x = cx + (i % 2 - 0.5) * 1.35 + (patch - 0.5) * 0.62;
        const z = -s + (i - (count - 1) * 0.5) * 1.7;
        const col = Math.floor((x - cliffX) / unit2), row = Math.floor((z - originZ) / unit2);
        let level = shape[1] - 1;
        while (level >= 0 && !field.get([col, level, row])) level--;
        if (level < 3) continue;
        const y = -0.86 + (level + 1) * unit2, size = scale * (0.82 + patch * 0.52);
        const side = i % 2 === 0 ? 1 : -1;
        const crown = (a, b, c, d, e, f, mat) => m.box(
          [x + Math.min(a * side, d * side) * size, y + b * size, z + c * size],
          [x + Math.max(a * side, d * side) * size, y + e * size, z + f * size],
          mat
        );
        crown(-0.12, -0.16, -0.14, 0.14, 1.25, 0.15, "bark-dark");
        crown(-0.67, 0.79, -0.56, 0.57, 1.49, 0.54, "fern");
        crown(-0.48, 1.11, -0.49, 0.37, 1.94, 0.39, "land-green");
        crown(0.22, 1.37, -0.3, 0.71, 1.78, 0.33, "land-green");
        crown(-0.36, 1.76, -0.26, 0.18, 2.23, 0.24, "leaf-top");
        crown(-0.64, 1.44, -0.35, -0.27, 1.91, 0.13, "land-green");
      }
      for (let s = -4; s < 83; s += 1.24) for (const side of [-1, 1]) {
        if (side === 1 && B.R() < 0.32) continue;
        const x = bend3(s) + side * (5.95 + B.R() * 0.44 + (sprint ? 0.53 : 0)), z = -s;
        const n = 0.21 + B.R() * 0.31;
        m.box([x - n, -0.45, z - n], [x + n, -0.15 + n * 0.34, z + n], "rock-sun");
        m.box([x - n * 0.73, -0.12, z - n * 0.74], [x + n * 0.73, n * 0.78, z + n * 0.65], "land-green");
        if (B.R() < 0.65) m.box([x - 0.15, n * 0.5, z - 0.12], [x + 0.17, n * 1.2, z + 0.12], "leaf-top");
      }
      const extensions = sprint ? [
        loopLand(m, B, course2, roadStart, -5, terrainMesh),
        loopLand(m, B, course2, 80, roadEnd, terrainMesh)
      ] : [];
      for (let s = 67; !sprint && s < roadEnd; s += 1.8) {
        const joins = Math.min(1, Math.max(0, (s - 73) / 25));
        const relief = B.n3(s * 0.19, 4.2, 6);
        const cap = 2 + Math.floor(joins * (3 + relief * 3));
        const center = bend3(s);
        const place = ([x, y, z]) => [bend3(s + z) + x, y, -s - z];
        for (let tier = 0; tier < cap; tier++) {
          const lip = -5.91 - tier * (0.49 + 0.32 * B.n3(s * 0.32, tier * 0.66, 5));
          const height = -1.08 + tier * 1.24;
          const stone = relief > 0.61 ? "rock-vein" : tier % 4 === 2 ? "rock-dark" : "sandstone";
          m.box([lip - 30, height, 0], [lip, height + 1.25, 1.8], stone, place);
          if (tier === cap - 1) {
            m.box(
              [lip - 21, height + 1.19, 0.015],
              [lip - 0.04, height + 1.6, 1.785],
              B.n3(center * 0.35, s * 0.21, 1) > 0.54 ? "leaf-top" : "land-green",
              place
            );
          }
        }
        if (s > 83) {
          const n = B.n3(s * 0.63, 3, 2), edge = bend3(s) + 5.99;
          m.box([edge - 0.38, -0.82, -s - 0.72], [edge + 0.42, -0.21, -s + 0.74], "rock-sun");
          if (n > 0.46) m.box([edge - 0.31, -0.23, -s - 0.43], [edge + 0.28, 0.21 + n * 0.31, -s + 0.48], "land-green");
        }
      }
      for (let s = -58; !sprint && s > roadStart; s -= 1.8) {
        const edge = bend3(s) - 6.15;
        for (let tier = 0; tier < 6; tier++) {
          const crest = 0.72 + B.n3(s * 0.39, tier * 0.68, 3) * 1.45;
          const x = edge - tier * 0.94 - crest * 0.38;
          const y = tier * 1.19 - 0.76;
          const color = tier === 5 ? "land-green" : crest > 1.55 ? "rock-dark" : "sandstone";
          m.box([x - 12, y, -s], [x, y + 1.35, -s + 1.82], color);
          if (tier > 1 && crest > 1.42) m.box([x - 1.3, y + 0.65, -s + 0.18], [x + 0.39, y + 1.08, -s + 1.51], "fern");
        }
      }
      for (let s = -8; s > roadStart; s -= 1.62) for (const side of [-1, 1]) {
        const x = bend3(s) + side * (6.14 + Math.abs(B.n3(s * 0.31, 0, side)) * 0.42 + (sprint ? 0.4 : 0)), z = -s;
        const n = 0.22 + B.n3(s * 0.46, 2, side) * 0.24;
        m.box([x - n, -0.45, z - n], [x + n, -0.16 + n * 0.42, z + n], "rock-sun");
        m.box([x - n * 0.74, -0.13, z - n * 0.72], [x + n * 0.69, n * 0.7, z + n * 0.69], "land-green");
        if (B.n3(s * 0.72, 5, side) > 0.46) m.box([x - 0.13, n * 0.49, z - 0.12], [x + 0.15, n * 1.08, z + 0.12], "leaf-top");
      }
      for (const side of [-1, 1]) for (let s = -72; s < 82; s += 0.82) {
        const n = B.n3(s * 0.79, side * 2.9, 7);
        if (n < 0.55) continue;
        const x = bend3(s) + side * (5.72 + (n - 0.55) * 1.4 + (sprint ? 0.62 : 0)), z = -s + 0.16, size = 0.09 + n * 0.13;
        m.box([x - size, -0.026, z - size], [x + size, 0.016 + size * 0.31, z + size], n > 0.72 ? "rock-vein" : "rock-sun");
        if (n > 0.64) {
          m.box([x - 0.036, 5e-3, z - 0.055], [x + 0.036, 0.22 + n * 0.17, z + 0.018], "dry-grass");
          m.box([x + 0.038, 4e-3, z + 0.022], [x + 0.105, 0.16 + n * 0.14, z + 0.071], "fern");
        }
      }
      for (const [s, side, shift, scale] of [
        [-13, -1, 0.3, 1.2],
        [-7, 1, 0.09, 0.72],
        [-3, -1, 0.38, 1.08],
        [1, -1, 0.4, 1.15],
        [4, 1, 0.19, 0.93],
        [9, -1, 0.35, 1.22],
        [12, 1, 0.27, 0.91],
        [18, -1, 0.32, 1.17],
        [21, 1, 0.13, 0.78]
      ]) {
        const x = bend3(s) + side * (6.36 + shift), z = -s, cell = 0.18 * scale;
        const patch = grid([8, 7, 7]);
        for (let a = 0; a < 8; a++) for (let c = 0; c < 7; c++) {
          const ax = (a - 3.4) * 0.33, az = (c - 2.7) * 0.39;
          const y = Math.floor(4.8 - 1.6 * ax * ax - 2.6 * az * az + B.n3(a * 0.71, s, c * 0.57) * 1.8);
          for (let b = 0; b < y; b++) {
            const tone = B.n3(s + a * 0.6, b * 0.53, c * 0.71);
            const color = b === 0 ? "rock-dark" : b === y - 1 && tone > 0.49 ? "leaf-top" : tone < 0.38 ? "fern" : "land-green";
            patch.fill([a, b, c], [a + 1, b + 1, c + 1], color);
          }
        }
        skin(m, patch, cell, [x - 4 * cell, -0.17, z - 3.5 * cell]);
      }
      return (x, s) => {
        const col = Math.floor((x - cliffX) / unit2), row = Math.floor((-s - originZ) / unit2);
        if (col >= 0 && col < shape[0] && row >= 0 && row < shape[2]) {
          for (let y = shape[1] - 1; y >= 0; y--) {
            if (field.get([col, y, row])) return -0.85 + (y + 1) * unit2;
          }
        }
        return extensions[s < 0 ? 0 : 1]?.(x, s);
      };
    }
    function palms(m, cliffHeight, course2 = previewCourse) {
      const sprint = course2 === sprintCourse;
      const { bend: bend3 } = course2;
      const trees = [
        [-96, 1, 4.5, 0.55, -0.6],
        [-82, -1, 4, -0.66, 0.53],
        [-68, 1, 3.9, 0.74, 0.49],
        [-53, -1, 4.1, -0.69, 0.43],
        [-44, 1, 2.65, -0.58, 0.4],
        [-41, 1, 4.6, 0.82, -0.59],
        [-33, 1, 3.15, 0.67, 0.45],
        [-28, -1, 4.9, 1.02, 0.78],
        [-23, -1, 3.4, 0.71, -0.42, 2.4],
        [-19, 1, 6, -1.1, -0.52],
        [-13, 1, 2.52, 0.48, 0.53],
        [-10, -1, 5.6, 1.19, 0.61],
        [-2, -1, 3, 0.76, -0.35, 1.6],
        [4, -1, 2.3, 0.57, 0.29, 2.2],
        [5.5, -1, 5.65, 1.07, -0.68],
        [9.8, 1, 2.2, 0.64, 0.35],
        [13.5, 1, 5.85, -1.23, -0.62],
        [15, -1, 3, -0.63, 0.45, 3.1],
        [16, -1, 4.72, 0.93, -0.47],
        [21, 1, 3.06, 0.67, -0.43],
        [26, -1, 3.81, 0.87, 0.51, 2.2],
        [30, 1, 4.2, -0.76, 0.58],
        [31, -1, 3.65, 0.71, -0.62],
        [35, 1, 3.08, -0.56, 0.3],
        [42, 1, 4.4, 0.91, -0.51],
        [44, -1, 4.2, -0.78, -0.48],
        [52, -1, 2.66, 0.67, -0.35, 2.6],
        [55, -1, 4.33, 0.68, 0.62],
        [61, 1, 2.83, 0.57, 0.42],
        [66, 1, 3.8, -0.64, -0.42],
        [76, -1, 3.63, 0.62, 0.42],
        [92, 1, 4.15, -0.83, 0.37],
        [104, -1, 4.3, 0.76, 0.54],
        [123, 1, 3.93, -0.7, 0.42]
      ];
      const landAndSea = [];
      if (sprint) {
        const shores = [
          [-285, 1, 2],
          [-258, -1, 3],
          [-218, 1, 3],
          [-185, -1, 2],
          [-151, 1, 2],
          [-113, -1, 2],
          [-33, 1, 2],
          [152, -1, 3],
          [188, 1, 3],
          [228, -1, 3],
          [281, 1, 2],
          [314, -1, 3],
          [366, 1, 2],
          [401, -1, 3],
          [474, 1, 3],
          [516, -1, 2],
          [551, 1, 2],
          [573, -1, 2]
        ];
        for (let s = 602; s < course2.roadEnd - 25; s += 43 + 21 * Math.sin(s * 0.085)) {
          const zone = districtAt(s);
          const side = zone.tree === "cypress" ? -1 : Math.sin(s * 0.12) < 0 ? -1 : 1;
          shores.push([s, side, zone.front === "coarse-sand" ? 1 : 2 + Number(Math.cos(s * 0.18) > 0)]);
        }
        for (const [start2, end] of [[-145, -22], [100, 420], [546, 823], [1182, 1428], [1540, 1744], [1971, 2226]]) {
          for (let s = start2; s < end; s += 22 + 9 * Math.sin(s * 0.28)) {
            const depth = 11.2 + 7.5 * (1 + Math.sin(s * 0.074)) * 0.5;
            if (!inVillage(s, depth)) landAndSea.push([
              s,
              -1,
              2.5 + 1.05 * Math.sin(s * 0.39) ** 2,
              0.66 * Math.cos(s * 0.55),
              0.64 * Math.sin(s * 0.28),
              depth - 7.05
            ]);
          }
        }
        for (let i = shores.length - 1; i >= 0; i--) if (shores[i][0] < course2.roadStart) shores.splice(i, 1);
        for (const [at, side, count] of shores) for (let i = 0; i < count; i++) {
          const s = at + i * (5.5 + Math.abs(at) % 5 * 0.47);
          const wave = Math.sin(s * 0.29);
          landAndSea.push([s, side, 5 + wave * 0.61, wave * 0.86, 0.42 - i * 0.3, 0, 0.55 + i * 0.63]);
        }
        for (const center of [-242, -194, -151, -110, -74, 102, 159, 214, 269, 325, 382, 426, 472, 522, 565]) {
          for (const [i, depth] of [[0, 10.85], [1, 14.25], [2, 17.3]]) {
            const s = center + i * 5.1;
            if (!inVillage(s, depth))
              landAndSea.push([s, -1, 2.7 + 0.41 * Math.sin(s * 0.61), 0.51 - i * 0.42, 0.33, depth - 6.55]);
          }
        }
      }
      const mountainPalms = [
        [-12.5, 29, 2.5, 0.43, -0.21],
        [-14.1, 36, 2.93, 0.54, 0.31],
        [-11.8, 41, 2.47, 0.46, -0.32],
        [-10.3, 46, 2.86, 0.57, 0.35],
        [-14.3, 49, 2.5, 0.43, -0.33],
        [-9.2, 55, 2.47, 0.51, -0.27],
        [-13.8, 58, 2.69, 0.62, 0.25],
        [-8.8, 64, 2.42, 0.45, 0.32],
        [-8.6, 71, 2.56, 0.53, -0.29],
        [-7.9, 76, 2.95, 0.63, 0.41],
        [-7.6, 83, 2.49, 0.5, -0.28],
        [-9.6, 87, 2.81, -0.49, 0.38]
      ];
      const kept = /* @__PURE__ */ new Set([-96, -82, -53, -44, -28, -23, -19, -2, 4, 13.5, 15, 26, 35, 44, 52, 66, 92, 104, 123]);
      const roadside = sprint ? trees.filter(([s]) => kept.has(s)).concat(landAndSea) : trees;
      const positions = roadside.map(([s, side, h, lean, drift, inland = 0, extra = 0]) => {
        const x = bend3(s) + side * (6.55 + inland + extra);
        const clearX = sprint ? x + side * 0.5 : x;
        return [clearX, s, h, lean, drift, side, inland ? cliffHeight(clearX, s) ?? 0 : 0];
      });
      for (const [x, s, h, lean, drift] of mountainPalms) {
        const base2 = cliffHeight(x, s);
        if (base2 !== void 0) positions.push([x, s, h, lean, drift, -1, base2]);
      }
      for (const [x, s, height, lean, drift, side, base2] of positions) {
        if (sprint && [s - 3, s, s + 3].some((at) => nearShortcut(at, x - bend3(at), 2.8))) continue;
        const h = course2 === sprintCourse && base2 < 1.9 ? Math.max(height, 5.15 + 0.54 * Math.sin(s * 0.31)) : height;
        const z = -s;
        const trunkSections = Math.round(h / 0.47);
        const yaw = Math.atan2(drift, lean) * -0.22 + 0.31;
        const c = Math.cos(yaw), n = Math.sin(yaw);
        const normal = ([a, b, d]) => [a * c + d * n, b, -a * n + d * c];
        for (let i = 0; i < trunkSections; i++) {
          const t = i / trunkSections, bend4 = 0.71 * t + 0.29 * t * t;
          const notch = (i % 3 - 1) * 0.036;
          const px = x + lean * bend4 + notch, pz = z + drift * bend4 - notch * 0.52, py = base2 + t * h - 0.24;
          const w = 0.32 - 0.107 * t + i % 2 * 0.026, length3 = h / trunkSections + 0.019;
          const place = (point) => normal(point).map((v, j) => v + [px, py, pz][j]);
          m.box([-w, 0, -w], [w, length3, w], i % 4 === 1 ? "bark-cut" : i % 5 === 0 ? "bark-dark" : "bark", place, normal);
        }
        const cell = 0.32, span = 19, rows = 14, canopy = grid([span, rows, span]);
        const leaves = Array.from({ length: 7 }, (_, j) => {
          const angle = 2 * Math.PI * j / 7 + side * 0.18 + Math.sin(s * 0.23 + j * 2.3) * 0.22;
          const reach = 1.62 + (h - 3.65) * 0.17 + (j + 2) % 4 * 0.24;
          return { x: Math.cos(angle), z: Math.sin(angle), reach, arch: 0.43 + j % 3 * 0.24 };
        });
        for (let a = 0; a < span; a++) for (let c2 = 0; c2 < span; c2++) {
          const dx = (a + 0.5 - span / 2) * cell, dz = (c2 + 0.5 - span / 2) * cell;
          for (const leaf of leaves) {
            const t = (dx * leaf.x + dz * leaf.z) / leaf.reach;
            const across = Math.abs(dz * leaf.x - dx * leaf.z);
            if (t < -0.04 || t > 1 || across > 0.13 + 0.265 * Math.sin(Math.PI * (0.14 + t * 0.83))) continue;
            const curve = 5.9 + Math.sin(t * Math.PI) * leaf.arch / cell - t * t * (3.8 + leaf.arch * 0.9) - across * 1.8;
            const bottom = Math.max(0, Math.floor(curve - (t < 0.74 ? 1.25 : 0.76)));
            const top = Math.min(rows, Math.ceil(curve + 0.66));
            for (let b = bottom; b < top; b++) {
              const sprig = (a * 11 + c2 * 7 + b * 3) % 17;
              const color = b === bottom ? "fern" : t > 0.74 && sprig > 6 ? "palm-tip" : sprig < 2 ? "leaf-top" : "palm-leaf";
              canopy.fill([a, b, c2], [a + 1, b + 1, c2 + 1], color);
            }
          }
        }
        canopy.fill([8, 5, 8], [11, 9, 11], "palm-leaf");
        canopy.fill([9, 8, 8], [11, 10, 10], "palm-tip");
        const crown = x + lean, crownZ = z + drift, crownY = base2 + h;
        const canopyOrigin = [crown - span * cell / 2, crownY - 1.87, crownZ - span * cell / 2];
        const fronds = () => skin(m, canopy, cell, canopyOrigin);
        if (course2 === sprintCourse) m.withMotion([crown, crownY, crownZ, 18], fronds);
        else fronds();
        m.box([crown - 0.25, crownY - 0.31, crownZ - 0.26], [crown + 0.23, crownY + 0.03, crownZ + 0.25], "fern");
        m.box([crown - 0.2, crownY - 0.44, crownZ + 0.1], [crown + 0.03, crownY - 0.24, crownZ + 0.29], "bark-dark");
        m.box([crown + 0.05, crownY - 0.39, crownZ - 0.29], [crown + 0.24, crownY - 0.18, crownZ - 0.08], "bark");
      }
    }
    function liner(details, centerX, centerZ, shipScale, wake) {
      const hull = grid([68, 10, 18]), cell = 0.23 * shipScale;
      for (let x = 0; x < 68; x++) {
        const t = (x + 0.5) / 68;
        const bow = Math.min(1, (1 - t) / 0.24), stern = Math.min(1, t / 0.18);
        const breadth = 8.15 * Math.min(Math.sqrt(bow), 0.54 + 0.46 * stern);
        const sheer = 8 + (t > 0.78 ? 1 : 0);
        for (let y = 0; y < sheer; y++) for (let z = 0; z < 18; z++) {
          const rounded = y < 4 ? 0.72 + y * 0.068 : 1;
          if (Math.abs(z + 0.5 - 9) > breadth * rounded) continue;
          const color = y < 3 ? "liner-hull" : y === 3 ? "liner-stripe" : y === 4 ? "liner-hull" : "liner-white";
          hull.fill([x, y, z], [x + 1, y + 1, z + 1], color);
        }
      }
      const waterline = -1.04;
      const shipY = (y) => shipScale === 1 ? y : waterline + (y - waterline) * shipScale;
      skin(details, hull, cell, [centerX - 9 * cell, shipY(-1.96), centerZ + 34 * cell], Math.PI / 2);
      const place = ([x, y, z]) => [centerX + z * shipScale, shipY(y), centerZ - x * shipScale];
      const normal = ([x, y, z]) => [z, y, -x];
      const ship = (lo, hi, color) => details.box(lo, hi, color, place, normal);
      ship([-6.7, -0.08, -1.59], [7, 0.12, 1.59], "liner-deck");
      for (let deck = 0; deck < 5; deck++) {
        const left = -6 + deck * 0.49, right = 5.82 - deck * 0.46;
        const width = 1.49 - deck * 0.072, y = 0.1 + deck * 0.57;
        ship([left, y, -width], [right, y + 0.49, width], "liner-white");
        ship([left - 0.12, y + 0.46, -width - 0.1], [right + 0.12, y + 0.55, width + 0.1], "liner-white");
        for (const side of [-1, 1]) {
          const z = side * (width + 0.012);
          if (deck === 1 || deck === 3) {
            ship([left + 0.28, y + 0.15, z - 0.025], [right - 0.27, y + 0.35, z + 0.024], "liner-window");
          }
          for (let x = left + 0.35; x < right - 0.33; x += 0.38) {
            const warm = (Math.round((x - left) / 0.38) + deck * 3) % 11 === 2;
            ship([x, y + 0.168, z - 0.029], [x + 0.177, y + 0.351, z + 0.029], warm ? "liner-porthole" : "liner-window");
          }
        }
      }
      ship([3.3, 2.23, -1.34], [5.21, 2.65, 1.34], "liner-white");
      ship([4.72, 2.35, -1.373], [5.23, 2.56, 1.373], "liner-window");
      ship([-0.75, 2.94, -0.65], [1.29, 3.03, 0.65], "liner-deck");
      ship([-0.52, 3.008, -0.42], [1.02, 3.067, 0.42], "aqua");
      for (const x of [-3.06, -1.8]) {
        ship([x - 0.45, 2.92, -0.37], [x + 0.4, 4.09, 0.37], "liner-stripe");
        ship([x - 0.48, 3.97, -0.41], [x + 0.43, 4.19, 0.41], "liner-hull");
        ship([x - 0.38, 3.34, -0.38], [x + 0.39, 3.54, 0.38], "liner-white");
      }
      ship([2.82, 2.98, -0.06], [2.91, 4.16, 0.06], "liner-hull");
      ship([2.58, 3.84, -0.33], [3.11, 3.91, 0.33], "liner-white");
      for (const side of [-1, 1]) {
        const z = side * 1.55;
        ship([-6.45, 0.21, z - 0.035], [-3.81, 0.266, z + 0.035], "liner-white");
        ship([5.6, 0.21, z - 0.034], [6.88, 0.265, z + 0.034], "liner-white");
        for (let x = -5.04; x < 2.3; x += 0.92) {
          ship([x, 0.72, z - 0.16], [x + 0.6, 0.92, z + 0.17], "roof-light");
          ship([x + 0.055, 0.87, z - 0.125], [x + 0.54, 0.959, z + 0.116], "liner-white");
        }
      }
      for (let i = 0; i < 11; i++) {
        const x = -13.6 + i * 0.7, spread = 0.38 + (0.28 * Math.sin(i * 0.83) + 1.75) * ((10 - i) / 10);
        for (const side of [-1, 1]) {
          const z = side * spread;
          ship([x, -1.03, z - 0.07], [x + 0.54, -1.023, z + 0.079], wake);
        }
      }
    }
    function oceanTraffic(details, centerX = 43, centerZ = -17.5, shipScale = 1, sprint = false) {
      const build = () => liner(details, centerX, centerZ, shipScale, sprint ? "wake" : "foam");
      if (sprint) details.withMotion([centerX, centerZ, 0, 19], build);
      else build();
    }
    function watercraft(details, course2) {
      const sprint = course2 === sprintCourse;
      const skis = sprint ? [
        [16, 25, 0.06, "red"],
        [57, 24, -0.22, "amber"],
        [226, 23, 0.16, "liner-white"],
        [314, 28, 0.12, "hull"],
        [516, 23, -0.16, "amber"],
        [762, 24, 0.23, "red"],
        [917, 27, -0.18, "hull"],
        [1018, 26, 0.11, "amber"],
        [1129, 24, -0.27, "red"],
        [1217, 23, 0.21, "liner-white"],
        [1260, 29, 0.12, "hull"],
        [1445, 26, -0.18, "red"],
        [1663, 23, 0.07, "amber"],
        [1817, 25, -0.12, "liner-white"],
        [2028, 24, 0.23, "red"],
        [2186, 23, -0.27, "amber"]
      ] : [[13, 15, 0.78, "red"], [12, 29, -0.64, "amber"], [28, 32, 0.56, "hull"], [-17, 23, -0.28, "red"], [-23, 26, -0.92, "amber"]];
      for (const [progress, offset, angle, color] of skis) {
        const x = sprint ? course2.bend(progress) + offset : offset, z = -progress;
        const size = sprint ? 1 + 0.13 * Math.sin(progress) : 0.65;
        const c = Math.cos(angle), s = Math.sin(angle);
        const at = ([u, y, v]) => [x + (u * c + v * s) * size, -1.03 + y * size, z + (-u * s + v * c) * size];
        const face = ([u, y, v]) => [u * c + v * s, y, -u * s + v * c];
        const part = (lo, hi, paint) => details.box(lo, hi, paint, at, face);
        const buildSki = () => {
          part([-0.39, -0.12, -1.08], [0.39, 0.13, 0.94], "liner-hull");
          part([-0.34, 0.11, -0.98], [0.34, 0.3, 0.84], color);
          part([-0.265, 0.13, -1.24], [0.265, 0.26, -0.97], color);
          part([-0.19, 0.26, -0.98], [0.19, 0.41, -0.48], "liner-white");
          part([-0.2, 0.29, -0.37], [0.2, 0.39, 0.53], "rubber");
          part([-0.064, 0.34, -0.52], [0.064, 0.66, -0.37], "rail-joint");
          part([-0.27, 0.61, -0.48], [0.27, 0.66, -0.37], "rubber");
          const vest = color === "amber" ? "village-blue" : "amber";
          part([-0.19, 0.39, 0.02], [0.19, 0.65, 0.36], "liner-hull");
          part([-0.22, 0.6, -0.13], [0.22, 1.11, 0.25], vest);
          part([-0.135, 1.08, -0.18], [0.135, 1.36, 0.08], "pilot-helmet");
          part([-0.127, 1.14, -0.216], [0.127, 1.28, -0.168], "liner-window");
          for (const side of [-1, 1]) {
            const u = side * 0.23;
            part([u - 0.071, 0.44, -0.06], [u + 0.071, 0.63, 0.34], "pilot-suit");
            part([u - 0.062, 0.75, -0.33], [u + 0.062, 0.91, -0.06], vest);
            part([u - 0.053, 0.65, -0.47], [u + 0.053, 0.79, -0.27], "pilot-skin");
          }
          for (let i = 0; i < 9; i++) {
            const v = 0.88 + i * 0.36, d = 0.19 + i * 0.108;
            for (const side of [-1, 1]) {
              const u = side * d;
              part([u - 0.057, 4e-3, v], [u + 0.076, 0.013, v + 0.3], sprint ? "wake" : "foam");
            }
          }
        };
        if (sprint) details.withMotion([x, z, angle, 20], buildSki);
        else buildSki();
      }
    }
    function sprintVillages(details, cliffHeight, bend3) {
      const plaster = ["white", "village-cream", "village-blue", "white", "village-peach", "village-cream", "white"];
      const sites = villageSites.concat(lighthouseVillage.map(([x, s, width], index) => ({
        s,
        setback: bend3(s) - x,
        width,
        group: 6,
        index
      })));
      for (const { s, setback, width, group, index, style } of sites) {
        const center = bend3(s) - setback, z = -s;
        const depth = 1.58 + index % 3 * 0.15 + (style === "harbor" ? 0.4 : 0);
        const yaw = 0.14 * Math.sin(group * 2.4 + index * 0.78);
        const c = Math.cos(yaw), sn = Math.sin(yaw);
        const orient = ([x, y, w]) => [x * c + w * sn, y, -x * sn + w * c];
        const floor = cliffHeight(center, s) ?? 0.02;
        const grounds = [
          [0, 0],
          [-depth, -width * 0.44],
          [-depth, width * 0.44],
          [depth, -width * 0.44],
          [depth, width * 0.44]
        ].map(([x, w]) => {
          const [dx, , dz] = orient([x, 0, w]);
          return cliffHeight(center + dx, s - dz) ?? floor - 0.62;
        });
        const base2 = Math.max(...grounds) + 0.05;
        const foundation = Math.min(...grounds) - base2 - 0.09;
        const place = (p) => {
          const [x, y, w] = orient(p);
          return [center + x, base2 + y, z + w];
        };
        const house = (lo, hi, mat) => details.box(lo, hi, mat, place, orient);
        const storeys = style === "harbor" || style === "farm" ? 1 : index === 1 || index === 5 ? 2 : 1;
        const wall = 2.73 + (storeys - 1) * 2.33 + index % 3 * 0.102 - (style === "harbor" ? 0.5 : 0);
        const half = width * 0.6;
        const paint = style === "terrace" ? "village-cream" : plaster[(group * 3 + index) % plaster.length];
        const roof = style === "harbor" ? "village-roof" : index === 3 ? "village-roof" : "roof-tile";
        house([-depth - 0.13, foundation, -half - 0.1], [depth + 0.14, 0.1, half + 0.1], "rock-vein");
        house([-depth, 0, -half], [depth, wall, half], paint);
        house([-depth - 0.13, 0.17, -half - 0.06], [depth + 0.13, 0.31, half + 0.06], "sandstone");
        house([depth, -0.04, -0.43], [depth + 0.072, 1.97, 0.43], "bark-dark");
        house([depth - 0.01, 1.95, -0.48], [depth + 0.09, 2.11, 0.48], paint);
        house([depth + 0.057, 0.93, 0.27], [depth + 0.103, 0.99, 0.335], "reflector");
        const reach = Math.min(2.35, setback - depth - 6.36);
        const [stepX, , stepZ] = place([depth + reach, 0, 0]);
        const landing = (cliffHeight(stepX, -stepZ) ?? Math.max(0.02, floor - 0.76)) - base2;
        if (landing < -0.17) {
          const count = Math.min(12, Math.ceil(-landing / 0.245));
          const run = reach / count;
          for (let i = 0; i < count; i++) {
            const x = depth + i * run;
            const y = landing * i / count;
            house([x, Math.min(y - 0.26, landing - 0.11), -0.59], [x + run + 0.012, y, 0.59], "rock-vein");
            house([x - 0.016, y - 0.066, -0.61], [x + run + 0.022, y + 0.017, 0.61], "sandstone");
          }
        }
        for (const x of [-half * 0.63, half * 0.63]) for (let f = 0; f < storeys; f++) {
          const y = 0.99 + f * 2.32;
          const shutters = index % 2 ? "land-green" : "liner-window";
          house([depth - 0.03, y - 0.075, x - 0.42], [depth + 0.081, y + 0.96, x + 0.42], "rock-vein");
          house([depth + 0.07, y, x - 0.32], [depth + 0.097, y + 0.86, x + 0.32], "window-blue");
          house([depth + 0.092, y, x - 0.036], [depth + 0.122, y + 0.86, x + 0.029], "village-cream");
          house([depth + 0.067, y - 0.016, x - 0.53], [depth + 0.13, y + 0.9, x - 0.37], shutters);
          house([depth + 0.067, y - 0.016, x + 0.37], [depth + 0.13, y + 0.9, x + 0.53], shutters);
          house([depth + 0.027, y - 0.085, x - 0.42], [depth + 0.177, y - 0.02, x + 0.42], "village-cream");
        }
        house([-0.61, 0.95, half], [0.28, 1.82, half + 0.051], "window-blue");
        house([-0.69, 0.88, half + 0.014], [0.35, 0.96, half + 0.12], "rock-vein");
        if (storeys === 2) house([-0.61, 3.27, half], [0.28, 4.14, half + 0.061], "window-blue");
        const roofRows = style === "terrace" ? 2 : 6;
        for (let row = 0; row < roofRows; row++) {
          const run = (depth + 0.19) * (1 - row * 0.14), y = wall + row * 0.125;
          const overhang = half + 0.18 - row * 0.017;
          house([-run, y, -overhang], [run, y + 0.135, overhang], row === 5 ? "roof-light" : roof);
        }
        if (style === "harbor") {
          for (const post of [-half * 0.9, half * 0.9])
            house([depth + 0.62, -0.08, post - 0.053], [depth + 0.73, 2.05, post + 0.053], "bark-dark");
          house([depth - 0.04, 2.01, -half], [depth + 0.86, 2.13, half], "village-blue");
          for (let plank = -half + 0.16; plank < half; plank += 0.36)
            house([depth + 0.09, 1.97, plank - 0.1], [depth + 0.83, 2.04, plank + 0.11], "village-cream");
        }
        if (style === "farm") {
          for (const side of [-1, 1]) for (const step of [0, 1, 2, 3]) {
            const at = side * (half + 0.2 + step * 0.4);
            house([0.1, 0.09, at - 0.05], [1.57, 0.26, at + 0.05], "bark");
            house([0.19, 0.24, at - 0.11], [1.34, 0.4, at + 0.13], step % 2 ? "fern" : "land-green");
          }
        }
        if (index % 3 !== 2 && style !== "harbor" && style !== "terrace") {
          house([-0.52, wall + 0.3, -half * 0.55], [-0.29, wall + 1.03, -half * 0.55 + 0.27], paint);
          house([-0.57, wall + 0.95, -half * 0.55 - 0.035], [-0.24, wall + 1.065, -half * 0.55 + 0.31], roof);
        }
        if (index === 1) {
          house([depth + 0.08, 2.01, -1.04], [depth + 0.73, 2.19, 1.04], "rock-vein");
          house([depth + 0.06, 2.14, -1.09], [depth + 0.79, 2.27, 1.09], "sandstone");
          house([depth + 0.74, 2.24, -1.07], [depth + 0.82, 3.08, -0.97], "steel");
          house([depth + 0.74, 2.24, 0.97], [depth + 0.82, 3.08, 1.07], "steel");
          house([depth + 0.74, 3.02, -1.07], [depth + 0.82, 3.11, 1.07], "steel");
        }
      }
    }
    function coast2(details, water, sky, B, cliffHeight, course2 = previewCourse) {
      const { roadStart, roadEnd, bend: bend3 } = course2;
      const { sweep, ribbon } = roadSurface(bend3);
      const sprint = course2 === sprintCourse;
      const landStart = roadStart, landEnd = roadEnd;
      if (sprint) {
        for (const [s, offset, scale] of [[17.5, 66, 3.2], [1115, 78, 2.7], [2325, 84, 2.9], [3260, 82, 3.1]])
          oceanTraffic(details, bend3(s) + offset, -s, scale, true);
      } else oceanTraffic(details);
      watercraft(details, course2);
      const beachWidth = (s) => {
        const profile = 8.35 + B.n3(s * 0.13, 3.3, 7.1) * 1.44 + 0.83 * Math.sin(s * 0.098);
        if (!sprint || s < 515) return profile;
        const zone = districtAt(s);
        const after = coastDistricts[coastDistricts.indexOf(zone) + 1] ?? zone;
        const width = zone.shore + (after.shore - zone.shore) * smooth((s - zone.end + 47) / 47);
        return profile + (width - 8.4) * 0.9 * smooth((s - 515) / 35) * smooth((roadEnd - s) / 50);
      };
      const beachLevels = [-0.022, -0.046, -0.083, -0.139, -0.225, -0.336, -0.467, -0.608, -0.74, -0.874, -0.956, -1.034, -1.18, -1.39];
      for (let s = landStart; s < landEnd; s += 1.5) {
        const end = Math.min(landEnd, s + 1.5), count = beachLevels.length;
        const point = (at, step, height) => sweep(at, 5.51 + beachWidth(at) * step / count, height);
        for (let band = 0; band < count; band++) {
          const y = beachLevels[band], nextY = beachLevels[band + 1] ?? -1.61;
          const shade = B.n3(s * 0.29, band * 0.73, 5.2);
          const color = band >= 9 ? "beach-wet" : shade > 0.58 ? "coarse-sand" : "beach-sand";
          const outerNear = point(s, band + 1, y), outerFar = point(end, band + 1, y);
          details.quad([point(s, band, y), outerNear, outerFar, point(end, band, y)], up, color);
          details.quad(
            [point(s, band + 1, nextY), outerNear, outerFar, point(end, band + 1, nextY)],
            [1, 0, 0],
            band >= 9 ? "wet-sand" : color
          );
        }
      }
      const outcrops = [
        [-58, 0.94],
        [-44, 1.12],
        [-33, 0.94],
        [-19, 1.12],
        [-12.4, 0.76],
        [-2.9, 0.89],
        [8.7, 0.94],
        [13.7, 1.08],
        [21.2, 0.86],
        [30.4, 1.15],
        [37.3, 0.86],
        [51, 1.05],
        [62.5, 0.84],
        [73, 1.12]
      ];
      if (sprint) for (const [first, last] of [[-280, -74], [110, 575]]) {
        for (let s = first; s < last; s += 14.7) outcrops.push([s + 0.7 * Math.sin(s * 0.58), 0.77 + 0.32 * B.n3(s * 0.18, 3, 5)]);
      }
      for (const [s, scale] of outcrops) {
        const cell = 0.34 * scale, dims = [11, 9, 14], shelf = grid(dims);
        for (let x = 0; x < dims[0]; x++) for (let z = 0; z < dims[2]; z++) {
          const shore = (x + 0.4) / dims[0], along = (z - 6.1) / 6.8;
          const rough = B.n3(x * 0.52, s * 0.29, z * 0.62);
          const profile = (1 - shore * 0.91) * (1 - along * along * 1.09);
          const height = Math.floor(profile * (6.6 + 1.8 * rough) + 1.1 * rough);
          for (let y = 0; y < height; y++) {
            const color = y === height - 1 && height >= 5 ? rough > 0.49 ? "leaf-top" : "land-green" : y < 2 ? "wet-sand" : rough > 0.61 ? "rock-vein" : rough < 0.33 ? "rock-dark" : "rock-sun";
            shelf.fill([x, y, z], [x + 1, y + 1, z + 1], color);
          }
        }
        skin(details, shelf, cell, [bend3(s) + 5.94, -1.47, -s - 7 * cell]);
      }
      const bedEdges = [12.4, 13.7, 15.1, 16.9, 19.1, 22.5, 27, 35, 49];
      for (let s = landStart - (sprint ? 0 : 1); s < landEnd + (sprint ? 0 : 60); s += 2) {
        ribbon(water, s, s + 2, 6.02, sprint ? 1320 : 198, -1.04, "aqua");
        if (sprint && (s < landStart - 2 || s > landEnd + 2)) continue;
        for (let i = 0; i < bedEdges.length - 1; i++) {
          const left = bedEdges[i], right = bedEdges[i + 1];
          const y = -1.55 - i * 0.31 - Math.round(B.n3(s * 0.18, i * 0.41, 7) * 3) * 0.12;
          const tone = B.n3(s * 0.37, i * 0.82, 3);
          ribbon(details, s, s + 2, left, right, y, i < 5 && tone > 0.32 ? "sand-bed" : "sea-bed");
          const lower = y - 0.72;
          details.quad([
            sweep(s, right, lower),
            sweep(s, right, y),
            sweep(s + 2, right, y),
            sweep(s + 2, right, lower)
          ], [1, 0, 0], i < 4 ? "sand-bed" : "sea-bed");
          details.quad([
            sweep(s, left, lower),
            sweep(s, right, lower),
            sweep(s, right, y),
            sweep(s, left, y)
          ], [0, 0, 1], i < 4 ? "sand-bed" : "sea-bed");
        }
      }
      for (let s = sprint ? roadStart : -93; s < (sprint ? roadEnd : 103); s += 0.66) {
        const swell = B.n3(s * 0.28, 3, 4), broken = B.n3(s * 0.85, 5, 1);
        const wash = 5.51 + beachWidth(s) * 12 / beachLevels.length + 0.09 + 0.065 * Math.sin(s * 0.59) + swell * 0.11;
        if (broken > 0.38) {
          const edge = wash + (sprint ? 0.17 : 0);
          const foam = () => ribbon(
            water,
            s,
            s + 0.32 + broken * 0.61,
            edge,
            edge + 0.065 + swell * (sprint ? 0.23 : 0.12),
            -1.036,
            sprint ? "swash" : "foam"
          );
          if (sprint) water.withMotion([0, 0, 0, 21], foam);
          else foam();
        }
        if (swell > 0.53) {
          const crest = wash + 0.42 + broken * 0.32;
          if (sprint) water.withMotion([0, 0, 0.9, 21], () => ribbon(water, s + 0.19, s + 0.69, crest, crest + 0.157, -1.035, "swash"));
          else ribbon(water, s + 0.19, s + 0.56, crest, crest + 0.08, -1.035, "aqua");
        }
      }
      const sailboats = sprint ? [] : [[14.9, 24, 1], [24.5, 45, 0.91], [39, 77, 0.72], [14.3, -29, 0.88], [24, -53, 0.74]];
      if (sprint) for (const [s, offset, scale] of [
        [-97, 25, 1.07],
        [38, 31, 0.91],
        [207, 24, 1.1],
        [391, 37, 1.14],
        [595, 24, 1.18],
        [928, 33, 1.16],
        [1234, 25, 1.05],
        [1356, 33, 0.87],
        [1650, 32, 1.02],
        [1990, 35, 1.14],
        [2122, 24, 0.93]
      ])
        sailboats.push([bend3(s) + offset, s, scale]);
      for (const [originalX, s, scale] of sailboats) {
        const x = sprint ? Math.max(originalX, bend3(s) + 16.4) : originalX;
        const z = -s;
        const place = ([a, b, c]) => [x + a * scale, b * scale - 1.03, z + c * scale];
        const buildSailboat = () => {
          details.box([-0.94, -0.2, -0.32], [0.99, 0.055, 0.32], "hull", place);
          details.box([-1.1, 0.03, -0.4], [1.13, 0.15, 0.4], "red", place);
          details.box([-0.91, 0.14, -0.29], [0.95, 0.2, 0.31], "white", place);
          details.box([-0.035, 0.21, -0.04], [0.035, 2.8, 0.04], "bark-dark", place);
          for (let i = 0; i < 12; i++) {
            const extent = 1.16 - i * 0.092, y = 0.34 + i * 0.19;
            details.box([0.08, y, 0.025], [0.1 + extent, y + 0.192, 0.13], i < 2 ? "sail-fold" : "white", place);
            if (i < 9) details.box([-extent * 0.53, y - 0.05, -0.13], [-0.08, y + 0.129, -0.023], "sail-fold", place);
          }
          if (sprint) for (let i = 0; i < 8; i++) {
            const length3 = i * 0.24, spread = 0.18 + i * 0.058;
            for (const side of [-1, 1]) details.box(
              [-1.1 - length3, -5e-3, side * spread - 0.035],
              [-0.95 - length3, 0, side * spread + 0.035],
              "wake",
              place
            );
          }
        };
        if (sprint) details.withMotion([x, z, -Math.PI / 2, 25], buildSailboat);
        else buildSailboat();
      }
      const islands = [
        [24.8, 78, 1.08],
        [42, 102, 0.88],
        [55, 126, 0.74],
        [69, 153, 1.15],
        [22, -62, 0.83],
        [39, -87, 0.69],
        [51, -122, 1.01]
      ];
      if (sprint) for (const entry of islands) entry[0] += bend3(entry[1]);
      if (sprint) for (const [s, offset, scale] of [
        [-209, 68, 1.5],
        [-166, 50, 1.14],
        [188, 66, 1.32],
        [245, 61, 1.08],
        [325, 67, 1.24],
        [352, 60, 0.91],
        [429, 75, 1.48],
        [470, 65, 1.26],
        [545, 82, 1.35]
      ]) {
        islands.push([bend3(s) + offset, s, scale]);
      }
      if (sprint) for (const s of [677, 899, 1103, 1355, 1675, 1912, 2160])
        islands.push([bend3(s) + 53 + 21 * Math.sin(s * 0.015), s, 1.5 + 0.35 * Math.cos(s * 0.03)]);
      for (const [x, s, scale] of islands) {
        const cell = 0.57 * scale, dims = [22, 17, 16], island = grid(dims);
        const peaks = [[0.23, 0.36, 10.2], [0.45, 0.53, 15.6], [0.69, 0.61, 11.5], [0.77, 0.31, 8.9]];
        for (let i = 0; i < dims[0]; i++) for (let j = 0; j < dims[2]; j++) {
          const nx = i / (dims[0] - 1), nz = j / (dims[2] - 1);
          let level = 0;
          for (const [cx, cz, h] of peaks) {
            const distance = ((nx - cx) * 2.2) ** 2 + ((nz - cz) * 2.9) ** 2;
            level = Math.max(level, h * (1 - distance));
          }
          const crag = B.n3(x + i * 0.47, s, j * 0.48), shelf = B.n3(i * 0.26, x * 0.19, j * 0.29);
          level = Math.min(dims[1], Math.floor(level + crag * 2.8 + shelf * 1.7 - 3.3));
          for (let h = 0; h < level; h++) {
            const tone = B.n3(i * 0.31, h * 0.39, j * 0.47);
            const material = h === level - 1 && level > 2 ? tone > 0.49 ? "land-green" : "fern" : tone < 0.42 ? "rock-distant" : tone > 0.63 ? "rock-vein" : "sandstone";
            island.fill([i, h, j], [i + 1, h + 1, j + 1], material);
          }
        }
        skin(details, island, cell, [x - dims[0] * cell * 0.5, -1.35, -s - dims[2] * cell * 0.5]);
      }
      if (sprint) for (const [s, offset, scale, dark] of [
        [-118, 44, 0.8, true],
        [221, 38, 0.92, false],
        [487, 48, 1.18, false],
        [692, 38, 1.29, true],
        [807, 45, 1.02, true],
        [1066, 34, 0.88, false],
        [1143, 53, 1, true],
        [1327, 48, 0.85, false],
        [1478, 38, 1.06, false],
        [1738, 41, 1.12, true],
        [1900, 35, 1.28, true],
        [2088, 53, 1.19, false]
      ]) {
        const dims = [17, 14, 15], rock = grid(dims), cell = 0.71 * scale;
        for (let i = 0; i < dims[0]; i++) for (let j = 0; j < dims[2]; j++) {
          const tone = B.n3(i * 0.45, s * 0.37, j * 0.48);
          const wedge = (i - 7 - j * 0.2) / 7.4, cross2 = (j - 7) / 7;
          const base3 = dark ? 9.5 : 6.8;
          const height = Math.max(0, Math.round(base3 * (1 - wedge * wedge - cross2 * cross2) + (tone - 0.51) * 3.1 + (dark ? 1.55 * Math.sin(i * 0.61) : 0.94 * Math.sin(j * 0.81)) - 1.5));
          for (let y = 0; y < height; y++) {
            const layer = B.n3(i * 0.21, j * 0.48, y * 0.55 + s);
            const color = dark ? y >= height - 1 && layer > 0.7 ? "basalt-light" : layer < 0.37 ? "basalt-deep" : "basalt" : layer > 0.59 ? "granite-light" : layer < 0.28 ? "basalt" : "granite";
            rock.fill([i, y, j], [i + 1, y + 1, j + 1], color);
          }
        }
        const x = bend3(s) + offset;
        skin(details, rock, cell, [x - dims[0] * cell * 0.44, -1.57, -s - dims[2] * cell * 0.44], 0.16 * Math.sin(s));
      }
      const houses = [
        [-13.15, 52, 1.52],
        [-12.38, 56, 1.27],
        [-11.36, 60, 1.65],
        [-10.03, 63, 1.24],
        [-12.36, 64, 1.38],
        [-10.68, 68, 1.61],
        [-8.92, 69.5, 1.21],
        [-10.9, 74, 1.56]
      ];
      for (const [x, s, w] of sprint ? [] : houses) {
        const ground = cliffHeight(x, s);
        if (ground === void 0) continue;
        const z = -s, base3 = ground - 0.06, wall = base3 + 1.16 + Math.round(s) % 3 * 0.14;
        details.box([x - w * 0.51, base3 - 0.36, z - 0.61], [x + w * 0.51, base3 + 0.12, z + 0.61], "rock-vein");
        details.box([x - w / 2, base3, z - 0.6], [x + w / 2, wall, z + 0.6], "white");
        for (let row = 0; row < 5; row++) {
          const half = w * (0.58 - row * 0.083), overhang = 0.71 - row * 0.017, y = wall + row * 0.11;
          details.box([x - half, y, z - overhang], [x + half, y + 0.12, z + overhang], row === 4 ? "roof-light" : "roof-tile");
        }
        const chimney = x + w * 0.21;
        details.box([chimney - 0.086, wall + 0.29, z - 0.24], [chimney + 0.098, wall + 0.66, z - 0.05], "rock-vein");
        details.box([x - 0.097, base3 + 0.07, z + 0.601], [x + 0.096, base3 + 0.5, z + 0.627], "bark-dark");
        for (const offset of [-w * 0.27, w * 0.27]) {
          details.box([x + offset - 0.1, base3 + 0.58, z + 0.601], [x + offset + 0.1, base3 + 0.79, z + 0.63], "window-blue");
          details.box([x + offset - 0.13, base3 + 0.54, z + 0.611], [x + offset + 0.13, base3 + 0.581, z + 0.69], "rock-vein");
        }
      }
      if (sprint) {
        sprintVillages(details, cliffHeight, bend3);
        circuitLandmarks(details, course2, cliffHeight);
        extensionLandmarks(details, course2, cliffHeight);
        roadsideDetails(details, B, course2, cliffHeight, beachWidth);
        roadsideStops(details, course2, cliffHeight);
      }
      const tx = -10.3, ts = 69, tz = -ts, base2 = cliffHeight(tx, ts) ?? 8.4;
      for (let row = 0; row < 12; row++) {
        const half = 0.84 - row * 0.023, y = base2 + row * 0.51;
        details.box([tx - half, y, tz - half], [tx + half, y + 0.517, tz + half], row >= 2 && row % 4 >= 2 ? "roof-tile" : "white");
      }
      const gallery = base2 + 6.1;
      details.box([tx - 0.68, gallery - 0.05, tz - 0.68], [tx + 0.68, gallery + 0.16, tz + 0.68], "roof-tile");
      details.box([tx - 0.39, gallery + 0.15, tz - 0.39], [tx + 0.39, gallery + 0.86, tz + 0.39], "beacon-honey");
      for (const dx of [-0.4, 0.4]) for (const dz of [-0.4, 0.4])
        details.box([tx + dx - 0.048, gallery + 0.12, tz + dz - 0.048], [tx + dx + 0.048, gallery + 0.89, tz + dz + 0.048], "rail-joint");
      for (let row = 0; row < 4; row++) {
        const edge = 0.59 - row * 0.12, y = gallery + 0.86 + row * 0.115;
        details.box([tx - edge, y, tz - edge], [tx + edge, y + 0.12, tz + edge], row === 3 ? "roof-light" : "roof-tile");
      }
      details.box([tx - 0.035, gallery + 1.3, tz - 0.035], [tx + 0.035, gallery + 1.51, tz + 0.035], "bark-dark");
      cloudscape(sky, course2);
    }
    function cloudscape(sky, course2) {
      const dims = [18, 9, 13];
      const forms = {
        tower: [
          [17, 3.4, 13, 14.7, 3.6, 7],
          [14, 7.2, 13, 8.6, 5, 6],
          [17, 10.7, 14, 5.7, 5.1, 5.5],
          [24, 6.3, 15, 8.1, 4.1, 5.5],
          [9, 5, 11, 6.3, 3.2, 5.2]
        ],
        twin: [
          [17, 2.5, 13, 15.2, 2.9, 6.6],
          [10, 6, 12, 7.8, 4, 6],
          [22, 6.6, 14, 7.1, 4.7, 5.6],
          [28, 4.2, 16, 5.3, 3, 4.7]
        ],
        shelf: [
          [17, 2.1, 13, 16, 2.4, 7.3],
          [9, 3.8, 12, 7, 2.7, 5],
          [18, 4.7, 14, 7, 2.8, 5.4],
          [27, 3.5, 15, 6.2, 2.3, 4.3]
        ],
        broken: [
          [10, 3.05, 11, 8.2, 2.5, 5.4],
          [13, 5.3, 12, 5.7, 3.4, 4.6],
          [25, 2.5, 15, 7.5, 2.3, 4.6],
          [27, 4.2, 15, 4.5, 2.8, 4.2]
        ],
        wisp: [
          [17, 1.25, 13, 15.2, 1.5, 4.5],
          [12, 2.2, 13, 7.1, 1.7, 3.6],
          [25, 2, 15, 6.3, 1.35, 3.1]
        ],
        billow: [
          [17, 3.1, 13, 14.6, 3.2, 7.1],
          [15, 6.7, 12, 10.4, 4.8, 6.4],
          [9, 7.8, 10, 5.5, 4.7, 5.3],
          [22, 8.4, 15, 6.8, 5, 6.1],
          [28, 4.4, 16, 5.4, 3.4, 4.7]
        ]
      };
      const shapes = /* @__PURE__ */ new Map();
      for (const [name, lobes] of Object.entries(forms)) {
        const cloud = grid(dims);
        for (let x = 0; x < dims[0]; x++) for (let z = 0; z < dims[2]; z++) {
          for (let y = 0; y < dims[1]; y++) {
            const filled = lobes.some(([cx, cy, cz, rx, ry, rz]) => Math.abs((2 * x + 1 - cx) / rx) ** 3.8 + Math.abs((2 * y + 1 - cy) / ry) ** 3.8 + Math.abs((2 * z + 1 - cz) / rz) ** 3.8 <= 1);
            if (filled) cloud.fill([x, y, z], [x + 1, y + 1, z + 1], "cloud");
          }
        }
        shapes.set(name, cloud);
      }
      const clouds = [
        // Ahead of the start and above the distant bend.
        [9.2, 11.5, -52, 0.34, "tower", -0.12],
        [-16.2, 17.4, -55, 0.35, "twin", 0.13],
        [24, 8.4, -78, 0.29, "broken", 0.09],
        [40, 14, -109, 0.41, "billow", -0.24],
        [-21, 17.8, -113, 0.39, "wisp", 0.15],
        [7.1, 8.7, -128, 0.32, "shelf", 0.17],
        [50, 9.7, -154, 0.36, "wisp", -0.16],
        [39, 18.2, -148, 0.34, "twin", 0.2],
        // Opposite direction along the coast.
        [2, 9.65, 60, 0.39, "billow", -0.13],
        [-18.2, 14.1, 77, 0.38, "broken", 0.32],
        [24, 10.4, 95, 0.35, "tower", 0.19],
        [35, 8.45, 130, 0.33, "shelf", -0.16],
        [-2, 8.8, 109, 0.3, "wisp", -0.21],
        // Open sky in the broadside view above the liner.
        [55, 9.1, -24, 0.34, "twin", 1.48],
        [70, 12.65, 1, 0.43, "tower", 1.38],
        [67, 8.4, 28, 0.38, "shelf", 1.75],
        [101, 12.4, -39, 0.39, "broken", 1.29],
        [93, 6.7, 8, 0.32, "wisp", 1.45],
        [105, 11.8, 49, 0.42, "billow", 1.52]
      ];
      if (course2 === sprintCourse) clouds.push(
        [-23, 14, 168, 0.38, "twin", 0.4],
        [-45, 12, 197, 0.45, "shelf", -0.42],
        [5, 11, 210, 0.32, "broken", 0.25],
        [18, 13, -198, 0.45, "tower", 0.43],
        [-11, 16, -228, 0.45, "twin", -0.42],
        [13, 12, -274, 0.37, "billow", 0.37],
        [32, 13, -307, 0.46, "shelf", -0.47],
        [-33, 17, -333, 0.48, "tower", 0.26],
        [-7, 16, -384, 0.42, "twin", 0.38],
        [38, 13, -407, 0.46, "tower", -0.34],
        [-36, 18, -430, 0.49, "billow", 0.26],
        [6, 13, -480, 0.39, "shelf", 0.37],
        [52, 18, -515, 0.51, "billow", 0.21],
        [-14, 18, -546, 0.48, "tower", -0.3],
        [147, 33, -128, 0.67, "wisp", 0.71],
        [205, 48, -309, 0.82, "broken", 0.12],
        [124, 30, -583, 0.59, "shelf", -0.32],
        [191, 39, 134, 0.79, "wisp", -1.08]
      );
      if (course2 === sprintCourse) {
        const forms2 = ["billow", "wisp", "shelf", "twin", "broken"];
        for (let s = 620, i = 0; s < course2.roadEnd; s += 46 + 14 * Math.sin(i * 2.41), i++) {
          const x = course2.bend(s) + 33 * Math.cos(i * 2.14);
          clouds.push([x, 14 + 10 * Math.sin(i * 1.43) ** 2, -s, 0.34 + 0.19 * Math.sin(i * 0.86) ** 2, forms2[i % forms2.length], i * 0.754]);
        }
      }
      for (const [x, y, z, scale, form, heading] of clouds) {
        const sprint = course2 === sprintCourse;
        if (sprint && form === "wisp") continue;
        const cell = scale * 2, yaw = heading + (x + z > 50 ? 0.48 : -0.43) + (sprint ? loopFrame2(-z).yaw : 0);
        const localX = -dims[0] * cell / 2, localZ = -dims[2] * cell / 2;
        const c = Math.cos(yaw), n = Math.sin(yaw);
        const lift = sprint ? form === "wisp" ? 2 : 2.25 + scale * 2.6 : 0;
        const [cx, cy, cz] = sprint ? loopPoint2([x, y + lift, z]) : [x, y, z];
        const origin = [cx + localX * c + localZ * n, cy, cz - localX * n + localZ * c];
        const shell = sprint ? { rect(d, sign, slice, u0, v0, u1, v1, material, place, normal) {
          const scaleHeight = ([a, b, c2]) => [a, cy + (b - cy) * (form === "tower" ? 0.84 : 0.71), c2];
          sky.rect(d, sign, slice, u0, v0, u1, v1, material, (p) => scaleHeight(place(p)), normal);
        } } : sky;
        const build = () => skin(shell, shapes.get(form), cell, origin, yaw);
        if (course2 === sprintCourse) sky.withMotion([1 + scale * 5, -0.65 - scale, x * 0.21 + z * 0.077, 22], build);
        else build();
      }
    }
    module.exports = { bend: bend2, road, cliffs, palms, coast: coast2, sprintCourse, sprintWorld };
  }
});

// scene-kit/scenes/coastal-race/traffic.cjs
var require_traffic = __commonJS({
  "scene-kit/scenes/coastal-race/traffic.cjs"(exports, module) {
    var { mesh, grid, skin } = require_geometry();
    var models2 = {
      hatch: { width: 1.76, length: 3.91, height: 1.44, radius: 0.3, cabin: [-0.96, 1.3], roof: [-0.62, 1.01] },
      sedan: { width: 1.86, length: 4.64, height: 1.42, radius: 0.31, cabin: [-1.01, 1.11], roof: [-0.61, 0.66] },
      crossover: { width: 1.96, length: 4.37, height: 1.66, radius: 0.35, cabin: [-1.11, 1.63], roof: [-0.72, 1.39] }
    };
    var colors = {
      white: [15527658, 16382448, 11910073],
      black: [2961719, 4738388, 1777188],
      gray: [6449520, 9015959, 4804182],
      silver: [10792884, 13622237, 7831434],
      blue: [2313336, 3895714, 1519445]
    };
    var trafficPlan2 = [
      { distance: 86, type: "hatch", color: "white", speed: 15.6 },
      { distance: 252, type: "sedan", color: "black", speed: 18.2 },
      { distance: 486, type: "crossover", color: "gray", speed: 16.8 },
      { distance: 829, type: "hatch", color: "silver", speed: 19.1 },
      { distance: 1360, type: "sedan", color: "blue", speed: 16.2 },
      { distance: 2970, type: "hatch", color: "gray", speed: 18.2 },
      { distance: 390, type: "sedan", color: "silver", speed: 19.2, direction: -1 },
      { distance: 1170, type: "hatch", color: "blue", speed: 17.1, direction: -1 },
      { distance: 1930, type: "crossover", color: "white", speed: 18.2, direction: -1 },
      { distance: 3100, type: "sedan", color: "gray", speed: 20.3, direction: -1 },
      { distance: 3790, type: "crossover", color: "black", speed: 18.1, direction: -1 }
    ];
    var trafficLane2 = (course2, s, direction = 1) => {
      const lane = course2.laneLayout(s);
      return (direction < 0 ? lane.reverse : lane.forward) * course2.crossSection(s);
    };
    function trafficPlacement(model) {
      const axle = model.length * 0.305, offset = model.width * 0.5 - 0.14;
      return {
        origin: [0, 0, 0],
        yaw: 0,
        scale: [1, 1, 1],
        pipes: [],
        wheelOffsets: [offset, offset],
        axles: [[0, model.radius, -axle], [0, model.radius, axle]]
      };
    }
    function makeCivilian(K, materials, name, model, color) {
      const m = mesh();
      const { width, length: length3, height, radius, cabin: [frontGlass, rearGlass], roof: [frontRoof, rearRoof] } = model;
      const w = width * 0.5, z = length3 * 0.5, shoulder = height * 0.58;
      const bumper = 0.27;
      m.box([-w * 0.91, bumper, -z + 0.13], [w * 0.91, shoulder - 0.1, z - 0.13], "red-dark");
      m.box([-w * 0.93, shoulder - 0.1, -z + 0.21], [w * 0.93, shoulder, z - 0.22], "red");
      m.box([-w * 0.83, shoulder, -z + 0.32], [w * 0.83, shoulder + 0.055, frontGlass], "red-top");
      m.box([-w * 0.85, shoulder, rearGlass], [w * 0.85, shoulder + 0.048, z - 0.17], "red");
      m.box([-w * 0.72, shoulder + 0.014, frontGlass], [w * 0.72, height - 0.17, rearGlass], "cabin-dark");
      m.box([-w * 0.76, height - 0.1, frontRoof], [w * 0.76, height, rearRoof], "red-top");
      for (const side of [-1, 1]) {
        const x = side * w * 0.77;
        for (const [lo, hi] of [[frontGlass + 0.045, frontRoof + 0.32], [frontRoof + 0.39, rearGlass - 0.08]]) {
          m.box([x - 0.028, shoulder + 0.063, lo], [x + 0.028, height - 0.15, hi], "mirror-glass");
        }
        m.box([x - 0.052, shoulder + 0.018, frontRoof + 0.3], [x + 0.052, height - 0.07, frontRoof + 0.39], "red-dark");
        m.box([x - 0.07, shoulder + 0.012, rearGlass - 0.09], [x + 0.07, height - 0.1, rearGlass], "red");
      }
      for (let row = 0; row < 4; row++) {
        const a = row / 4, b = (row + 1) / 4;
        const y = shoulder + 0.038 + a * (height - shoulder - 0.12);
        const top2 = shoulder + 0.038 + b * (height - shoulder - 0.12);
        const near = frontGlass + (frontRoof - frontGlass) * a;
        const far = rearGlass + (rearRoof - rearGlass) * a;
        m.box([-w * 0.72, y, near - 0.04], [w * 0.72, top2, near + 0.047], "mirror-glass");
        m.box([-w * 0.72, y, far - 0.041], [w * 0.72, top2, far + 0.045], "mirror-glass");
        for (const side of [-1, 1]) {
          const edge = side * w * 0.735;
          m.box([edge - 0.048, y, near - 0.065], [edge + 0.048, top2, near + 0.094], "red");
          m.box([edge - 0.057, y, far - 0.083], [edge + 0.057, top2, far + 0.104], "red");
        }
      }
      for (const side of [-1, 1]) {
        const x = side * w;
        m.box([x * 0.965 - 0.031, shoulder - 0.145, -z * 0.23], [x * 0.965 + 0.031, shoulder - 0.108, -z * 0.04], "gasket");
        m.box([x - 0.13, shoulder + 0.02, frontGlass + 0.3], [x + 0.1, shoulder + 0.11, frontGlass + 0.48], "red-dark");
        for (const depth of [-1, 1]) {
          const lampZ = depth * (z - 0.16), x2 = side * w * 0.66;
          m.box(
            [x2 - 0.18, shoulder - 0.16, lampZ - 0.075],
            [x2 + 0.18, shoulder - 0.052, lampZ + 0.075],
            depth < 0 ? "headlamp" : "tail-lamp"
          );
        }
      }
      for (const depth of [-1, 1]) {
        const lip = depth * (z - 0.07);
        m.box([-w * 0.86, bumper - 8e-3, lip - 0.072], [w * 0.86, bumper + 0.1, lip + 0.072], "gasket");
        m.box([-0.21, bumper + 0.102, lip - 0.041], [0.21, bumper + 0.174, lip + 0.043], "white");
      }
      const cell = 0.063, span = Math.ceil(radius * 2 / cell), tire = grid([5, span, span]);
      for (let x = 0; x < 5; x++) for (let i = 0; i < span; i++) for (let j = 0; j < span; j++) {
        const radial = Math.hypot(i + 0.5 - span / 2, j + 0.5 - span / 2);
        if (radial > radius / cell) continue;
        const hub = x >= 1 && x <= 3 && radial < radius / cell * 0.66;
        tire.fill([x, i, j], [x + 1, i + 1, j + 1], hub ? "wheel:rim" : "wheel:tread");
      }
      for (const x of [-(w - 0.14), w - 0.14]) for (const z2 of [-length3 * 0.305, length3 * 0.305]) {
        skin(m, tire, cell, [x - 2.5 * cell, radius - span * cell / 2, z2 - span * cell / 2]);
      }
      const [body, top, shadow] = colors[color];
      return m.make(K, name, {
        ...materials,
        red: { color: body },
        "red-top": { color: top },
        "red-dark": { color: shadow },
        "wheel:rim": materials.rim,
        "wheel:tread": materials.tread
      });
    }
    module.exports = { models: models2, trafficPlan: trafficPlan2, trafficLane: trafficLane2, trafficPlacement, makeCivilian };
  }
});

// scene-kit/player/camera.js
var FRAMED = 3 / 2;
var TILT_LIMIT = 86 * Math.PI / 180;
function viewFrom(header, yaw, pitch, zoom) {
  const distance = header.camDist / zoom, back = [Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)], level = Math.hypot(back[0], back[2]), right = [back[2] / level, 0, -back[0] / level], up = [back[1] * right[2] - back[2] * right[1], back[2] * right[0] - back[0] * right[2], back[0] * right[1] - back[1] * right[0]], [x, y, z] = header.camTarget;
  return { eye: [x + distance * back[0], y + distance * back[1], z + distance * back[2]], right, up, back, distance };
}

// scene-kit/scenes/coastal-race/sprint-effects.mjs
var maxParticles = 420;
var clamp01 = (value) => Math.max(0, Math.min(1, value));
function createRaceEffects(carCount) {
  const particles = [];
  let marks = [];
  let lastTime;
  let sequence = 0;
  let speedEffect = 0, boostEffect = 0;
  function emit(x, y, z, kind, vx, vy, vz, size, life, yaw = 0, shape = 0.65) {
    if (particles.length === maxParticles) particles.shift();
    particles.push({ x, y, z, kind, vx, vy, vz, size, life, yaw, shape, age: 0 });
  }
  function sparks(point, car, strength, count) {
    for (let i = 0; i < count; i++) {
      const spread = Math.sin(++sequence * 2.42);
      const kick = 1.7 + strength * 2.6 + Math.abs(spread) * 1.7;
      const vx = (car.vx ?? 0) * 0.28 + point.nx * kick - point.nz * spread * 1.6;
      const vz = (car.vz ?? 0) * 0.28 + point.nz * kick + point.nx * spread * 1.6;
      emit(
        point.x,
        0.31 + spread * 0.09,
        point.z,
        3,
        vx,
        0.65 + Math.abs(spread) * (1.28 + 2.3 * strength),
        vz,
        0.023 + strength * 0.015,
        0.14 + Math.abs(spread) * 0.17,
        Math.atan2(vx, vz),
        0.86 + strength * 0.78
      );
    }
  }
  function update(time, camera, cars) {
    const dt = Math.min(0.05, Math.max(0, time - (lastTime ?? time)));
    lastTime = time;
    const response = 1 - Math.exp(-dt * 9);
    speedEffect += (clamp01((cars[0].speed - 18) / 25) - speedEffect) * response;
    boostEffect += (Number(Boolean(cars[0].boosting)) - boostEffect) * response;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.life || p.kind === 3 && p.y < 0.02) {
        particles.splice(i, 1);
        continue;
      }
      const drag = p.kind === 3 ? 1 : Math.exp(-dt * (p.kind === 6 ? 1.85 : 3.4));
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.vx *= drag;
      p.vz *= drag;
      if (p.kind === 3) p.vy -= dt * 7.4;
    }
    cars.forEach((car, i) => {
      const history = marks[i] ??= { smoke: 0, hit: 0, boost: false, jet: 0, sparkDelay: 0, rearContact: [] };
      const original = camera.raceCars[i];
      const s = Math.sin(car.yaw), c = Math.cos(car.yaw);
      const ax = original.rearAxle;
      const rear = ax ? Math.hypot(ax[0] - original.origin[0], ax[2] - original.origin[2]) : 1.25;
      const track = ax?.[3] ?? 0.91;
      const lateral = car.lateral ?? car.lane ?? 0;
      const side = Math.sign(lateral);
      const along = car.vx ?? 0, forward = car.vz ?? 0;
      const puffChance = car.speed > 6 ? clamp01(((car.slip ?? 0) - 0.13) * 4 + (car.drift ?? 0) * 0.86) : 0;
      const shoulder = car.speed > 8 && Math.abs(lateral) + track > (car.shoulderStart ?? 5.1);
      const wheels = [-1, 1].map((side2) => [car.x + c * side2 * track + s * rear, car.z - s * side2 * track + c * rear]);
      if (puffChance > 0.31 && !shoulder) {
        wheels.forEach(([x, z], index) => {
          const old = history.rearContact[index];
          if (!old) return;
          const dx = x - old[0], dz = z - old[1], distance = Math.hypot(dx, dz);
          if (distance < 0.032 || distance > 3) return;
          const width = 0.092, halfLength = 0.016 + distance * 0.5;
          emit(x - dx * 0.5, 0.014, z - dz * 0.5, 4, 0, 0, 0, width, 1.35, Math.atan2(dx, dz), halfLength / width);
        });
        history.rearContact = wheels;
      } else {
        history.rearContact = [];
      }
      history.smoke -= dt;
      if ((puffChance > 0.17 || shoulder) && history.smoke <= 0) {
        for (const [index, [x, z]] of wheels.entries()) {
          if (shoulder && index * 2 - 1 !== side) continue;
          const grit = Math.sin(++sequence * 9.17);
          emit(
            x,
            0.11,
            z,
            shoulder ? 2 : 5,
            along * 0.09 + s * 0.58 + grit * 0.72,
            0.34 + Math.abs(grit) * 0.24,
            forward * 0.09 + c * 0.58,
            0.079 + Math.abs(grit) * 0.062,
            shoulder ? 0.79 : 0.64
          );
          if (Math.abs(grit) > 0.38) emit(
            x + grit * 0.13,
            0.16,
            z + 0.046,
            shoulder ? 2 : 5,
            along * 0.12 + grit * 0.85,
            0.64,
            forward * 0.12,
            0.07,
            shoulder ? 0.62 : 0.52
          );
        }
        history.smoke = shoulder ? 0.059 : Math.max(0.034, 0.076 - puffChance * 0.031);
      }
      if (car.hit > history.hit && car.hitContact) {
        const strength = car.hitStrength ?? 0;
        sparks(car.hitContact, car, strength, 4 + Math.round(strength * 8));
        history.sparkDelay = 0.07;
      }
      history.sparkDelay = Math.max(0, history.sparkDelay - dt);
      if (car.scrapeContact && (car.scrape ?? 0) > 0.24 && car.speed > 6 && history.sparkDelay === 0) {
        const point = car.scrapeContact;
        if (Math.hypot(point.x - car.x, point.z - car.z) < 3.1) {
          sparks(point, car, car.scrape * 0.62, 1 + Math.round(car.scrape * 3));
          history.sparkDelay = 0.05;
        }
      }
      if (car.boosting && !history.boost) {
        for (const pipe of camera.exhaust.slice(i * 4, i * 4 + 4)) {
          const [px, py, pz] = pipe.origin;
          const a = car.yaw - original.yaw, dx = px - original.origin[0], dz = pz - original.origin[2];
          emit(
            car.x + dx * Math.cos(a) + dz * Math.sin(a) + s * 0.14,
            py,
            car.z + dz * Math.cos(a) - dx * Math.sin(a) + c * 0.14,
            1,
            s * 1.75,
            0.18,
            c * 1.75,
            0.064,
            0.15
          );
        }
      }
      history.jet = Math.max(0, history.jet - dt);
      if (car.boosting && history.jet === 0) {
        for (const pipe of camera.exhaust.slice(i * 4, i * 4 + 4).filter((_, index) => index % 2 === 0)) {
          const [px, py, pz] = pipe.origin;
          const a = car.yaw - original.yaw, dx = px - original.origin[0], dz = pz - original.origin[2];
          const eddy = Math.sin(++sequence * 4.237);
          emit(
            car.x + dx * Math.cos(a) + dz * Math.sin(a) + s * 0.33,
            py + 0.013,
            car.z + dz * Math.cos(a) - dx * Math.sin(a) + c * 0.33,
            6,
            along * 0.84 + s * 2.7 + c * eddy * 0.48,
            0.14 + Math.abs(eddy) * 0.28,
            forward * 0.84 + c * 2.7 - s * eddy * 0.48,
            0.072 + Math.abs(eddy) * 0.035,
            0.46 + Math.abs(eddy) * 0.18,
            car.yaw + eddy * 0.21,
            0.68 + Math.abs(eddy) * 0.28
          );
        }
        history.jet = 0.04;
      }
      history.hit = car.hit;
      history.boost = car.boosting;
    });
  }
  return {
    update,
    particles,
    post(time, blur2) {
      return [speedEffect, boostEffect, time, Number(blur2)];
    },
    reset() {
      particles.length = 0;
      marks = Array(carCount);
      lastTime = void 0;
      speedEffect = 0;
      boostEffect = 0;
      sequence = 0;
    },
    capacity: maxParticles
  };
}

// scene-kit/scenes/coastal-race/viewer-gpu.mjs
var raceFar = "1200.0";
var raceNear = ".12";
var carSlots = 15;
var lampSlots = 8;
var nightOffset = 36 + carSlots * 16;
var shader = `
struct CarPose { original: vec4f, current: vec4f, drive: vec4f, suspension: vec4f };
struct View {
  right: vec4f, up: vec4f, back: vec4f, eye: vec4f,
  sun: vec4f, across: vec4f, vertical: vec4f, fillLight: vec4f,
  race: vec4f, cars: array<CarPose,${carSlots}>, night: vec4f, street: array<vec4f,${lampSlots}>,
};
@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var sunDepth: texture_depth_2d;
@group(0) @binding(2) var shadowSampler: sampler_comparison;

struct Vertex {
  @location(0) point: vec3f, @location(1) normal: vec3f, @location(2) paint: vec4f,
  @location(3) axle: vec4f,
};
struct Surface {
  @builtin(position) position: vec4f, @location(0) point: vec3f,
  @location(1) @interpolate(flat) normal: vec3f, @location(2) @interpolate(flat) paint: vec4f, @location(3) distance: f32,
  @location(4) @interpolate(flat) carCode: f32,
};

fn sunClip(point: vec3f) -> vec4f {
  let p=point-select(vec3f(0,0,-38),vec3f(view.race.y,0,view.race.z),view.race.x>.5);
  return vec4f(dot(p,view.across.xyz)/47, dot(p,view.vertical.xyz)/33,
               0.5-dot(p,view.sun.xyz)/155, 1);
}

@vertex fn shadow(vertex: Vertex) -> @builtin(position) vec4f {
  if(view.race.x>.5 && vertex.axle.w!=0) {
    if(vertex.axle.w>=17) { return sunClip(moveEnvironment(vertex).point); }
    return sunClip(moveCar(vertex).point);
  }
  return sunClip(vertex.point);
}

@vertex fn sky(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let points=array(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));
  return vec4f(points[index],1,1);
}
fn linear(rgb: vec3f) -> vec3f {
  let value=max(vec3f(0),rgb);
  return select(value/12.92,pow((value+0.055)/1.055,vec3f(2.4)),value>vec3f(.04045));
}

fn sunVisibility(point: vec3f, normal: vec3f, light: f32) -> f32 {
  if (light<=.02) { return 1; }
  let projected=sunClip(point+normal*.035);
  let uv=projected.xy*vec2f(.5,-.5)+.5;
  let border=max(abs(projected.x),abs(projected.y));
  if (border>=1 || projected.z<=0 || projected.z>=1) { return 1; }
  let size=vec2f(textureDimensions(sunDepth));
  let depth=projected.z-(.00020+.00024*(1-light));
  let blocker=textureLoad(sunDepth,vec2i(uv*size),0);
  let radius=clamp(.72+(depth-blocker)*155*.33,.72,3.6);
  let offsets=array(vec2f(.93,.34),vec2f(.22,.98),vec2f(-.71,.65),
    vec2f(-.93,-.34),vec2f(-.22,-.98),vec2f(.71,-.65));
  var shade=textureSampleCompareLevel(sunDepth,shadowSampler,uv,depth)*2;
  for(var i=0u;i<6u;i++){
    shade+=textureSampleCompareLevel(sunDepth,shadowSampler,uv+offsets[i]*radius/size,depth);
  }
  return mix(shade*.125,1,smoothstep(.90,1,border));
}

fn cirrusNoise(point: vec2f) -> f32 {
  let cell=floor(point);
  let f=fract(point);
  let weight=f*f*(vec2f(3)-2*f);
  return mix(mix(variation(cell),variation(cell+vec2f(1,0)),weight.x),
    mix(variation(cell+vec2f(0,1)),variation(cell+vec2f(1,1)),weight.x),weight.y);
}

fn skyRadiance(ray: vec3f) -> vec3f {
  let altitude=max(0,ray.y);
  let horizon=exp(-altitude*12);
  var sky=mix(vec3f(.18,.634,.944),vec3f(.66,.90,.99),horizon);
  let towardSun=max(0,dot(ray,view.sun.xyz));
  if(view.race.x>.5){
    if(view.night.x>.5){
      let horizonGlow=exp(-altitude*6.5);
      let navy=mix(vec3f(.006,.014,.047),vec3f(.025,.055,.098),horizonGlow);
      let dome=vec2f(atan2(ray.z,ray.x)*83,altitude*143);
      let cell=floor(dome);
      let sparkle=variation(cell);
      let starEdge=length(fract(dome)-vec2f(.5));
      let stars=step(.975,sparkle)*(1-smoothstep(.04,.17,starEdge))*smoothstep(.045,.22,altitude);
      let moon=normalize(vec3f(.20,.155,-.955));
      let disk=smoothstep(.99932,.99958,dot(ray,moon));
      let shade=smoothstep(.99928,.99963,dot(ray,normalize(moon+vec3f(.012,.006,-.005))));
      let lunar=pow(max(0,dot(ray,moon)),325.0)*.065+disk*(.68+shade*.82);
      let clock=view.fillLight.w-floor(view.fillLight.w/53)*53;
      let phase=clamp((clock-19)/1.7,0,1);
      let streakTarget=normalize(vec3f(.23+phase*.38,.31-phase*.10,-.94));
      let ribbon=normalize(vec3f(.35,-.10,.06));
      let streak=ray-streakTarget;
      let trail=clamp(-dot(streak,ribbon),0,.095);
      let comet=(1-smoothstep(.0007,.0031,length(streak+ribbon*trail)))*
        (1-trail/.095)*smoothstep(19,19.15,clock)*(1-smoothstep(20.3,20.7,clock));
      let phaseSeed=variation(cell+vec2f(51.2,16.7));
      let rateSeed=variation(cell+vec2f(9.7,82.1));
      let twinkle=.66+.25*sin(view.fillLight.w*mix(.48,2.2,rateSeed)+phaseSeed*6.2832);
      return navy+vec3f(.64,.75,1)*stars*twinkle*.62+
        vec3f(1,.93,.77)*lunar+vec3f(.66,.81,1)*comet;
    }
    let upper=smoothstep(.06,.72,altitude);
    let blue=mix(vec3f(.25,.68,.933),vec3f(.13,.47,.81),upper);
    let seaHaze=exp(-altitude*14.5);
    sky=mix(blue,vec3f(.71,.88,.96),seaHaze);
    if(altitude>.045 && altitude<.70) {
      let wind=view.fillLight.w*.007;
      let plane=ray.xz/max(.08,altitude);
      let along=vec2f(plane.x*.85+plane.y*.30,plane.y*.92-plane.x*.32);
      let uv=along*vec2f(1.45,6.5)+vec2f(wind,.17);
      let base=cirrusNoise(uv);
      let fiber=cirrusNoise(uv*vec2f(2.4,1.7)+vec2f(.83,3.1));
      let cover=smoothstep(.52,.82,base*.77+fiber*.23);
      let altitudeFade=smoothstep(.045,.16,altitude)*(1-smoothstep(.42,.70,altitude));
      sky=mix(sky,vec3f(.89,.96,1),cover*altitudeFade*.56);
    }
    let sunlight=vec3f(1,.88,.68)*(pow(towardSun,10)*.135+pow(towardSun,72)*.21+
      pow(towardSun,490)*.54);
    let disk=smoothstep(.999928,.999957,towardSun);
    return linear(sky)+sunlight+vec3f(8,6,3.8)*disk;
  }
  let bloom=pow(towardSun,5)*.29+pow(towardSun,32)*.28+pow(towardSun,290)*.76;
  let disk=smoothstep(.999928,.999957,towardSun);
  let air=vec3f(1,.82,.53)*bloom;
  return linear(sky)+air+vec3f(8,6,3.8)*disk;
}

@fragment fn skyColor(@builtin(position) p: vec4f) -> @location(0) vec4f {
  if (view.vertical.w>.5) { return vec4f(.037,.039,.043,1); }
  let screen=vec2f(p.x/view.across.w*2-1,1-p.y/view.sun.w*2);
  let ray=normalize(-view.back.xyz+view.right.xyz*screen.x/view.right.w+
    view.up.xyz*screen.y/view.up.w);
  return vec4f(skyRadiance(ray),1);
}

fn project(point: vec3f, normal: vec3f, paint: vec4f) -> Surface {
  let p=point-view.eye.xyz;
  let distance=-dot(p,view.back.xyz);
  var z=select(distance*1.000501-.1000501,(distance-.1)/199.9,view.back.w>.5);
  if(view.race.x>.5){
    z=select(${raceNear}*(${raceFar}-distance)/(${raceFar}-${raceNear}),
      (${raceFar}-distance)/(${raceFar}-${raceNear}),view.back.w>.5);
  }
  return Surface(vec4f(dot(p,view.right.xyz)*view.right.w,
    dot(p,view.up.xyz)*view.up.w,z,
    select(distance,1,view.back.w>.5)),
    point,normal,paint,distance,0);
}

@vertex fn surface(vertex: Vertex) -> Surface {
  if(view.race.x>.5 && vertex.axle.w!=0) {
    if(vertex.axle.w>=17) {
      let moved=moveEnvironment(vertex);
      return project(moved.point,moved.normal,vertex.paint);
    }
    let moved=moveCar(vertex);
    var result=project(moved.point,moved.normal,vertex.paint);
    let index=abs(vertex.axle.w);
    let original=view.cars[u32(index)-1u].original;
    result.carCode=select(-index,index,turnY(vertex.point-original.xyz,-original.w).x>=0);
    return result;
  }
  if (vertex.axle.w==0 || view.vertical.w>.5) {
    return project(vertex.point,vertex.normal,vertex.paint);
  }
  let yaw=vertex.axle.w-8;
  let axis=vec3f(cos(yaw),0,-sin(yaw));
  let phase=-view.fillLight.w*3.4-.25*sin(view.fillLight.w*2.1);
  let delta=vertex.point-vertex.axle.xyz;
  let point=vertex.axle.xyz+rotateAxle(delta,axis,phase);
  return project(point,rotateAxle(vertex.normal,axis,phase),vertex.paint);
}

fn variation(location: vec2f) -> f32 {
  return fract(sin(dot(location,vec2f(12.9898,78.233)))*43758.5453);
}

fn moveEnvironment(vertex: Vertex) -> Vertex {
  let point=vertex.point;
  let motion=vertex.axle;
  var moved=vertex;
  let t=view.fillLight.w;
  if(motion.w==17){
    let offset=turnY(point-vec3f(motion.x,0,motion.y),-motion.z);
    let arm=max(0,offset.x);
    let seed=variation(motion.xy);
    let flutter=sin(t*mix(5.4,7.5,seed)-arm*10+seed*6.28)+.26*sin(t*11-arm*17+seed*3);
    moved.point=point+turnY(vec3f(0,flutter*arm*.14,flutter*arm*.25),motion.z);
    return moved;
  }
  if(motion.w==18){
    let arm=smoothstep(.43,2.15,length((point-motion.xyz).xz));
    let seed=variation(motion.xz);
    let wind=.040+.034*sin(t*.73+motion.z*.13);
    let gust=sin(t*mix(1.14,2.37,seed)+seed*6.28)*mix(.046,.080,seed);
    let flutter=sin(t*mix(2.5,3.7,seed)+seed*11.0)*.022;
    let bend=wind+gust+flutter;
    moved.point=point+vec3f(bend,-abs(bend)*.34,wind*.63+gust*.37)*arm;
    return moved;
  }
  if(motion.w==21){
    let wave=sin(t*1.31+point.z*.198+motion.z);
    moved.point=point+vec3f(.29*wave,0,0);
    return moved;
  }
  if(motion.w==22){
    let drift=sin(t*mix(.039,.077,fract(abs(motion.z)))+motion.z);
    moved.point=point+vec3f(motion.x*drift,0,motion.y*drift);
    return moved;
  }
  if(motion.w==26){
    let seed=variation(motion.xz);
    let phase=t*(1.5+seed*2.3)+seed*18;
    moved.point=point+vec3f(sin(phase)*.33,sin(phase*1.8)*.18,cos(phase*.82)*.29);
    return moved;
  }
  let fast=motion.w==20;
  let cruise=motion.w==19;
  let seed=variation(motion.xy);
  let range=select(select(vec2f(2.2,2.6),vec2f(2.6,8.7),fast),vec2f(14,34),cruise)*mix(.73,1.19,seed);
  let start=(seed-.5)*select(select(1.68,1.42,fast),.92,cruise);
  let rate=select(select(.21,.65,fast),.016,cruise)*mix(.61,1.42,seed);
  let phase=t*rate+start;
  let wave=vec2f(sin(phase),cos(phase));
  let drift=turnY(vec3f(range.x*(cos(start)-wave.y),0,range.y*(sin(start)-wave.x)),motion.z);
  let heading=normalize(vec2f(range.y*wave.y,-range.x*wave.x));
  let center=vec3f(motion.x,0,motion.y);
  let bob=select(0.0,sin(t*mix(1.8,3.4,seed)+seed*6.28)*.037,fast&&vertex.paint.w!=23);
  moved.point=center+turnBy(point-center,heading)+drift+vec3f(0,bob,0);
  moved.normal=turnBy(vertex.normal,heading);
  return moved;
}

fn rotateAxle(p: vec3f, axis: vec3f, angle: f32) -> vec3f {
  let c=cos(angle);
  return p*c+cross(axis,p)*sin(angle)+axis*dot(p,axis)*(1-c);
}

fn turnY(p: vec3f, angle: f32) -> vec3f {
  return turnBy(p,vec2f(cos(angle),sin(angle)));
}

fn turnBy(p: vec3f, basis: vec2f) -> vec3f {
  return vec3f(p.x*basis.x+p.z*basis.y,p.y,p.z*basis.x-p.x*basis.y);
}

fn moveCar(vertex: Vertex) -> Vertex {
  let car=view.cars[u32(abs(vertex.axle.w))-1u];
  let original=car.original.xyz;
  let heading=car.original.w;
  let turn=car.current.w-heading;
  var point=vertex.point;
  var normal=vertex.normal;
  if(vertex.axle.w<0) {
    let axle=vec3f(cos(heading),0,-sin(heading));
    let forward=turnY(vertex.axle.xyz-original,-heading).z<0;
    let steer=select(0,car.drive.y,forward);
    point=vertex.axle.xyz+turnY(rotateAxle(point-vertex.axle.xyz,axle,car.drive.x),steer);
    normal=turnY(rotateAxle(normal,axle,car.drive.x),steer);
  }else{
    let center=vec3f(0,.34,0);
    let angle=car.suspension.xy;
    let local=turnY(point-original,-heading)-center;
    let n=turnY(normal,-heading);
    let rollAxis=vec3f(0,0,1);
    let pitchAxis=vec3f(1,0,0);
    point=original+turnY(center+rotateAxle(rotateAxle(local,rollAxis,angle.x),pitchAxis,angle.y),heading);
    normal=turnY(rotateAxle(rotateAxle(n,rollAxis,angle.x),pitchAxis,angle.y),heading);
  }
  return Vertex(car.current.xyz+turnY(point-original,turn),turnY(normal,turn),vertex.paint,vertex.axle);
}

@vertex fn exhaust(@builtin(vertex_index) index: u32, @location(0) puff: vec4f,
                  @location(1) appearance: vec4f) -> Surface {
  let corners=array(vec3f(-1,-1,-1),vec3f(1,-1,-1),vec3f(1,1,-1),vec3f(-1,1,-1),
    vec3f(-1,-1,1),vec3f(1,-1,1),vec3f(1,1,1),vec3f(-1,1,1));
  let indices=array(0u,3u,2u,0u,2u,1u,4u,5u,6u,4u,6u,7u,0u,1u,5u,0u,5u,4u,
    3u,7u,6u,3u,6u,2u,0u,4u,7u,0u,7u,3u,1u,2u,6u,1u,6u,5u);
  let normals=array(vec3f(0,0,-1),vec3f(0,0,1),vec3f(0,-1,0),
    vec3f(0,1,0),vec3f(-1,0,0),vec3f(1,0,0));
  var aspect=vec3f(1,.81,1.16);
  if(appearance.y==1){ aspect=vec3f(1,.66,1.8); }
  if(appearance.y==3){ aspect=vec3f(.39,.40,1.8+appearance.z*1.8); }
  if(appearance.y==4){ aspect=vec3f(.54,.058,appearance.z); }
  if(appearance.y==6){ aspect=vec3f(.84,.58,1.34+appearance.z*.32); }
  let local=turnY(corners[indices[index]]*aspect,appearance.w);
  return project(puff.xyz+local*puff.w,normals[index/6],vec4f(appearance.xyz,22));
}

fn patchTone(point: vec2f, footprint: vec2f) -> f32 {
  let cell=floor(point);
  let fade=1-smoothstep(.25,.95,max(footprint.x,footprint.y));
  return (fract(52.9829189*fract(dot(cell,vec2f(.06711056,.00583715))))-.5)*fade;
}

fn curveCap(value: f32, maximum: f32) -> f32 {
  if(view.race.x<.5) { return clamp(value,0,maximum); }
  let radius=.27;
  let t=(value-maximum+radius)/(2*radius);
  if(t<=0) { return max(0,value); }
  if(t>=1) { return maximum; }
  return maximum-radius+radius*t*(2-t);
}

@fragment fn color(input: Surface) -> @location(0) vec4f {
  let n=normalize(input.normal);
  let style=input.paint.w;
  let surfaceFootprint=fwidth(input.point);
  if (style==22) {
    let sun=max(0,dot(n,view.sun.xyz));
    if(input.paint.y==1){
      return vec4f(mix(vec3f(.31,.94,2.4),vec3f(2.9,3.5,4.0),input.paint.z),input.paint.x);
    }
    if(input.paint.y==2){ return vec4f(linear(mix(vec3f(.62,.46,.29),vec3f(.91,.76,.54),sun)),input.paint.x); }
    if(input.paint.y==3){ return vec4f(vec3f(2.5,.97,.21),input.paint.x); }
    if(input.paint.y==4){ return vec4f(linear(vec3f(.32,.26,.23)),input.paint.x); }
    if(input.paint.y==5){ return vec4f(linear(mix(vec3f(.61,.64,.67),vec3f(.92,.91,.84),sun)),input.paint.x); }
    if(input.paint.y==6){
      let steam=mix(vec3f(.44,.55,.67),vec3f(.73,.81,.89),sun);
      return vec4f(linear(steam)*select(1.0,.28,view.night.x>.5)+vec3f(.012,.031,.074),input.paint.x);
    }
    return vec4f(linear(mix(vec3f(.57,.61,.65),vec3f(.83,.80,.74),sun)),input.paint.x);
  }
  let ground=input.point.xz;
  let footprint=surfaceFootprint.xz;
  let light=max(0,dot(n,view.sun.xyz));
  let fill=max(0,dot(n,view.fillLight.xyz));
  var visibility=1.0;
  if (style!=6 && style!=20) {
    visibility=sunVisibility(input.point,n,light);
  }
  var bend=6*(1-cos(curveCap((-ground.y-21)/24,2.6)))-
    24*(1-cos(curveCap((-ground.y-77)/42,1.56)))-
    8*(1-cos(curveCap((ground.y-16)/29,1.62)))-31*(1-cos(curveCap((ground.y-52)/47,1.55)));
  if(view.race.x>.5) {
    let past=ground.y>0;
    let t=clamp((abs(ground.y)-select(469.0,228.0,past))/89,0,1);
    bend+=select(-35.0,-21.0,past)*t*t*(3-2*t);
  }
  let lateral=ground.x-bend;
  var pigment=input.paint.rgb;
  if (style==1) {
    let aggregate=patchTone(ground*vec2f(5.5,6.8),footprint*vec2f(5.5,6.8));
    let roadBed=patchTone(vec2f(lateral,-ground.y)*vec2f(1.36,.54),footprint*vec2f(1.36,.54));
    let repairs=patchTone(vec2f(lateral+.42,-ground.y+.97)*vec2f(2.12,.92),footprint*vec2f(2.12,.92));
    let roadside=select(smoothstep(4.15,5.48,abs(lateral)),.27,view.race.x>.5);
    pigment=mix(vec3f(.997,.862,.632),vec3f(.976,.818,.576),roadside*.69);
    pigment=pigment+roadBed*vec3f(.085,.094,.097)+repairs*.028+aggregate*.017;
  }
  let facing=normalize(view.eye.xyz-input.point);
  let slope=max(0,n.y);
  let sheen=1-clamp(dot(n,facing),0,1);
  let highlight=max(0,dot(n,normalize(view.sun.xyz+facing)));
  let skyBounce=vec3f(.20,.28,.43)*(.36+.64*slope);
  let groundBounce=vec3f(.25,.164,.099)*(1-slope*.79);
  let indirect=vec3f(.083,.087,.095)+skyBounce+groundBounce+
    vec3f(.14,.16,.21)*fill;
  let sunlight=vec3f(1.09,.95,.74)*light*visibility;
  let exposure=pow(indirect+sunlight,vec3f(.455));
  var rgb=pigment*exposure;
  var radiance=vec3f(0);
  var alpha=1.0;
  var drive=vec4f(0);
  let carId=u32(abs(input.carCode));
  if(carId>0) { drive=view.cars[carId-1u].drive; }
  let lampsOn=carId!=1u || view.race.w>.5;
  if(view.race.x>.5 && view.night.x>.5 && input.distance<106 &&
    style!=2 && style!=6 && style!=25 && style!=26){
    for(var i=0u;i<${carSlots}u;i++){
      let running=select(0.0,1.0,i!=0u || view.race.w>.5);
      let car=view.cars[i].current;
      let delta=input.point-car.xyz;
      if(dot(delta.xz,delta.xz)>1900.0){ continue; }
      let local=turnY(delta,-car.w);
      let behind=local.z-1.67;
      if(behind>0 && behind<7.4 && slope>.02){
        let brake=max(0,view.cars[i].drive.z);
        let tint=(1-smoothstep(.1,7.4,behind))*
          (1-smoothstep(.35,1.85,abs(abs(local.x)-.68)))*slope;
        radiance+=vec3f(.20,.017,.008)*tint*(running*.63+brake*1.52);
      }
      if(running==0.0){ continue; }
      let ahead=-local.z-1.92;
      if(ahead<=0 || ahead>=40.0){ continue; }
      let halfWidth=.54+ahead*.225;
      let twin=1-smoothstep(.29,1.0,abs(abs(local.x)-.68)/halfWidth);
      let beamHeight=.61-ahead*.018;
      let height=1-smoothstep(.25,1.16,abs(local.y-beamHeight)/(.56+ahead*.036));
      let falloff=smoothstep(.12,2.8,ahead)*(1-smoothstep(10.0,40.0,ahead));
      let toCar=normalize(vec3f(-delta.x,.65-delta.y,-delta.z));
      let face=max(slope*.66,max(0,dot(n,toCar)));
      radiance+=linear(pigment)*vec3f(1.33,1.24,1.08)*twin*height*falloff*face;
    }
  }else if(view.race.x>.5 && (style==1 || style==21) && input.distance<47){
    let shadowStrength=1-visibility*.78;
    for(var i=0u;i<4u;i++){
      if(i==0u && view.race.w<.5){ continue; }
      let car=view.cars[i].current;
      let local=turnY(input.point-car.xyz,-car.w);
      let ahead=-local.z-2.04;
      let beam=1-smoothstep(.14,.67,abs(abs(local.x)-.70)/max(.55,ahead*.42));
      let power=smoothstep(.10,1.0,ahead)*(1-smoothstep(2.2,13.0,ahead))*beam;
      radiance+=vec3f(.24,.20,.14)*power*shadowStrength;
    }
  }
  if (style==2) {
    let chop=patchTone(ground*vec2f(1.25,3.2),footprint*vec2f(1.25,3.2));
    let bands=patchTone(ground*vec2f(.48,1.8),footprint*vec2f(.48,1.8));
    let ripple=.74+.26*sin(ground.x*1.3+ground.y*.57-view.fillLight.w*2.8);
    let glint=smoothstep(.22,.44,max(chop,bands*.83)*ripple);
    let depth=smoothstep(12.2,39.0,lateral+bands*2.4);
    let reflection=pow(sheen,4);
    rgb=mix(vec3f(.14,.86,.85),vec3f(.025,.585,.94),depth);
    rgb=rgb+chop*vec3f(.10,.23,.21)+bands*vec3f(.078,.19,.17);
    rgb=mix(rgb,vec3f(.18,.71,.98),reflection*.37);
    alpha=mix(.37,.996,max(depth,smoothstep(.18,1,reflection)));
    let facet=normalize(vec3f(chop*.66+.093*sin(ground.y*1.8-view.fillLight.w*2),1,
      bands*.74+.08*sin(ground.x*.83+view.fillLight.w*1.8)));
    let reflected=reflect(-facing,facet);
    let sunPath=pow(max(0,dot(reflected,view.sun.xyz)),9)*.19+
      pow(max(0,dot(reflected,view.sun.xyz)),58)*.72;
    rgb*=.76+.24*visibility;
    radiance=(vec3f(.15,.31,.34)*glint*.54+vec3f(1,.92,.70)*sunPath*select(1,1.28,view.race.x>.5))*visibility;
    alpha=max(alpha,glint*.64);
  } else if (style==20) {
    let tile=patchTone(ground*vec2f(1.3,1.8),footprint*vec2f(1.3,1.8));
    let warp=sin(ground.x*2.1+sin(ground.y*1.8))*sin(ground.y*3.3-ground.x*.79);
    let caustic=smoothstep(.44,.96,abs(warp))*(1-smoothstep(.18,.62,max(footprint.x,footprint.y)));
    let depth=clamp((-input.point.y-1.45)*.35,0,1);
    rgb=pigment*(.61+.28*slope+tile*.42)+vec3f(.16,.31,.24)*caustic*(1-depth);
  } else if (style==21) {
    let paintGrain=patchTone(ground*vec2f(11,9),footprint*vec2f(11,9));
    rgb=pigment*(exposure+paintGrain*.024);
  } else if (style==19) {
    let grains=patchTone(ground*vec2f(8,13),footprint*vec2f(8,13));
    let swash=patchTone(ground*vec2f(1.9,3.8),footprint*vec2f(1.9,3.8));
    rgb=pigment*(exposure+grains*.045+swash*.043);
  } else if (style==12) {
    let strata=patchTone(input.point.xy*vec2f(2.7,8.2),surfaceFootprint.xy*vec2f(2.7,8.2));
    let grain=patchTone(input.point.zy*vec2f(5.8,6.2),surfaceFootprint.zy*vec2f(5.8,6.2));
    rgb=rgb+(strata*.043+grain*.028)*pigment;
    rgb=rgb+vec3f(.055,.064,.073)*fill+vec3f(.062,.037,.012)*light*visibility;
  } else if (style==13) {
    let leafGlow=.145*light*visibility+.078*fill;
    rgb=rgb+pigment*leafGlow+vec3f(.014,.027,.022)*(1-slope);
  } else if (style==14) {
    let barkGrain=patchTone(vec2f(ground.x+ground.y,input.point.y)*vec2f(11,7),footprint*5.0);
    rgb=rgb+pigment*barkGrain*.075+vec3f(.053,.026,.009)*light*visibility;
  } else if (style==15) {
    rgb=mix(rgb,pigment,.52)+vec3f(.065,.045,.018)*pow(highlight,12);
  } else if (style==3) {
    let reflection=pow(sheen,3);
    rgb=pigment*.77+vec3f(.48,.64,.80)*(.032+slope*.09+reflection*.31);
    alpha=.37+.46*reflection+.07*slope;
    radiance=vec3f(.30,.45,.58)*pow(highlight,32)*.15;
  } else if (style==4) {
    let panelLight=smoothstep(.34,1.51,input.point.y);
    let contour=pow(sheen,4);
    let localFill=select(0,.15*max(0,dot(n,normalize(view.up.xyz*.66+view.back.xyz*.65-view.right.xyz*.4))),view.vertical.w>.5);
    rgb=rgb+pigment*(.02+panelLight*.072+slope*.05+localFill);
    rgb=mix(rgb,vec3f(.52,.64,.83),contour*(.038+slope*.15));
    radiance=vec3f(.33,.26,.22)*pow(highlight,28)*visibility+
      vec3f(.11,.075,.061)*pow(highlight,8)*slope;
  } else if (style==5) {
    rgb=rgb+vec3f(.15,.19,.25)*slope*.30;
    radiance=vec3f(.28,.32,.39)*pow(highlight,18)*visibility;
  } else if (style==6) {
    let under=pigment*vec3f(.63,.77,.92);
    let side=pigment*vec3f(.76,.86,.99);
    let face=select(side,under,n.y<-.1);
    let sun=smoothstep(.01,.72,light);
    rgb=mix(face+vec3f(.072,.063,.042)*fill,pigment*vec3f(1.12,1.10,1.07),sun);
    if(view.race.x>.5){
      let skyBounce=smoothstep(-1.0,.46,n.y);
      let quiet=mix(vec3f(.80,.875,.97),vec3f(.875,.925,.99),skyBounce);
      let lit=vec3f(1.05,1.03,.996);
      let rim=pow(max(0,dot(-facing,view.sun.xyz)),8.0)*sun;
      rgb=pigment*mix(quiet,lit,sun*.78)+vec3f(.05,.044,.033)*rim;
    }
  } else if (style==7) {
    rgb=pigment*exposure;
  } else if (style==23 || style==24) {
    let t=view.fillLight.w;
    let pattern=sin(ground.y*5.3+ground.x*2.7-t*4.9);
    let surge=sin(t*1.31+ground.y*.198);
    alpha=select(.22+.68*smoothstep(-.62,.64,pattern),.2+.76*smoothstep(-.82,.54,surge),style==24)*max(0,n.y);
    rgb=mix(pigment,vec3f(.98,1,.98),.61);
  } else if (style==11) {
    let reflected=reflect(-facing,n);
    let skyWeight=smoothstep(-.08,.48,reflected.y);
    let horizon=1-smoothstep(0,.21,abs(reflected.y));
    let reflection=mix(vec3f(.38,.46,.53),vec3f(.62,.79,.94),skyWeight);
    rgb=reflection*pigment+vec3f(.22,.23,.24)*horizon;
    radiance=vec3f(.24,.28,.32)*pow(highlight,48);
  } else if (style==16) {
    let fresnel=pow(sheen,3);
    rgb=pigment*(.36+fresnel*.27);
    radiance=vec3f(.11,.14,.19)*pow(highlight,40);
    alpha=.12+.36*fresnel;
  } else if (style==17) {
    rgb=pigment*1.08;
    radiance=linear(pigment)*1.62+vec3f(.36,.081,.045);
    if(carId>0){
      let brake=max(0,drive.z);
      radiance=linear(pigment)*(.58+brake*2.25)+vec3f(.29,.041,.018)*brake;
      rgb=pigment*(.66+.47*brake);
      if(view.night.x>.5){
        let running=select(0.0,1.0,lampsOn);
        radiance=vec3f(1.48,.075,.033)*running+vec3f(2.95,.19,.063)*brake;
      }
    }
  } else if (style==18) {
    rgb=pigment;
    radiance=linear(pigment)*.58;
    if(carId>0){
      let on=select(0.0,abs(drive.w),input.carCode*drive.w>0);
      rgb=pigment*(.61+on*.44);
      radiance=linear(pigment)*(.07+on*2.3);
    }
  } else if (style==10) {
    rgb=pigment;
    radiance=linear(pigment)*1.95;
    if(carId>0 && !lampsOn){ rgb=pigment*.71; radiance=vec3f(0); }
  } else if (style==9) {
    let surfaceGrain=patchTone(ground*vec2f(44,31),footprint*vec2f(44,31));
    rgb=rgb*(1+surfaceGrain*.27);
  } else if (style==8) {
    rgb=mix(rgb,pigment,.43)+vec3f(.16,.15,.13)*pow(highlight,18);
    if(carId>0 && drive.z<0){ radiance+=linear(pigment)*1.65; }
  }
  if(view.race.x>.5){
    let distance=length(input.point-view.eye.xyz);
    if(view.night.x>.5){
      if(style==26){return vec4f(vec3f(.58,.36,.14),1);}
      if(style==27 || style==28){
        let glow=select(vec3f(1.0,.63,.30)*.92,vec3f(1.0,.79,.49)*.84,style==28);
        let fade=smoothstep(145.0,700.0,distance)*.72;
        return vec4f(mix(glow,vec3f(.035,.055,.09),fade),alpha);
      }
      if(style==25){
        let clock=view.fillLight.w+variation(floor(input.point.xz*.3))*22;
        let blink=1-.18*pow(max(0,sin(clock*.29)),82.0)*step(.73,variation(floor(input.point.xz*.1)));
        return vec4f(linear(pigment)*blink*1.7,alpha);
      }
      if(style==6){
        let cloudNight=linear(mix(vec3f(.20,.26,.40),vec3f(.38,.46,.60),max(0,n.y)))*
          (.70+max(0,dot(n,normalize(vec3f(.29,.215,-.955))))*.30);
        return vec4f(mix(cloudNight,skyRadiance(-facing),smoothstep(28,375,distance)*.73),alpha);
      }
      var pools=0.0;
      if(distance<105 && n.y>.01) {
        for(var i=0u;i<${lampSlots}u;i++){
          let lamp=view.street[i];
          let delta=input.point-lamp.xyz;
          let radius=1-smoothstep(1.25,8.4,length(delta.xz));
          let height=1-smoothstep(.75,4.8,abs(input.point.y));
          pools+=lamp.w*radius*radius*height;
        }
      }
      let ambient=linear(rgb)*vec3f(.15,.21,.34)+vec3f(.006,.010,.024);
      let street=linear(pigment)*vec3f(1.03,.68,.34)*min(pools,1.45)*max(.14,n.y);
      let nightFog=.86*smoothstep(70,565,distance);
      return vec4f(mix(ambient+street+radiance*.68,vec3f(.019,.035,.075),nightFog),alpha);
    }
    if(style==26){discard;}
    if(style==6){
      let air=.045+smoothstep(65.0,420.0,distance)*.54+
        smoothstep(.38,.92,sheen)*.10;
      return vec4f(mix(linear(rgb),skyRadiance(-facing),air),alpha);
    }
    let haze=.83*smoothstep(56.0,575.0,distance);
    let aerial=linear(vec3f(.56,.77,.89));
    var distant=mix(linear(rgb)+radiance,aerial,haze);
    if(distance>550.0){
      distant=mix(distant,skyRadiance(-facing),smoothstep(550.0,1090.0,distance));
    }
    return vec4f(distant,alpha);
  }
  let haze=smoothstep(34,145,input.distance);
  return vec4f(mix(linear(rgb)+radiance,linear(vec3f(.55,.77,.90)),haze*.73),alpha);
}
`;
var resolveShader = (race2) => `
@group(0) @binding(0) var sceneColor: texture_2d<f32>;
@group(0) @binding(1) var geometryDepth: texture_depth_2d;
@group(0) @binding(2) var<uniform> effect: vec4f;

@vertex fn fullscreen(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let corners=array(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));
  return vec4f(corners[index],0,1);
}

fn eyeDepth(pixel: vec2i) -> f32 {
  let limit=vec2i(textureDimensions(geometryDepth))-1;
  let d=textureLoad(geometryDepth,clamp(pixel,vec2i(0),limit),0);
  return ${race2 ? `(${raceNear}*${raceFar})/(${raceNear}+d*(${raceFar}-${raceNear}))` : ".1000501/(1.000501-d)"};
}

fn contactSide(pixel: vec2i, delta: vec2i, center: f32) -> f32 {
  let a=clamp(eyeDepth(pixel+delta)-center,-.65,.65);
  let b=clamp(eyeDepth(pixel-delta)-center,-.65,.65);
  let local=1-smoothstep(.24,.65,max(-a,-b));
  return smoothstep(.055,.22,-a-b)*local;
}

@fragment fn toneMap(@builtin(position) point: vec4f) -> @location(0) vec4f {
  let pixel=vec2i(point.xy);
  let center=eyeDepth(pixel);
  var contact=0.0;
  if (center<47) {
    let scale=i32(clamp(round(47/center),1,6));
    let occlusion=contactSide(pixel,vec2i(scale,scale),center)+
      contactSide(pixel,vec2i(-scale,scale),center);
    contact=occlusion*(1-smoothstep(25,47,center));
  }
  let size=vec2i(textureDimensions(sceneColor))-1;
  let frame=point.xy/vec2f(size+1);
  let edge=smoothstep(.28,.50,abs(frame.x-.50));
  let field=vec2f((frame.x-.50)*1.78,frame.y-.43);
  var base=textureLoad(sceneColor,pixel,0).rgb;
  if(effect.w>.5 && effect.x>.05 && edge>.01){
    let step=vec2i(round(field*edge*(effect.x*4+effect.y*2)));
    let inner=clamp(pixel-step,vec2i(0),size);
    let outer=clamp(pixel+step,vec2i(0),size);
    let nearWeight=1-smoothstep(.08,.26,abs(center-eyeDepth(inner))/max(1,center));
    let farWeight=1-smoothstep(.08,.26,abs(center-eyeDepth(outer))/max(1,center));
    let amount=edge*(effect.x*.17+effect.y*.10);
    base+=amount*((textureLoad(sceneColor,inner,0).rgb-base)*nearWeight+
      (textureLoad(sceneColor,outer,0).rgb-base)*farWeight);
  }
  let rgb0=base*(1-.20*contact);
  let offsets=array(vec2i(3,0),vec2i(-3,0),vec2i(0,3),vec2i(0,-3),
                    vec2i(5,5),vec2i(-5,5),vec2i(5,-5),vec2i(-5,-5));
  var halo=vec3f(0);
  for(var tap=0u;tap<8u;tap++){
    let sample=textureLoad(sceneColor,clamp(pixel+offsets[tap],vec2i(0),size),0).rgb;
    halo=halo+max(sample-vec3f(1.58),vec3f(0));
  }
  var rgb=rgb0+halo*.021;
  if(effect.x>.31 || effect.y>.02){
    let angle=atan2(field.y,field.x);
    let arc=(angle+3.14159)*13.0;
    let lane=floor(arc);
    let phase=fract(sin(lane*17.73)*1981.75);
    let cursor=fract(effect.z*(1.2+phase)+phase*7);
    let radius=length(field);
    let head=.29+cursor*.83;
    let dash=smoothstep(head-.154,head-.087,radius)*(1-smoothstep(head-.033,head,radius));
    let stripe=1-smoothstep(.023,.058,abs(fract(arc)-.5));
    let fade=smoothstep(0,.17,cursor)*(1-smoothstep(.73,1,cursor));
    let strength=smoothstep(.45,1,effect.x)*.082+effect.y*.27;
    rgb+=vec3f(.59,.85,1)*strength*edge*dash*stripe*fade*step(.36,phase)*smoothstep(.38,.58,frame.y);
  }
  let peak=max(rgb.r,max(rgb.g,rgb.b));
  let shoulder=max(peak-.83,0);
  let mapped=.83+.17*(1-exp(-shoulder/.17));
  let display=rgb*min(1,mapped/max(peak,.00001));
  let srgb=select(display*12.92,1.055*pow(display,vec3f(1.0/2.4))-.055,display>vec3f(.0031308));
  return vec4f(srgb,1);
}
`;
var length = (v) => Math.hypot(...v);
var unit = (v) => v.map((x) => x / length(v));
var cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
var puffsPerPipe = 6;
function fillExhaust(pipes, time, eye, instances, raceCars, cars, effects) {
  const puffs = [];
  const cycle = 1.28;
  for (let i = 0; i < pipes.length; i++) {
    let { origin: [x, y, z], direction: [dx, dz] } = pipes[i];
    const car = cars?.[Math.floor(i / 4)];
    if (car) {
      const original = raceCars[Math.floor(i / 4)];
      const a = car.yaw - original.yaw, c = Math.cos(a), s = Math.sin(a);
      const ox = x - original.origin[0], oz = z - original.origin[2];
      x = car.x + ox * c + oz * s;
      z = car.z + oz * c - ox * s;
      dx = Math.sin(car.yaw);
      dz = Math.cos(car.yaw);
    }
    for (let j = 0; j < puffsPerPipe; j++) {
      const phase = time + j * cycle / puffsPerPipe - i * 0.061 - Math.floor(i / 4) * 0.23;
      const age = (phase % cycle + cycle) % cycle / cycle;
      const lobe = Math.sin((i + 1) * 2.91 + (j + 1) * 6.39);
      const pedal = car?.load ?? 0;
      const travel = age * (0.62 + 0.2 * age + pedal * 0.53 + (car?.speed ?? 0) * 0.039);
      const sway = age * (0.09 * lobe + 0.12 * age);
      const px = x + dx * travel + dz * sway, pz = z + dz * travel - dx * sway;
      const py = y + 0.085 * age + 0.36 * age * age;
      const size = 0.024 + age * (0.083 + 0.028 * lobe);
      const strength = car?.boosting ? 0.34 : (car?.speed > 13 ? 0.49 : 0.74) + pedal * 0.21;
      const alpha = Math.min(1, age * 23) * (1 - age) ** 1.36 * (0.31 + 0.11 * lobe) * strength;
      const depth = (px - eye[0]) ** 2 + (py - eye[1]) ** 2 + (pz - eye[2]) ** 2;
      puffs.push({ depth, values: [px, py, pz, size, alpha, 0, 0, 0] });
    }
    if (car?.boosting) {
      const jitter = Math.sin(time * 96 + i * 2.31);
      for (let segment = 0; segment < 4; segment++) {
        const travel = 0.09 + segment * (0.141 + 0.022 * jitter);
        const px = x + dx * travel, pz = z + dz * travel;
        const py = y + segment * (5e-3 + jitter * 7e-3);
        const depth = (px - eye[0]) ** 2 + (py - eye[1]) ** 2 + (pz - eye[2]) ** 2;
        puffs.push({ depth, values: [px, py, pz, (0.082 + jitter * 9e-3) * (1 - segment * 0.16), 0.96 - segment * 0.17, 1, 1 - segment * 0.29, car.yaw] });
      }
    }
  }
  for (const p of effects ?? []) {
    const age = p.age / p.life;
    const ball = p.kind === 2 || p.kind === 5;
    const depth = (p.x - eye[0]) ** 2 + (p.y - eye[1]) ** 2 + (p.z - eye[2]) ** 2;
    const jet = p.kind === 6;
    const opacity = jet ? 0.32 * Math.min(1, age * 11) * (1 - age) ** 1.55 : (p.kind === 4 ? 0.31 : ball ? 0.57 : 0.95) * (1 - age) ** (ball ? 1.45 : 0.85);
    puffs.push({ depth, values: [
      p.x,
      p.y,
      p.z,
      p.size * (jet ? 1 + age * 2.6 : ball ? 1 + age * 1.55 : 1),
      opacity,
      p.kind,
      p.shape,
      p.yaw
    ] });
  }
  puffs.sort((a, b) => b.depth - a.depth);
  puffs.forEach(({ values }, i) => instances.set(values, i * 8));
  return puffs.length;
}
async function createSceneRenderer(device2, bytes, { width, height, format, studio = false, race: race2 = false }) {
  const headerSize = 24;
  const stride = 56;
  const signature = race2 ? 1129468467 : 1129469491;
  const chunks = /* @__PURE__ */ new Map();
  function addSection(key, bytes2) {
    const header = new DataView(bytes2);
    if (header.byteLength < headerSize || header.getUint32(0) !== signature) throw new Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438");
    const count = header.getUint32(4, true);
    const ranges = Array.from({ length: 4 }, (_, i) => header.getUint32(8 + i * 4, true));
    if (ranges.some((size) => size % 3) || ranges.reduce((sum, size) => sum + size, 0) !== count || bytes2.byteLength !== headerSize + count * stride) throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430");
    if (!count) return;
    const vertices = device2.createBuffer({ size: count * stride, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST });
    device2.queue.writeBuffer(vertices, 0, bytes2, headerSize);
    chunks.set(key, { vertices, ranges });
  }
  function removeSection(key) {
    chunks.get(key)?.vertices.destroy();
    chunks.delete(key);
  }
  addSection("base", bytes);
  const data = new Float32Array(nightOffset + 4 + lampSlots * 4);
  const uniform = device2.createBuffer({ size: data.byteLength, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  const effectUniform = device2.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  const effects = race2 ? createRaceEffects(carSlots) : null;
  const hdrFormat = "rgba16float";
  const hdrColor = device2.createTexture({
    size: [width, height],
    format: hdrFormat,
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
  }).createView();
  const shadowDepth = { format: "depth24plus", depthWriteEnabled: true, depthCompare: "less" };
  const depthStencil = race2 ? { format: "depth32float", depthWriteEnabled: true, depthCompare: "greater" } : shadowDepth;
  const depth = device2.createTexture({
    size: [width, height],
    format: depthStencil.format,
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
  }).createView();
  const shadowMap = device2.createTexture({
    size: [2048, 2048],
    format: shadowDepth.format,
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
  }).createView();
  const module = device2.createShaderModule({ code: shader });
  const resolveModule = device2.createShaderModule({ code: resolveShader(race2) });
  const vertex = { module, entryPoint: "surface", buffers: [{ arrayStride: stride, attributes: [
    { shaderLocation: 0, offset: 0, format: "float32x3" },
    { shaderLocation: 1, offset: 12, format: "float32x3" },
    { shaderLocation: 2, offset: 24, format: "float32x4" },
    { shaderLocation: 3, offset: 40, format: "float32x4" }
  ] }] };
  const sceneFragment = { module, entryPoint: "color", targets: [{ format: hdrFormat }] };
  const blend = {
    color: { srcFactor: "src-alpha", dstFactor: "one-minus-src-alpha" },
    alpha: { srcFactor: "one", dstFactor: "one-minus-src-alpha" }
  };
  const smokeVertex = { module, entryPoint: "exhaust", buffers: [{ arrayStride: 32, stepMode: "instance", attributes: [
    { shaderLocation: 0, offset: 0, format: "float32x4" },
    { shaderLocation: 1, offset: 16, format: "float32x4" }
  ] }] };
  const [scenePipeline, transparentPipeline, shadowPipeline, skyPipeline, resolvePipeline, smokePipeline] = await Promise.all([
    device2.createRenderPipelineAsync({ layout: "auto", vertex, depthStencil, fragment: sceneFragment }),
    device2.createRenderPipelineAsync({
      layout: "auto",
      vertex,
      primitive: { cullMode: "back" },
      depthStencil: { ...depthStencil, depthWriteEnabled: false },
      fragment: { ...sceneFragment, targets: [{ format: hdrFormat, blend }] }
    }),
    device2.createRenderPipelineAsync({ layout: "auto", vertex: { ...vertex, entryPoint: "shadow" }, depthStencil: shadowDepth }),
    device2.createRenderPipelineAsync({
      layout: "auto",
      vertex: { module, entryPoint: "sky" },
      fragment: { module, entryPoint: "skyColor", targets: [{ format: hdrFormat }] },
      depthStencil: { ...depthStencil, depthWriteEnabled: false, depthCompare: "always" }
    }),
    device2.createRenderPipelineAsync({
      layout: "auto",
      vertex: { module: resolveModule, entryPoint: "fullscreen" },
      fragment: { module: resolveModule, entryPoint: "toneMap", targets: [{ format }] }
    }),
    device2.createRenderPipelineAsync({
      layout: "auto",
      vertex: smokeVertex,
      primitive: { cullMode: "back" },
      depthStencil: { ...depthStencil, depthWriteEnabled: false },
      fragment: { ...sceneFragment, targets: [{ format: hdrFormat, blend }] }
    })
  ]);
  const binding = { binding: 0, resource: { buffer: uniform } };
  const bind = (pipeline, entries) => device2.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries });
  const shadowGroup = bind(shadowPipeline, [binding]);
  const skyGroup = bind(skyPipeline, [binding]);
  const shadingBindings = [binding, { binding: 1, resource: shadowMap }, {
    binding: 2,
    resource: device2.createSampler({ compare: "less-equal", minFilter: "linear", magFilter: "linear" })
  }];
  const sceneGroup = bind(scenePipeline, shadingBindings);
  const transparentGroup = bind(transparentPipeline, shadingBindings);
  const smokeGroup = bind(smokePipeline, shadingBindings);
  const resolveGroup = bind(resolvePipeline, [
    { binding: 0, resource: hdrColor },
    { binding: 1, resource: depth },
    { binding: 2, resource: { buffer: effectUniform } }
  ]);
  let shadowsReady = false;
  let smokeBuffer, smokeData;
  function depthAttachment(view, depthClearValue = 1) {
    return { view, depthLoadOp: "clear", depthStoreOp: "store", depthClearValue };
  }
  function draw(target, camera, time = 0, cars, { blur: blur2 = true, headlights: headlights2 = true, night: night2 = false } = {}) {
    if (!shadowsReady) {
      const sun = unit(camera.keyDirection);
      const fill = unit(camera.fillDirection);
      const across = unit(cross([0, 1, 0], sun));
      const vertical = cross(sun, across);
      data.set([...sun, height, ...across, width, ...vertical, Number(studio), ...fill, 0], 16);
    }
    const { right, up, back, eye } = viewFrom({ camDist: camera.dist, camTarget: camera.target }, camera.yaw, camera.pitch, 1);
    const f = camera.orthoHeight ? 2 / camera.orthoHeight : 1 / Math.tan(camera.fov * 0.5);
    const angle = camera.roll ?? 0, c = Math.cos(angle), s = Math.sin(angle);
    const bankedRight = right.map((value, i) => value * c + up[i] * s);
    const bankedUp = up.map((value, i) => value * c - right[i] * s);
    data.set([...bankedRight, f * height / width, ...bankedUp, f, ...back, Number(Boolean(camera.orthoHeight)), ...eye, -camera.pitch * 0.9], 0);
    data[31] = time;
    if (race2) {
      const player = cars[0];
      data[nightOffset] = Number(night2);
      data.fill(0, nightOffset + 4);
      if (night2) {
        const near = (camera.streetLights ?? []).map((point) => ({
          point,
          distance: Math.hypot(point[0] - eye[0], point[2] - eye[2])
        })).filter((light) => light.distance < 104).sort((a, b) => a.distance - b.distance).slice(0, lampSlots);
        near.forEach(({ point }, i) => data.set([...point, 1], nightOffset + 4 + i * 4));
      }
      data.set([1, player.x - Math.sin(player.yaw) * 22, player.z - Math.cos(player.yaw) * 22, Number(headlights2)], 32);
      cars.forEach((car, i) => {
        const { origin, yaw } = camera.raceCars[i];
        const braking = car.reverse ? -1 : car.braking ?? 0;
        data.set([
          ...origin,
          yaw,
          car.x,
          origin[1],
          car.z,
          car.yaw,
          car.wheel,
          car.steer,
          braking,
          car.signal ?? 0,
          car.roll ?? 0,
          car.pitch ?? 0,
          0,
          0
        ], 36 + i * 16);
      });
      effects.update(time, camera, cars);
      device2.queue.writeBuffer(effectUniform, 0, new Float32Array(effects.post(time, blur2)));
    }
    device2.queue.writeBuffer(uniform, 0, data);
    let smoke = 0;
    if (!studio && camera.exhaust?.length) {
      if (!smokeBuffer) {
        smokeData = new Float32Array((camera.exhaust.length * (puffsPerPipe + (race2 ? 4 : 0)) + (effects?.capacity ?? 0)) * 8);
        smokeBuffer = device2.createBuffer({ size: smokeData.byteLength, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST });
      }
      smoke = fillExhaust(camera.exhaust, time, eye, smokeData, camera.raceCars, cars, effects?.particles);
      device2.queue.writeBuffer(smokeBuffer, 0, smokeData, 0, smoke * 8);
    }
    const encoder = device2.createCommandEncoder();
    if (race2 || !shadowsReady) {
      const pass2 = encoder.beginRenderPass({ colorAttachments: [], depthStencilAttachment: depthAttachment(shadowMap) });
      pass2.setPipeline(shadowPipeline);
      pass2.setBindGroup(0, shadowGroup);
      for (const { vertices, ranges: [casters] } of chunks.values()) {
        if (!casters) continue;
        pass2.setVertexBuffer(0, vertices);
        pass2.draw(casters);
      }
      pass2.end();
      shadowsReady = true;
    }
    const pass = encoder.beginRenderPass({
      colorAttachments: [{ view: hdrColor, loadOp: "clear", storeOp: "store" }],
      depthStencilAttachment: depthAttachment(depth, race2 ? 0 : 1)
    });
    pass.setPipeline(skyPipeline);
    pass.setBindGroup(0, skyGroup);
    pass.draw(3);
    pass.setPipeline(scenePipeline);
    pass.setBindGroup(0, sceneGroup);
    for (const { vertices, ranges: [casters, opaque] } of chunks.values()) {
      if (!casters && !opaque) continue;
      pass.setVertexBuffer(0, vertices);
      pass.draw(casters + opaque);
    }
    pass.setPipeline(transparentPipeline);
    pass.setBindGroup(0, transparentGroup);
    for (const { vertices, ranges: [casters, opaque, water, glass] } of chunks.values()) {
      if (!water && !glass) continue;
      pass.setVertexBuffer(0, vertices);
      if (water) pass.draw(water, 1, casters + opaque);
      if (glass) pass.draw(glass, 1, casters + opaque + water);
    }
    if (smoke) {
      pass.setPipeline(smokePipeline);
      pass.setBindGroup(0, smokeGroup);
      pass.setVertexBuffer(0, smokeBuffer);
      pass.draw(36, smoke);
    }
    pass.end();
    const resolve = encoder.beginRenderPass({ colorAttachments: [{ view: target, loadOp: "clear", storeOp: "store" }] });
    resolve.setPipeline(resolvePipeline);
    resolve.setBindGroup(0, resolveGroup);
    resolve.draw(3);
    resolve.end();
    device2.queue.submit([encoder.finish()]);
  }
  return { draw, addSection, removeSection, resetRaceEffects: () => effects?.reset() };
}

// engine/src/core/loop.ts
var STEP = 1 / 60;
var FixedLoop = class {
  step;
  maxSteps;
  /** simulation time, in seconds: always a whole number of steps */
  t = 0;
  /** steps run since the start */
  steps = 0;
  /** time waiting to be simulated, under one step after each advance() */
  acc = 0;
  /** real time dropped because frames came too late */
  dropped = 0;
  constructor(o = {}) {
    this.step = o.step ?? STEP;
    this.maxSteps = o.maxSteps ?? 8;
  }
  /**
   * Let `real` seconds pass: runs as many whole steps as fit (each one calls onStep(step, t) with t the time at the end
   * of the step), keeps the remainder for the next frame, and returns how far into the next step the remainder goes
   * (0..1), for whoever wants to smooth what is drawn between steps.
   */
  advance(real, onStep) {
    if (!(real > 0)) real = 0;
    this.acc += real;
    let n = 0;
    while (this.acc >= this.step - 1e-9) {
      if (n === this.maxSteps) {
        this.dropped += this.acc;
        this.acc = 0;
        break;
      }
      this.acc -= this.step;
      this.steps++;
      this.t = this.steps * this.step;
      onStep(this.step, this.t);
      n++;
    }
    if (this.acc < 0) this.acc = 0;
    return this.acc / this.step;
  }
};

// scene-kit/scenes/coastal-race/sprint.mjs
var import_coast = __toESM(require_coast(), 1);
var import_traffic = __toESM(require_traffic(), 1);
var { sprintCourse: course } = import_coast.default;
var { bend, start, vehicleScale, crossSection, loopFrame, loopPoint, length: length2, wrap } = course;
var { trafficPlan, models, trafficLane } = import_traffic.default;
var countIn = 3;
var lapCount = 2;
var clamp = (value, min, max) => Math.max(min, Math.min(max, value));
var angleDelta = (value) => Math.atan2(Math.sin(value), Math.cos(value));
var follow = (value, target, rate, dt) => value + (target - value) * (1 - Math.exp(-rate * dt));
var headingAt = (s) => Math.atan2(bend(s + 1) - bend(s - 1), 2);
var empty = { steer: 0, throttle: 0, brake: 0, slide: false, boost: false };
var gears = [15.8, 25.8, 36.6, 48.2, 62];
var carWidth = 2.6 * vehicleScale[0];
var carLength = 4.64 * vehicleScale[2];
var wheelRadius = 0.39 * vehicleScale[1];
var wrappedDelta = (z) => z - Math.round(z / length2) * length2;
var laneCenter = (s, shortcut) => shortcut ? course.shortcutAt(s)?.center ?? bend(s) : bend(s);
var laneHeading = (s, shortcut) => Math.atan2(laneCenter(s + 1, shortcut) - laneCenter(s - 1, shortcut), 2);
function shoulderEdge(s, lateral, shortcut) {
  const cut = shortcut ? course.shortcutAt(s) : null;
  return cut ? (lateral < 0 ? cut.center - cut.left : cut.right - cut.center) - course.shortcutShoulderWidth : 5.08 * crossSection(s);
}
function gravelContact(car) {
  const c = Math.cos(car.heading), s = Math.sin(car.heading);
  const track = car.width * 0.41, axle = car.length * 0.29;
  let contact = 0;
  for (const end of [-1, 1]) for (const side of [-1, 1]) {
    const progress = -car.z + c * end * axle - s * side * track;
    const x = car.x + s * end * axle + c * side * track;
    const lateral = x - laneCenter(progress, car.shortcut);
    contact += clamp((Math.abs(lateral) - shoulderEdge(progress, lateral, car.shortcut) + 0.05) / 0.18, 0, 1);
  }
  return contact * 0.25;
}
function onShortcut(s, x, previous2 = false) {
  const cut = course.shortcutAt(s);
  const mainCenter = bend(s);
  if (!cut || Math.abs(cut.center - mainCenter) < 3.5) return false;
  const bands = course.roadBands(s);
  if (bands.length > 1) return nearestBand(bands, x).center !== mainCenter;
  const side = Math.sign(cut.excursion);
  const joinEdge = course.edgeAt(s, side, false);
  const switchAt = side * Math.min(side * joinEdge, side * cut.center);
  return (x - switchAt) * side > (previous2 ? -0.7 : 0.16);
}
function nearestBand(bands, x) {
  return bands.reduce((best, band) => {
    const gap = Math.max(band.left - x, x - band.right, 0);
    return gap < Math.max(best.left - x, x - best.right, 0) ? band : best;
  });
}
function racer(s, lane, limit, accel, model, direction = 1) {
  return {
    x: bend(s) + lane,
    z: -s,
    lane,
    direction,
    heading: headingAt(s) + (direction < 0 ? Math.PI : 0),
    vx: 0,
    vz: 0,
    speed: 0,
    limit,
    accel,
    input: 0,
    wheel: 0,
    steer: 0,
    boost: 1,
    boosting: false,
    boostForce: 0,
    boostKick: 0,
    boostDelay: 0,
    impact: 0,
    place: 0,
    elapsed: 0,
    width: model?.width ?? carWidth,
    length: model?.length ?? carLength,
    wheelRadius: model?.radius ?? wheelRadius,
    civilian: Boolean(model),
    holdLane: lane,
    gear: 0,
    rpm: 1050,
    shift: 0,
    shiftId: 0,
    shiftDirection: 0,
    shiftPower: 0,
    load: 0,
    throttle: 0,
    slip: 0,
    scrape: 0,
    drift: 0,
    hit: 0,
    hitCooldown: 0,
    hitStrength: 0,
    hitSide: 0,
    hitSurface: "",
    reverse: false,
    reverseTime: 0,
    acceleration: 0,
    braking: 0,
    brakePedal: 0,
    wallSide: 0,
    wallContact: 0,
    stuckTime: 0,
    wallEscape: null,
    roll: 0,
    pitch: 0,
    spin: 0,
    recovery: 0,
    indicator: 0,
    indicatorAge: 0,
    indicatorHold: 0,
    shortcut: false,
    routeMix: 0
  };
}
function turnSignal(car, steer, dt) {
  const direction = Math.abs(steer) > 0.21 ? Math.sign(steer) : 0;
  if (direction) {
    if (direction !== car.indicator) car.indicatorAge = 0;
    car.indicator = direction;
    car.indicatorHold = 0.7;
  } else {
    car.indicatorHold = Math.max(0, car.indicatorHold - dt);
    if (car.indicatorHold === 0) car.indicator = 0;
  }
  car.indicatorAge += dt;
}
function jolt(car, speed, side, contact, surface) {
  if (speed < (surface === "rail" ? 1.05 : 1.45) || car.hitCooldown > 0.01) return;
  const strength = clamp((speed - 0.95) / 10, 0.07, 1);
  car.hit++;
  car.hitStrength = strength;
  car.hitSide = side;
  car.hitSurface = surface;
  car.hitContact = contact;
  car.impact = strength;
  car.hitCooldown = 0.18;
}
function leaveWall(car, field, dt) {
  if (car.wallEscape) {
    const escape = car.wallEscape;
    escape.time -= dt;
    if (escape.time <= 0) {
      if (!escape.reverse) {
        car.wallEscape = null;
        return null;
      }
      escape.reverse = false;
      escape.time = 1.1;
    }
    if (escape.reverse) {
      const steer = escape.time > 0.45 ? 0 : escape.side * 0.85;
      return { ...empty, reverse: true, steer };
    }
    const aim = laneHeading(-car.z, car.shortcut) - escape.side * 0.38;
    return { ...empty, throttle: 0.72, steer: clamp(angleDelta(aim - car.heading) * 2.6, -1, 1) };
  }
  car.stuckTime = car.wallContact > 0 && car.speed < 3.1 ? car.stuckTime + dt : 0;
  if (car.stuckTime < 0.36) return null;
  const rearClear = !field.some((other) => {
    if (other === car) return false;
    const dx = other.x - car.x, dz = wrappedDelta(other.z - car.z);
    const back = -dx * Math.sin(car.heading) + dz * Math.cos(car.heading);
    const lateral = dx * Math.cos(car.heading) + dz * Math.sin(car.heading);
    return back > 0 && back < 7.5 && Math.abs(lateral) < (car.width + other.width) * 0.5 + 0.24;
  });
  car.stuckTime = 0;
  car.passing = null;
  car.wallEscape = { side: car.wallSide, time: rearClear ? 0.92 : 1.05, reverse: rearClear };
  return rearClear ? { ...empty, reverse: true } : { ...empty, throttle: 0.72, steer: -car.wallSide };
}
function botInput(car, field, time, dt) {
  const escape = leaveWall(car, field, dt);
  if (escape) return escape;
  const s = -car.z;
  const preview = clamp(6 + car.speed * 0.47, 7, 23);
  const relative = (other) => wrappedDelta(car.z - other.z);
  const laneOffset = (other) => other.x - bend(-other.z);
  const layout = course.laneLayout(s + preview), scale = crossSection(s + preview);
  const lines = [layout.center, ...layout.lines.filter((offset) => offset > layout.center + 0.5 && offset < 4.08), 5.08];
  const lanes = lines.slice(1).map((edge, i) => (lines[i] + edge) * 0.5 * scale);
  car.lane = lanes.at(-1);
  const nearby = field.filter((other) => other !== car).map((other) => ({
    other,
    gap: relative(other),
    lane: laneOffset(other)
  }));
  const blocked = nearby.filter(({ other, gap, lane }) => gap > 1.5 && gap < 32 + Math.max(0, car.speed - other.speed) && Math.abs(lane - car.lane) < 2.35 && (other.direction < 0 || other.speed < car.limit - 3)).sort((a, b) => a.gap - b.gap)[0];
  const upcoming = course.shortcutAt(s + preview);
  const route = upcoming && course.shortcuts.findIndex((cut) => cut.name === upcoming.name);
  const takeShortcut = car.shortcut || Boolean(!car.passing && upcoming && route === car.routeChoice);
  const branchLane = upcoming ? Math.sign(upcoming.excursion) * clamp(2.7 - Math.abs(upcoming.offset) * 0.32, 0.38, 2.7) : 0;
  const passingLane = (layout.center - 5.08) * 0.5 * scale;
  const laneClear = (lane, opposing, committed = false) => !nearby.some(({ other, gap, lane: occupied }) => {
    if (Math.abs(occupied - lane) > 2.45) return false;
    if (other.direction < 0) {
      const seconds = committed ? 1.05 : 3.1;
      return gap > -6 && gap < (car.speed + other.speed) * seconds + 12;
    }
    return gap > -(opposing ? 9 : 13) && gap < (opposing ? 34 : 40);
  });
  if (car.passing) {
    const pass2 = car.passing, gap = relative(pass2.target);
    const lane = pass2.opposing ? passingLane : lanes.slice(0, -1)[pass2.lane];
    const homeClear = !nearby.some((vehicle) => Math.abs(vehicle.lane - car.lane) < 2.3 && vehicle.gap > -10 && vehicle.gap < 15);
    if (pass2.returning) {
      if (Math.abs(laneOffset(car) - car.lane) < 0.85) car.passing = null;
    } else if (gap < -11 && homeClear || lane === void 0 || pass2.opposing && !laneClear(lane, true, true) && homeClear) pass2.returning = true;
  }
  if (!car.passing && blocked?.other.direction > 0 && !takeShortcut) {
    const alternate = lanes.slice(0, -1).findIndex((lane) => Math.abs(lane - car.lane) > 1.65 && laneClear(lane, false));
    if (alternate >= 0 || laneClear(passingLane, true))
      car.passing = { target: blocked.other, lane: alternate, opposing: alternate < 0, returning: false };
  }
  const pass = car.passing;
  const passing = pass && !pass.returning;
  const targetLane = passing ? pass.opposing ? passingLane : lanes[pass.lane] : car.lane;
  const target = laneCenter(s + preview, takeShortcut) + (takeShortcut ? branchLane : targetLane) + 0.18 * Math.sin(s * 0.058 + car.limit);
  const heading = Math.atan2(target - car.x, preview);
  const clearOfHome = passing && Math.abs(laneOffset(car) - car.lane) > 2.1;
  const trafficSpeed = blocked && !clearOfHome && (!passing || blocked.gap < 10) ? (blocked.other.direction < 0 ? 0 : blocked.other.speed) + Math.max(0, (blocked.gap - 7) * 0.86) : Infinity;
  const targetSpeed = Math.min(trafficSpeed, car.limit + car.catchup - 1.6 * Math.abs(
    laneHeading(s + 17, takeShortcut) - laneHeading(s, takeShortcut)
  ) * 5);
  const recovery = car.recovery;
  return {
    steer: clamp(angleDelta(heading - car.heading) * (pass ? 3.55 : 2.8), -1, 1) * (1 - 0.79 * recovery),
    throttle: clamp((targetSpeed - car.speed) * 0.5 + 0.24, 0, 1) * (1 - 0.56 * recovery),
    brake: clamp((car.speed - targetSpeed - 0.5) * 0.2, 0, 0.72),
    slide: false,
    boost: !blocked && recovery < 0.15 && time > 4.1 + car.limit * 0.13 && time < 5.2 + car.limit * 0.13
  };
}
function civilianInput(car, field) {
  const s = -car.z, ahead = clamp(car.speed * 0.78, 7, 17);
  const direction = car.direction, look = s + direction * ahead;
  const home = trafficLane(course, look, direction);
  const innerLane = (at) => {
    const { center, lines } = course.laneLayout(at);
    const inner2 = lines.filter((x) => (x - center) * direction > 0.62 && Math.abs(x) < 4.12).sort((a, b) => (a - b) * direction)[0];
    return inner2 === void 0 ? void 0 : (inner2 + center) * 0.5 * crossSection(at);
  };
  const inner = innerLane(look);
  const opposingLane = trafficLane(course, look, -direction);
  const nearby = field.filter((other) => other !== car).map((other) => ({
    other,
    gap: wrappedDelta(car.z - other.z) * direction,
    lateral: other.x - bend(-other.z)
  }));
  const inLane = (vehicle, lane2) => Math.abs(lane2 - vehicle.lateral) < (car.width + vehicle.other.width) * 0.5 + 0.22;
  const room = (lane2, from, to) => !nearby.some((v) => v.gap > from && v.gap < to && inLane(v, lane2));
  const slower = nearby.filter((v) => v.other.direction === direction && v.gap > 4 && v.gap < 28 && inLane(v, home) && Math.min(v.other.speed, v.other.limit) < car.limit - 1.6).sort((a, b) => a.gap - b.gap)[0];
  const actual = car.x - bend(s);
  const homeClear = room(home, -9, 14);
  if (car.passing) {
    const pass2 = car.passing, gap = wrappedDelta(car.z - pass2.target.z) * direction;
    const danger = pass2.opposing && nearby.some((v) => v.other.direction !== direction && inLane(v, opposingLane) && v.gap > 0 && v.gap < (car.speed + v.other.speed) * 2.1 + 12);
    if (homeClear && (gap < -9 || gap > 31 || danger) || !pass2.opposing && inner === void 0) pass2.returning = true;
    if (pass2.returning && Math.abs(actual - trafficLane(course, s, direction)) < 0.55) car.passing = null;
  } else if (slower) {
    if (inner !== void 0 && innerLane(s + direction * 85) !== void 0 && room(inner, -11, 46)) {
      car.passing = { target: slower.other, opposing: false, returning: false };
    } else if (inner === void 0) {
      const gain = car.limit + 2.4 - slower.other.speed;
      const seconds = (slower.gap + 17) / Math.max(gain, 2) + 1.25;
      const reach = (car.limit + 2.4) * seconds;
      const marked = Array.from({ length: Math.ceil(reach / 6) + 1 }, (_, i) => s + direction * Math.min(i * 6, reach)).some((at) => course.solidCenterLine(at) || course.shortcutAt(at));
      if (gain > 4.4 && seconds < 8 && !marked && homeClear === false && room(opposingLane, -12, reach + 22) && !nearby.some((v) => v.other.direction !== direction && v.gap > 0 && v.gap < (car.limit + 2.4 + Math.max(v.other.speed, v.other.limit)) * seconds + 38)) {
        car.passing = { target: slower.other, opposing: true, returning: false };
      }
    }
  }
  const pass = car.passing && !car.passing.returning ? car.passing : null;
  const lane = pass ? pass.opposing ? opposingLane : inner : home;
  const heading = (direction < 0 ? Math.PI : 0) + Math.atan2((bend(look) + lane - car.x) * direction, ahead);
  let desired = car.limit - 1.3 * Math.abs(headingAt(s + 12) - headingAt(s)) * 5 + (pass ? pass.opposing ? 2.4 : 1.7 : 0);
  for (const v of nearby) {
    if (v.gap <= 0 || v.gap > 37 || !inLane(v, lane) && !inLane(v, actual)) continue;
    const bumper = v.gap - (car.length + v.other.length) * 0.5;
    const spacing = 2.6 + car.speed * 0.43;
    const lead = v.other.direction === direction ? v.other.speed : -v.other.speed;
    desired = Math.min(desired, Math.max(0, lead + (bumper - spacing) * 0.75));
  }
  return {
    ...empty,
    steer: clamp(angleDelta(heading - car.heading) * 3.25, -1, 1) * (1 - 0.65 * car.recovery),
    throttle: clamp(0.36 + (desired - car.speed) * 0.43, 0, 0.86),
    brake: clamp((car.speed - desired - 0.4) * 0.2, 0, 0.65)
  };
}
function drive(car, input2, dt, player) {
  const requested = input2.steer;
  const correcting = car.input * requested < 0;
  car.input = follow(car.input, requested, correcting ? 43 : Math.abs(requested) > 0.05 ? 20 : 34, dt);
  car.impact *= Math.exp(-dt * 8.5);
  car.hitCooldown = Math.max(0, car.hitCooldown - dt);
  car.wallContact = Math.max(0, car.wallContact - dt);
  car.scrape *= Math.exp(-dt * 13);
  car.recovery *= Math.exp(-dt * 3.8);
  car.spin *= Math.exp(-dt * (3.6 + Math.abs(requested) * 1.8));
  const s = -car.z;
  const branch = course.shortcutAt(s);
  const shortcut = !car.civilian && onShortcut(s, car.x, car.shortcut);
  if (shortcut !== car.shortcut) car.holdLane = car.x - laneCenter(s, shortcut);
  car.shortcut = shortcut;
  car.routeMix = follow(car.routeMix, Number(shortcut), 7.8, dt);
  const guidance = (at) => {
    const main = laneHeading(at, false);
    return main + (laneHeading(at, true) - main) * car.routeMix;
  };
  const direction = car.direction, headingOffset = direction < 0 ? Math.PI : 0;
  const roadHeading = guidance(s) + headingOffset;
  const ahead = guidance(s + direction * clamp(car.speed * 0.13, 0, 4)) + headingOffset;
  const speed = Math.hypot(car.vx, car.vz);
  const along = car.vx * Math.sin(car.heading) - car.vz * Math.cos(car.heading);
  const wantReverse = player && input2.brake > 0 && !input2.throttle;
  car.reverseTime = wantReverse && Math.abs(along) < 0.75 ? car.reverseTime + dt : 0;
  car.reverse = Boolean(input2.reverse || wantReverse && (car.reverse || car.reverseTime > 0.18));
  car.throttle = car.reverse ? input2.reverse ? 0.42 : input2.brake * 0.58 : input2.throttle;
  car.brakePedal = car.reverse ? 0 : input2.brake;
  car.braking = Math.max(car.brakePedal, !car.reverse && input2.slide && speed > 6 ? 0.52 : 0);
  const boosting = Boolean(!car.reverse && input2.boost && input2.throttle > 0.15 && car.boost > 0);
  car.boostKick = boosting !== car.boosting ? boosting ? 1 : -0.55 : car.boostKick * Math.exp(-dt * 11);
  car.boosting = boosting;
  car.boostForce = follow(car.boostForce, Number(boosting), boosting ? 31 : 13, dt);
  if (car.boosting) {
    car.boost = Math.max(0, car.boost - dt * 0.33);
    car.boostDelay = 1.25;
  } else {
    car.boostDelay = Math.max(0, car.boostDelay - dt);
    const driftCharge = !input2.boost && input2.slide && car.slip > 0.2 && speed > 10 ? 0.12 : 0;
    const passiveCharge = !input2.boost && car.boostDelay === 0 ? 1 / 18 : 0;
    car.boost = Math.min(1, car.boost + dt * Math.max(driftCharge, passiveCharge));
  }
  car.drift = follow(car.drift, Number(input2.slide && speed > 7 && !car.reverse), 9, dt);
  const speedScale = clamp(speed / 41, 0, 1);
  const drift = car.drift;
  const manual = Math.max(Math.abs(requested), Math.abs(car.input));
  const leavingWall = !car.reverse && car.wallContact > 0 && input2.throttle > 0.12 && requested * car.wallSide < -0.2;
  const steerGrip = clamp(speed / 2.4, leavingWall ? 0.46 : 0, 1);
  const turn = car.input * (2.12 - 1.17 * speedScale ** 0.86) * steerGrip * (1 + 0.26 * drift) * (car.reverse ? -1 : 1);
  const center = laneCenter(s, shortcut), lane = car.x - center;
  const meters = clamp(8 + Math.abs(along) * 0.42, 8, 24);
  if (manual > 0.06 || car.reverse) {
    const settle = clamp((car.vx - Math.sin(roadHeading) * along) * 0.145, -0.63, 0.63);
    car.holdLane = lane + settle;
  }
  const laneError = car.holdLane - lane;
  const guide = Math.atan2(laneCenter(s + meters, shortcut) - center + laneError * 0.82, meters);
  const junction = branch ? clamp((Math.abs(branch.offset) - 7) / 14, 0, 1) : 1;
  const assistWeight = (1 - clamp(manual * 3.1, 0, 1)) * (1 - drift) * (1 - 0.77 * car.recovery) * (car.reverse ? 0 : 1) * (0.04 + 0.96 * junction);
  const feed = guidance(s + direction * Math.max(0, along) * dt) + headingOffset - roadHeading;
  const assist = player ? clamp(angleDelta(guide - car.heading) * 3.4, -0.76, 0.76) * assistWeight : 0;
  if (speed > 0.14 || leavingWall) {
    const step = (turn + assist + car.spin) * dt + feed * (player ? assistWeight * 0.65 : 0.6 * (1 - car.recovery));
    const range = 1.09 + car.recovery * 0.27;
    const heading = car.heading + step;
    const difference = angleDelta(heading - ahead);
    const outside = difference - clamp(difference, -range, range);
    const align = player ? 3.5 * clamp(1 - manual * 2.8, 0, 1) : car.wallEscape ? 0 : 12;
    car.heading = heading - outside * (1 - Math.exp(-dt * align));
  }
  car.steer = -clamp(car.input + assist * 0.25, -1, 1) * (0.46 - 0.28 * speedScale);
  const sin = Math.sin(car.heading), cos = Math.cos(car.heading);
  let longitudinal = car.vx * sin - car.vz * cos;
  let lateral = car.vx * cos + car.vz * sin;
  const limit = car.limit + (car.catchup ?? 0) + 8 * car.boostForce;
  car.shift = Math.max(0, car.shift - dt);
  const previousGear = car.gear;
  if (longitudinal > gears[car.gear] && car.gear < gears.length - 1 && input2.throttle > 0.15) {
    car.gear++;
    car.shift = 0.135;
  } else if (car.gear > 0 && longitudinal < gears[car.gear - 1] * 0.62) {
    car.gear--;
  }
  if (car.gear !== previousGear) {
    car.shiftId++;
    car.shiftDirection = car.gear - previousGear;
    car.shiftPower = Math.max(car.load, input2.throttle);
  }
  const rev = clamp(Math.abs(longitudinal) / (car.reverse ? 7 : gears[car.gear]), 0, 1.13);
  car.load = follow(car.load, car.reverse ? 0.32 : input2.throttle * (car.shift > 0 ? 0.16 : 1), 10, dt);
  car.rpm = follow(car.rpm, Math.min(7550, 1050 + rev * 5850 + car.load * (720 - 420 * rev)), car.shift > 0 ? 29 : 11, dt);
  const power = 0.8 + 0.36 * Math.sin(Math.min(1, rev) * Math.PI * 0.87);
  const nitroThrust = car.boostForce * (10.8 + 3.8 * Math.max(0, car.boostKick));
  const thrust = (car.accel + nitroThrust) * input2.throttle * power * (1 - 0.61 * clamp(longitudinal / limit, 0, 1) ** 1.6) * (car.shift > 0 ? 0.21 : 1);
  const resistance = 0.37 + 145e-5 * longitudinal * longitudinal;
  const overspeed = Math.max(0, longitudinal - limit) * 2.8;
  if (car.reverse) longitudinal = Math.max(-6.3, Math.min(0, longitudinal) - 7.6 * dt);
  else if (longitudinal < 0) longitudinal = Math.min(0, longitudinal + (input2.throttle * 15 + 2.5) * dt);
  else longitudinal = Math.max(0, longitudinal + (thrust - resistance - overspeed - 29 * input2.brake - drift * (2.25 + Math.abs(lateral) * 0.27)) * dt);
  const surface = shortcut ? course.shortcutAt(s)?.name : void 0;
  const grip = surface === "quarry" ? 0.88 : surface === "orchard" ? 0.92 : surface === "cove" ? 0.97 : 1;
  const maxSlip = Math.abs(longitudinal) * (0.31 + 0.36 * drift);
  lateral = clamp(lateral * Math.exp(-(10.9 - 7.95 * drift) * grip * (1 - 0.69 * car.recovery) * dt), -maxSlip, maxSlip);
  car.slip = follow(car.slip, clamp(Math.abs(lateral) / Math.max(4, Math.abs(longitudinal)) * 0.96 + drift * 0.09, 0, 1), 10, dt);
  car.vx = sin * longitudinal + cos * lateral;
  car.vz = -cos * longitudinal + sin * lateral;
  car.x += car.vx * dt;
  car.z += car.vz * dt;
  car.speed = Math.hypot(car.vx, car.vz);
  car.acceleration = follow(car.acceleration, (car.speed - speed) / dt, 9, dt);
  car.wheel = (car.wheel - longitudinal * dt / car.wheelRadius) % (2 * Math.PI);
}
function rail(car) {
  const s = -car.z;
  const bands = course.roadBands(s), band = nearestBand(bands, car.x);
  const shortcut = band.center !== bend(s) || car.shortcut;
  const center = laneCenter(s, shortcut);
  const tangent = laneHeading(s, shortcut);
  const difference = car.heading - tangent;
  const rounded = 0.52;
  const extent = 0.5 * ((car.width - 2 * rounded) * Math.abs(Math.cos(difference)) + (car.length - 2 * rounded) * Math.abs(Math.sin(difference))) + rounded;
  const margin = (extent + 0.09) / Math.cos(tangent);
  const gap = bands.length === 2 ? bands[1].left - bands[0].right : 0;
  const nose = clamp(gap / 2.6, 0, 1);
  const leftNose = bands.length === 2 && band === bands[1], rightNose = bands.length === 2 && band === bands[0];
  const low = Math.min(band.center, band.left + margin * (leftNose ? nose : 1));
  const high = Math.max(band.center, band.right - margin * (rightNose ? nose : 1));
  if (car.x >= low && car.x <= high) return;
  const side = car.x < low ? -1 : 1;
  car.wallSide = side;
  car.wallContact = 0.22;
  const limit = side < 0 ? low : high;
  const error = Math.abs(car.x - limit);
  const joining = course.shortcutAt(s);
  const merge = joining && Math.abs(joining.offset) < joining.width + 7.5;
  car.x = merge ? limit + side * Math.min(error * 0.45, 0.17) : limit;
  const cut = side < 0 ? band.cutLeft : band.cutRight;
  const inner = side < 0 ? leftNose : rightNose;
  const edge = (at) => {
    const main = course.edgeAt(at, side, false), branch = course.edgeAt(at, side, true);
    if (inner) return cut ? branch : main;
    return side * Math.max(side * main, side * branch);
  };
  const edgeHeading = Math.atan2(edge(s + 1.6) - edge(s - 1.6), 3.2);
  const sin = Math.sin(edgeHeading), cos = Math.cos(edgeHeading);
  const normal = car.vx * cos + car.vz * sin;
  if (normal * side <= 0) return;
  const response = inner ? nose : 1;
  const intensity = Math.abs(normal) * response;
  const forward = (car.vx * sin - car.vz * cos) * (1 - clamp((intensity - 1.4) * 0.031, 0, 0.37));
  const lateral = normal * (1 - response) - clamp(normal * 0.16 * response, -2.8, 2.8);
  const contact = { x: edge(s), z: car.z, nx: -side * cos, nz: -side * sin };
  car.scrape = Math.max(car.scrape, clamp(car.speed / 35 * 0.66 + intensity * 0.08, 0, 1));
  car.scrapeContact = contact;
  if (!merge || intensity > 6.5) jolt(car, intensity, side, contact, "rail");
  car.vx = forward * sin + lateral * cos;
  car.vz = -forward * cos + lateral * sin;
  if (Math.abs(car.input) < 0.06) car.holdLane = car.x - center - side * 0.25;
}
function touch(a, b) {
  const dx = b.x - a.x, dz = wrappedDelta(b.z - a.z);
  if (Math.abs(dx) > 5 || Math.abs(dz) > 5) return;
  const ac = Math.cos(a.heading), as = Math.sin(a.heading), bc = Math.cos(b.heading), bs = Math.sin(b.heading);
  const radius = (car, x, z, c, s) => (car.width * Math.abs(x * c + z * s) + car.length * Math.abs(x * s - z * c)) * 0.5;
  let depth = Infinity, nx = 0, nz = 0;
  for (const [x, z] of [[ac, as], [as, -ac], [bc, bs], [bs, -bc]]) {
    const projected2 = dx * x + dz * z;
    const overlap = radius(a, x, z, ac, as) + radius(b, x, z, bc, bs) - Math.abs(projected2);
    if (overlap <= 0) return;
    if (overlap < depth) {
      depth = overlap;
      const side = projected2 < 0 ? -1 : 1;
      nx = x * side;
      nz = z * side;
    }
  }
  const tx = -nz, tz = nx;
  const projected = dx * tx + dz * tz;
  const ta = radius(a, tx, tz, ac, as), tb = radius(b, tx, tz, bc, bs);
  const contact = (Math.max(-ta, projected - tb) + Math.min(ta, projected + tb)) * 0.5;
  const face = radius(a, nx, nz, ac, as) - depth * 0.5;
  const point = { x: a.x + nx * face + tx * contact, z: a.z + nz * face + tz * contact };
  const contactA = { ...point, nx: -nx, nz: -nz }, contactB = { ...point, nx, nz };
  const armA = -contact, armB = projected - contact;
  const approach = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz + a.spin * armA - b.spin * armB;
  const sliding = Math.abs((a.vx - b.vx) * tx + (a.vz - b.vz) * tz);
  if (sliding > 2.2 && Math.abs(nx * ac + nz * as) > 0.55 && Math.abs(nx * bc + nz * bs) > 0.55) {
    const force = clamp((sliding - 2.2) * 0.115, 0, 0.8);
    a.scrape = Math.max(a.scrape, force);
    a.scrapeContact = contactA;
    b.scrape = Math.max(b.scrape, force);
    b.scrapeContact = contactB;
  }
  const shift = depth * 0.51;
  a.x -= nx * shift;
  a.z -= nz * shift;
  b.x += nx * shift;
  b.z += nz * shift;
  if (approach <= 0) return;
  const inertiaA = 12 / (a.width ** 2 + a.length ** 2), inertiaB = 12 / (b.width ** 2 + b.length ** 2);
  const inverseMass = 2 + inertiaA * armA ** 2 + inertiaB * armB ** 2;
  const impulse = (1 + clamp(approach * 0.058, 0.1, 0.46)) * approach / inverseMass;
  a.vx -= impulse * nx;
  a.vz -= impulse * nz;
  b.vx += impulse * nx;
  b.vz += impulse * nz;
  a.spin = clamp(a.spin - armA * impulse * inertiaA, -2.3, 2.3);
  b.spin = clamp(b.spin + armB * impulse * inertiaB, -2.3, 2.3);
  if (approach > 2.4) {
    const recovery = clamp((approach - 1.1) / 9.5, 0.17, 1);
    a.recovery = Math.max(a.recovery, recovery);
    b.recovery = Math.max(b.recovery, recovery);
  }
  const sideA = nx * ac + nz * as, sideB = -nx * bc - nz * bs;
  jolt(a, approach, Math.abs(sideA) > 0.34 ? Math.sign(sideA) : 0, contactA, "body");
  jolt(b, approach, Math.abs(sideB) > 0.34 ? Math.sign(sideB) : 0, contactB, "body");
}
function createSprint() {
  const clock = new FixedLoop();
  const cars = [
    racer(start - 13, 2.54, 43, 21.1),
    racer(start - 6, -2.48, 39.4, 19.4),
    racer(start - 6, 2.48, 40.5, 19),
    racer(start - 13, -2.52, 38.8, 20.3)
  ];
  cars.slice(1).forEach((car, i) => {
    car.routeChoice = i;
  });
  const traffic = trafficPlan.map(({ distance, type, speed, direction = 1 }) => {
    const s = start + distance, car = racer(s, trafficLane(course, s, direction), speed, 9.5, models[type], direction);
    car.speed = speed;
    car.vx = Math.sin(car.heading) * speed;
    car.vz = -Math.cos(car.heading) * speed;
    car.gear = 1;
    return car;
  });
  const vehicles = cars.concat(traffic);
  const player = cars[0];
  const camera = { yaw: -player.heading, fov: 49, roll: 0, pitch: 0, dist: 9 };
  let elapsed = 0, places = 0, done = false;
  const simulation = {
    cars,
    advance(real, control = empty) {
      clock.advance(real, (dt, t) => {
        if (t < countIn) return;
        if (!done) elapsed = t - countIn;
        vehicles.forEach((car, index) => {
          if (index > 0 && !car.civilian) car.catchup = clamp((-player.z + car.z - 65) * 0.018, 0, 4.5);
          const input2 = car.civilian ? civilianInput(car, vehicles) : car.place ? { ...empty, brake: 0.25 } : index ? botInput(car, vehicles, t - countIn, dt) : control;
          drive(car, input2, dt, index === 0 && !car.place);
          const laneError = car.lane - (car.x - bend(-car.z));
          turnSignal(car, index === 0 ? input2.steer : !car.civilian && Math.abs(laneError) > 1.2 ? Math.sign(laneError) : 0, dt);
          const lateral = car.vx * Math.cos(car.heading) + car.vz * Math.sin(car.heading);
          const corner = clamp(car.steer * car.speed * 0.21 + lateral * 0.075, -1, 1);
          car.roll = follow(car.roll, corner * 0.037, 8, dt);
          car.pitch = follow(car.pitch, clamp(car.acceleration, -18, 17) * -195e-5 - car.boostKick * 0.027, 8, dt);
        });
        for (let i = 0; i < vehicles.length; i++) for (let j = i + 1; j < vehicles.length; j++) touch(vehicles[i], vehicles[j]);
        for (const car of vehicles) rail(car);
        const finishers = cars.filter((car) => !car.place && -car.z >= start + length2 * lapCount).sort((a, b) => a.z - b.z);
        for (const car of finishers) {
          car.place = ++places;
          car.elapsed = t - countIn;
        }
        done = Boolean(player.place);
        const velocity = player.speed > 3 && !player.reverse ? Math.atan2(player.vx, -player.vz) : player.heading;
        const yaw = -player.heading - angleDelta(velocity - player.heading) * 0.22 - angleDelta(laneHeading(-player.z + 7, player.shortcut) - player.heading) * 0.12;
        camera.yaw = follow(camera.yaw, camera.yaw + angleDelta(yaw - camera.yaw), 6.8, dt);
        const speed = clamp(player.speed / 44, 0, 1);
        camera.fov = follow(camera.fov, 49 + speed ** 1.5 * 10 + clamp(player.acceleration, 0, 22) * 0.26 + player.boostForce * 7 - player.impact * 3, 6.4, dt);
        camera.roll = follow(camera.roll, player.roll * 0.36, 5.4, dt);
        camera.pitch = follow(camera.pitch, clamp(player.acceleration * 75e-5, -0.013, 0.013), 4.7, dt);
        camera.dist = follow(camera.dist, 8.26 + Math.max(0, 1 - player.speed / 25) * 0.74 + clamp(player.acceleration * 0.042, -0.48, 0.89) + player.boostKick * 0.42, 4.8, dt);
      });
    },
    pose(base2, rearView2 = false) {
      const { yaw, fov, dist, roll } = camera;
      const shake = player.impact * (0.1 * Math.sin(clock.t * 58) - player.hitSide * 0.21);
      const look = 2.48 + Math.min(0.76, player.speed * 0.021);
      const pitch = 0.141 + shake * 0.16 + camera.pitch;
      const worldYaw = yaw + loopFrame(-player.z).yaw + (rearView2 ? Math.PI : 0);
      const [x, , z] = loopPoint([player.x, 0, player.z]);
      const target = [x - Math.sin(worldYaw) * look, 1.27, z - Math.cos(worldYaw) * look];
      return { ...base2, yaw: worldYaw, pitch, dist, roll, target, fov: fov * Math.PI / 180 };
    },
    trackPosition() {
      return wrap(-player.z);
    },
    renderCars() {
      return vehicles.map((car) => {
        const progress = -car.z, { yaw } = loopFrame(progress);
        const c = Math.cos(yaw), s = Math.sin(yaw);
        const [x, , z] = loopPoint([car.x, 0, car.z]);
        const lateral = car.x - laneCenter(progress, car.shortcut);
        const shoulderStart = shoulderEdge(progress, lateral, car.shortcut);
        const worldContact = (contact) => {
          if (!contact) return;
          const [cx, , cz] = loopPoint([contact.x, 0, contact.z]);
          const frame2 = loopFrame(-contact.z);
          const along = Math.cos(frame2.yaw), across = Math.sin(frame2.yaw);
          return { x: cx, z: cz, nx: contact.nx * along + contact.nz * across, nz: contact.nz * along - contact.nx * across };
        };
        return {
          ...car,
          x,
          z,
          yaw: yaw - car.heading,
          vx: car.vx * c + car.vz * s,
          vz: car.vz * c - car.vx * s,
          lateral,
          shoulderStart,
          hitContact: worldContact(car.hitContact),
          scrapeContact: worldContact(car.scrapeContact),
          signal: car.indicatorAge % 0.74 < 0.41 ? car.indicator : 0
        };
      });
    },
    engineAudio(pose) {
      const cx = Math.cos(pose.yaw), sx = Math.sin(pose.yaw), back = pose.dist * Math.cos(pose.pitch);
      const px = pose.target[0] + sx * back, pz = pose.target[2] + cx * back;
      const earY = pose.target[1] + pose.dist * Math.sin(pose.pitch);
      const worldVelocity = (car) => {
        const { yaw } = loopFrame(-car.z), c = Math.cos(yaw), s = Math.sin(yaw);
        return [car.vx * c + car.vz * s, car.vz * c - car.vx * s];
      };
      const [listenerX, listenerZ] = worldVelocity(player);
      return vehicles.slice(1).map((car, i) => {
        const [x, , z] = loopPoint([car.x, 0, car.z]);
        const dx = x - px, dz = z - pz, y = 0.72 - earY, distance = Math.hypot(dx, y, dz);
        const [sourceX, sourceZ] = worldVelocity(car);
        const radial = (vx, vz) => (vx * dx + vz * dz) / Math.max(4, distance);
        const doppler = clamp((343 + radial(listenerX, listenerZ)) / (343 + radial(sourceX, sourceZ)), 0.86, 1.16);
        const position = [dx * cx - dz * sx, y, dx * sx + dz * cx];
        return {
          id: i,
          distance,
          position,
          doppler,
          pan: clamp(position[0] / Math.max(7, distance), -0.92, 0.92),
          rpm: car.rpm,
          load: car.load,
          civilian: car.civilian
        };
      }).filter((car) => car.distance < 118).sort((a, b) => a.distance - b.distance).slice(0, 5);
    },
    hud() {
      return {
        count: Math.max(0, Math.ceil(countIn - clock.t)),
        elapsed,
        speed: Math.round(player.speed * 3.6),
        rank: player.place || 1 + cars.filter((car) => car !== player && (car.place || car.z < player.z)).length,
        lap: clamp(1 + Math.floor((-player.z - start) / length2), 1, lapCount),
        lapCount,
        progress: clamp((-player.z - start) / (length2 * lapCount), 0, 1),
        boost: player.boost,
        boosting: player.boosting,
        boostForce: player.boostForce,
        done,
        rpm: player.rpm,
        load: player.load,
        gear: player.reverse ? -1 : player.gear + 1,
        shift: player.shift,
        shiftId: player.shiftId,
        shiftDirection: player.shiftDirection,
        shiftPower: player.shiftPower,
        throttle: player.throttle,
        slip: player.slip,
        scrape: player.scrape,
        braking: player.braking,
        brakePedal: player.brakePedal,
        gravel: gravelContact(player),
        hit: player.hit,
        hitStrength: player.hitStrength,
        hitSide: player.hitSide,
        hitSurface: player.hitSurface
      };
    }
  };
  return simulation;
}

// <stdin>
var renderer;
var context;
var device;
var base;
var race = createSprint();
var input;
var running = false;
var hidden = false;
var pending = false;
var faulted = false;
var previous = 0;
var lastHud = -Infinity;
var lastDraw = -Infinity;
var blur = true;
var headlights = true;
var night = false;
var rearView = false;
var lastSectionUpdate = -Infinity;
var loaded = /* @__PURE__ */ new Set();
var loading = /* @__PURE__ */ new Map();
var retryAfter = /* @__PURE__ */ new Map();
var needed = /* @__PURE__ */ new Set();
var queue = [];
var aspect = 16 / 9;
var request = (path, signal) => fetch(path, { signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(55e3)]) : AbortSignal.timeout(55e3) });
function section(id) {
  if (loaded.has(id)) return Promise.resolve();
  if (loading.has(id)) return loading.get(id).pending;
  const controller = new AbortController();
  const pending2 = request("./sprint-section/" + id + ".bin.gz", controller.signal).then((response) => {
    if (!response.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0443\u0447\u0430\u0441\u0442\u043E\u043A \u0442\u0440\u0430\u0441\u0441\u044B");
    return readGeometry(response);
  }).then((bytes) => {
    if (!needed.has(id) || faulted || controller.signal.aborted) return;
    renderer.addSection(id, bytes);
    loaded.add(id);
    retryAfter.delete(id);
  }).catch((error) => {
    if (controller.signal.aborted) return;
    retryAfter.set(id, performance.now() + 1800);
    throw error;
  }).finally(() => {
    loading.delete(id);
    queueMicrotask(pump);
  });
  loading.set(id, { controller, pending: pending2 });
  return pending2;
}
function pump() {
  if (faulted || hidden) return;
  for (const { id } of queue) {
    if (loading.size >= 3) return;
    if (!needed.has(id) || loaded.has(id) || loading.has(id) || performance.now() < (retryAfter.get(id) ?? 0)) continue;
    void section(id).catch(() => {
    });
  }
}
function viewPriority({ bounds, point }, pose, aspect2, retained) {
  const { yaw, target, pitch, dist, fov } = pose;
  const sin = Math.sin(yaw), cos = Math.cos(yaw), back = dist * Math.cos(pitch);
  const eyeX = target[0] + sin * back, eyeZ = target[2] + cos * back;
  const [left, near, right, far] = bounds;
  const cx = (left + right) * 0.5 - eyeX, cz = (near + far) * 0.5 - eyeZ;
  const rx = (right - left) * 0.5, rz = (far - near) * 0.5;
  const dot = (x, z) => cx * x + cz * z;
  const spread = (x, z) => rx * Math.abs(x) + rz * Math.abs(z);
  const forward = dot(-sin, -cos);
  if (forward + spread(-sin, -cos) <= 0) return Infinity;
  const distance = Math.hypot(Math.max(left - eyeX, 0, eyeX - right), Math.max(near - eyeZ, 0, eyeZ - far));
  if (distance > (retained ? 865 : 760)) return Infinity;
  const field = Math.tan(fov * 0.5) * aspect2 + (retained ? 0.3 : 0.17);
  for (const side of [-1, 1]) {
    const x = side * cos + field * sin, z = -side * sin + field * cos;
    if (dot(x, z) - spread(x, z) > (retained ? 34 : 18)) return Infinity;
  }
  const px = point[0] - eyeX, pz = point[2] - eyeZ;
  return distance + Math.min(90, Math.abs(px * cos - pz * sin) * 0.25) + Math.max(0, -forward) * 0.12;
}
function updateSections(waitNear = false) {
  if (!base.sections?.length) return Promise.resolve();
  const pose = race.pose(base, rearView);
  needed = /* @__PURE__ */ new Set();
  queue = [];
  base.sections.forEach((section2, id) => {
    const priority = viewPriority(section2, pose, aspect, loaded.has(id));
    if (!Number.isFinite(priority)) return;
    needed.add(id);
    queue.push({ id, priority });
  });
  for (const [id, { controller }] of loading) if (!needed.has(id)) controller.abort();
  for (const id of loaded) {
    if (needed.has(id)) continue;
    renderer.removeSection(id);
    loaded.delete(id);
  }
  queue.sort((a, b) => a.priority - b.priority);
  const ready = waitNear ? Promise.all(queue.slice(0, 2).map(({ id }) => section(id))) : Promise.resolve();
  pump();
  return ready;
}
function render(now) {
  const pose = race.pose(base, rearView);
  renderer.draw(
    context.getCurrentTexture().createView(),
    pose,
    now / 1e3,
    race.renderCars(),
    { blur, headlights, night }
  );
  lastDraw = now;
  return pose;
}
function queueFrame() {
  if (faulted || hidden || pending || !renderer) return;
  pending = true;
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(frame);
  else setTimeout(() => frame(performance.now()), 16);
}
async function frame(now) {
  try {
    if (faulted || hidden || !running && now - lastDraw < 47) return;
    if (running) {
      race.advance(previous ? (now - previous) / 1e3 : 0, input);
      previous = now;
    }
    if (now - lastSectionUpdate > 160) {
      lastSectionUpdate = now;
      void updateSections().catch(() => {
      });
    }
    const pose = render(now);
    if (now - lastHud >= 60) {
      postMessage({ hud: { ...race.hud(), engines: race.engineAudio(pose) } });
      lastHud = now;
    }
    await device.queue.onSubmittedWorkDone();
    if (race.hud().done && race.hud().speed === 0) running = false;
  } catch (error) {
    fail(error.message);
  } finally {
    pending = false;
    queueFrame();
  }
}
function fail(message) {
  if (faulted) return;
  faulted = true;
  running = false;
  postMessage({ error: message });
}
async function initialize(canvas) {
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference: "high-performance" });
  if (!adapter) throw new Error("\u0414\u043B\u044F \u0437\u0430\u0435\u0437\u0434\u0430 \u043D\u0443\u0436\u0435\u043D \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0441 WebGPU");
  device = await adapter.requestDevice();
  device.addEventListener("uncapturederror", ({ error }) => fail(error.message));
  device.lost.then(({ message }) => fail(message || "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 GPU \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E"));
  const [geometry, camera] = await Promise.all([request("./sprint.bin.gz"), request("./sprint-camera.json")]);
  if (!geometry.ok || !camera.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0442\u0440\u0430\u0441\u0441\u0443");
  base = await camera.json();
  aspect = canvas.width / canvas.height;
  const format = navigator.gpu.getPreferredCanvasFormat();
  context = canvas.getContext("webgpu");
  if (!context) throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u043F\u043E\u0442\u043E\u043A\u0435");
  context.configure({ device, format, alphaMode: "opaque" });
  renderer = await createSceneRenderer(
    device,
    await readGeometry(geometry),
    { width: canvas.width, height: canvas.height, format, race: true }
  );
  await updateSections(true);
  render(0);
  await device.queue.onSubmittedWorkDone();
  postMessage({ ready: true, hud: race.hud() });
  queueFrame();
}
self.onmessage = ({ data }) => {
  if (data.canvas) initialize(data.canvas).catch((error) => fail(error.message));
  if (data.input) input = data.input;
  if (typeof data.blur === "boolean") blur = data.blur;
  if (typeof data.headlights === "boolean") headlights = data.headlights;
  if (typeof data.night === "boolean") night = data.night;
  if (typeof data.rearView === "boolean" && rearView !== data.rearView) {
    rearView = data.rearView;
    if (renderer) {
      void updateSections();
      queueFrame();
    }
  }
  if (data.reset && renderer) {
    race = createSprint();
    renderer.resetRaceEffects();
    previous = 0;
    running = false;
    lastHud = -Infinity;
    const current = race;
    updateSections(true).then(() => {
      if (race !== current || faulted) return;
      running = true;
      queueFrame();
    }).catch((error) => fail(error.message));
  }
  if (typeof data.hidden === "boolean") {
    hidden = data.hidden;
    previous = 0;
    queueFrame();
  }
};
async function readGeometry(response) {
  if (!response.ok || !response.body) throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430");
  const bytes = response.body.pipeThrough(new DecompressionStream("gzip"));
  return new Response(bytes).arrayBuffer();
}
