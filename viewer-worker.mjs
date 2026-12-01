
async function pagesFetch(path, options) {
  const isBinary = path.endsWith('.bin') || path.startsWith('/sprint-section/');
  const file = path.startsWith('/sprint-section/') ? path.slice(1) + '.bin.gz'
    : path.slice(1) + (isBinary ? '.gz' : '.json');
  const response = await fetch('./' + file + '?v=bad52daebffa', options);
  return isBinary && response.ok
    ? new Response(response.body.pipeThrough(new DecompressionStream('gzip')))
    : response;
}
// ../ink-studio-super-lab/scene-kit/player/camera.js
var FRAMED = 3 / 2;
var TILT_LIMIT = 86 * Math.PI / 180;
function viewFrom(header, yaw, pitch, zoom) {
  const distance = header.camDist / zoom, back = [Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)], level = Math.hypot(back[0], back[2]), right = [back[2] / level, 0, -back[0] / level], up = [back[1] * right[2] - back[2] * right[1], back[2] * right[0] - back[0] * right[2], back[0] * right[1] - back[1] * right[0]], [x, y, z] = header.camTarget;
  return { eye: [x + distance * back[0], y + distance * back[1], z + distance * back[2]], right, up, back, distance };
}

// ../ink-studio-super-lab/scene-kit/scenes/coastal-race/sprint-effects.mjs
var maxParticles = 420;
var clamp01 = (value) => Math.max(0, Math.min(1, value));
function createRaceEffects(carCount, damage) {
  const particles = [];
  let marks = [];
  let lastTime;
  let sequence = 0;
  let speedEffect = 0, boostEffect = 0;
  let rocketTrails = /* @__PURE__ */ new Map();
  function emit(x, y, z, kind, vx, vy, vz, size, life, yaw = 0, shape = 0.65, spin = 0) {
    if (particles.length === maxParticles) particles.shift();
    particles.push({ x, y, z, kind, vx, vy, vz, size, life, yaw, shape, spin, age: 0 });
  }
  function chip(index, point, car, original, strength, scraping) {
    if (!damage) return;
    const c = Math.cos(car.yaw), s = Math.sin(car.yaw);
    const dx = point.x - car.x, dz = point.z - car.z;
    const local = [dx * c - dz * s, (scraping ? 0.43 : 0.5) + strength * 0.19 - original.origin[1], dx * s + dz * c];
    const normal = [point.nx * c - point.nz * s, 0, point.nx * s + point.nz * c];
    const removed = damage.strike(index, local, normal, strength, scraping);
    let fragments = removed;
    if (!scraping && strength > 0.52) {
      const clusters = /* @__PURE__ */ new Map();
      for (const voxel of removed) {
        const key = voxel.pos.map((n) => Math.floor(n / 0.095)).join(",") + "," + voxel.material;
        const group = clusters.get(key);
        if (group) {
          group.cells++;
          continue;
        }
        clusters.set(key, { ...voxel, cells: 1 });
      }
      fragments = [...clusters.values()];
    }
    const count = Math.min(fragments.length, scraping ? 3 : Math.round(9 + strength * 35));
    const roll = car.roll ?? 0, pitch = car.pitch ?? 0;
    const cr = Math.cos(roll), sr = Math.sin(roll), cp = Math.cos(pitch), sp = Math.sin(pitch);
    for (let i = 0; i < count; i++) {
      const voxel = fragments[Math.floor((i + 0.5) * fragments.length / count)];
      const [x, y, z] = voxel.pos;
      const rx = x * cr - (y - 0.34) * sr, ry = x * sr + (y - 0.34) * cr;
      const rz = z * cp + ry * sp, py = original.origin[1] + 0.34 + ry * cp - z * sp;
      const px = car.x + rx * c + rz * s, pz = car.z + rz * c - rx * s;
      const seed = ++sequence, spread = Math.sin(seed * 7.13), lift = 0.5 + 0.5 * Math.sin(seed * 2.91);
      const kick = 0.58 + strength * 4.7 + lift * 1.5;
      const vx = (car.vx ?? 0) * (0.24 + 0.18 * lift) - point.nx * kick + point.nz * spread * (2 + strength * 4);
      const vz = (car.vz ?? 0) * (0.24 + 0.18 * lift) - point.nz * kick - point.nx * spread * (2 + strength * 4);
      emit(
        px,
        py,
        pz,
        7,
        vx,
        0.6 + lift * (1.8 + strength * 3.8),
        vz,
        Math.min(0.074, voxel.size * Math.cbrt(voxel.cells ?? 1) * (scraping ? 0.5 : 0.54 + strength * lift)),
        0.9 + lift * 1.45,
        seed * 0.43,
        original.palette[voxel.material][0],
        spread * 9.2
      );
    }
  }
  function sparks(point, car, strength, count, y = 0.31) {
    for (let i = 0; i < count; i++) {
      const spread = Math.sin(++sequence * 2.42);
      const kick = 1.7 + strength * 2.6 + Math.abs(spread) * 1.7;
      const vx = (car.vx ?? 0) * 0.28 + point.nx * kick - point.nz * spread * 1.6;
      const vz = (car.vz ?? 0) * 0.28 + point.nz * kick + point.nx * spread * 1.6;
      emit(
        point.x,
        y + spread * 0.09,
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
  function combatEffects(frame, camera2, cars) {
    const nextTrails = /* @__PURE__ */ new Map();
    for (const shot of frame?.shots ?? []) {
      if (shot.kind !== "rocket") continue;
      const x = shot.x - shot.nx * 0.75, z = shot.z - shot.nz * 0.75;
      const previous = rocketTrails.get(shot.id);
      const gap = previous ? Math.hypot(x - previous.x, z - previous.z) : 1;
      if (gap < 0.32) {
        nextTrails.set(shot.id, previous);
        continue;
      }
      const count = previous ? Math.min(5, Math.ceil(gap / 0.49)) : 1;
      for (let i = 1; i <= count; i++) {
        const blend = i / count, grain = Math.sin(++sequence * 4.89);
        const px = previous ? previous.x + (x - previous.x) * blend : x;
        const pz = previous ? previous.z + (z - previous.z) * blend : z;
        emit(
          px + grain * 0.067,
          1.06,
          pz,
          15,
          -shot.nx * 0.48,
          0.32 + grain * 0.09,
          -shot.nz * 0.48,
          0.092 + Math.abs(grain) * 0.053,
          0.48 + Math.abs(grain) * 0.23,
          sequence * 0.6
        );
      }
      nextTrails.set(shot.id, { x, z });
    }
    rocketTrails = nextTrails;
    for (const hit of frame?.effects ?? []) {
      const car = cars[hit.index];
      if (hit.kind === "bulletHit" || hit.kind === "blastHit") {
        const strength = hit.kind === "bulletHit" ? 0.19 : 0.66;
        chip(hit.index, hit, car, camera2.raceCars[hit.index], strength, false);
        sparks(hit, car, strength, hit.kind === "bulletHit" ? 4 : 12, 0.56);
      }
      if (hit.kind === "muzzle" || hit.kind === "launch") {
        const launch = hit.kind === "launch";
        emit(hit.x, launch ? 1.06 : 0.98, hit.z, 12, hit.nx * 3, 0.3, hit.nz * 3, launch ? 0.25 : 0.13, launch ? 0.14 : 0.065, 0, 0.88);
        if (launch) {
          emit(hit.x - hit.nx * 0.45, 0.94, hit.z - hit.nz * 0.45, 15, -hit.nx * 2, 0.46, -hit.nz * 2, 0.2, 0.54);
          emit(hit.x - hit.nx * 0.71, 0.88, hit.z - hit.nz * 0.71, 12, -hit.nx * 3, 0.26, -hit.nz * 3, 0.12, 0.12, 0, 0.45);
        }
      }
      if (hit.kind === "mineDrop") sparks(hit, {}, 0.26, 5, 0.13);
      if (hit.kind === "railHit") sparks(hit, {}, 0.24, 3, 0.65);
      if (hit.kind === "pickup") {
        for (let i = 0; i < 9; i++) emit(
          hit.x,
          0.58,
          hit.z,
          7,
          Math.cos(i) * 2,
          1.2 + Math.sin(i),
          Math.sin(i) * 2,
          0.043,
          0.32,
          i,
          11075558,
          3
        );
      }
      if (!["rocketBlast", "mineBlast", "wreck"].includes(hit.kind)) continue;
      const wreck = hit.kind === "wreck", mine = hit.kind === "mineBlast";
      const ground = mine ? 0.2 : 0.77;
      emit(hit.x, ground, hit.z, 12, 0, 0.95, 0, wreck ? 0.97 : mine ? 0.48 : 0.79, 0.14, 0, 0.98);
      for (let i = 0; i < (wreck ? 24 : 18); i++) {
        const yaw = i * 2.399 + hit.id * 0.8, speed = 2.3 + i % 5 * 1.02;
        const spread = mine ? (i % 7 / 6 - 0.5) * hit.halfWidth * 2 : 0;
        const x = mine ? hit.x + hit.nz * spread : hit.x, z = mine ? hit.z - hit.nx * spread : hit.z;
        const sx = Math.cos(yaw), sz = Math.sin(yaw);
        emit(
          x,
          ground + i % 3 * 0.14,
          z,
          i % 3 === 0 ? 12 : 15,
          sx * speed,
          0.8 + i % 4 * (mine ? 0.69 : 1.22),
          sz * speed,
          0.16 + i % 4 * 0.065,
          0.31 + i % 5 * 0.19,
          yaw,
          0.35
        );
        emit(
          x,
          ground + 0.06,
          z,
          3,
          sx * (speed + 4),
          1.4 + i % 4 * 0.93,
          sz * (speed + 4),
          0.037 + i % 3 * 0.01,
          0.28 + i % 5 * 0.047,
          yaw,
          1.22
        );
        if (i % 2 === 0) emit(x, 0.084, z, 2, sx * 7, 0.13, sz * 7, 0.17, 0.44, yaw);
      }
      if (!wreck) continue;
      const original = camera2.raceCars[hit.index], s = Math.sin(car.yaw), c = Math.cos(car.yaw);
      for (const voxel of damage.fragments(hit.index, 94)) {
        const [u, y, v] = voxel.pos, x = u * c + v * s, z = v * c - u * s;
        const angle = ++sequence * 2.399, kick = 2 + 3 * (0.5 + 0.5 * Math.sin(sequence * 2.7));
        emit(
          hit.x + x,
          original.origin[1] + y,
          hit.z + z,
          7,
          x * 1.7 + Math.cos(angle) * kick,
          2.1 + 3.8 * Math.abs(Math.sin(angle * 0.77)),
          z * 1.7 + Math.sin(angle) * kick,
          0.047 + Math.min(0.047, voxel.size),
          1.15 + Math.abs(Math.cos(angle)) * 1.45,
          angle,
          original.palette[voxel.material][0],
          Math.sin(angle) * 11
        );
      }
    }
  }
  function update(time, camera2, cars, frame) {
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
      const drag = p.kind === 3 || p.kind === 7 ? 1 : Math.exp(-dt * (p.kind === 6 ? 1.85 : 3.4));
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.vx *= drag;
      p.vz *= drag;
      if (p.kind === 3) p.vy -= dt * 7.4;
      if (p.kind === 7) {
        p.vy -= dt * 9.81;
        p.yaw += p.spin * dt;
        if (p.y < p.size) {
          p.y = p.size;
          p.vy = p.vy < -0.7 ? -p.vy * 0.34 : 0;
          const friction = Math.exp(-dt * 15);
          p.vx *= friction;
          p.vz *= friction;
          p.spin *= friction;
        }
      }
    }
    combatEffects(frame, camera2, cars);
    cars.forEach((car, i) => {
      const history = marks[i] ??= { smoke: 0, hit: 0, boost: false, jet: 0, sparkDelay: 0, rearContact: [], chipDelay: 0 };
      if (history.generation !== car.generation) {
        if (history.generation !== void 0) damage.reset(i);
        history.generation = car.generation;
        history.hit = car.generation ? car.hit : 0;
        history.rearContact = [];
      }
      if (car.dead) {
        history.hit = car.hit;
        history.boost = false;
        history.rearContact = [];
        return;
      }
      const original = camera2.raceCars[i];
      const s = Math.sin(car.yaw), c = Math.cos(car.yaw);
      const ax = original.rearAxle;
      const rear = ax ? Math.hypot(ax[0] - original.origin[0], ax[2] - original.origin[2]) : 1.25;
      const track = ax?.[3] ?? 0.91;
      const lateral = car.lateral ?? car.lane ?? 0;
      const side = Math.sign(lateral);
      const along = car.vx ?? 0, forward = car.vz ?? 0;
      if (car.health < 33 && (history.damageSmoke ?? 0) <= time) {
        emit(car.x + s * 0.82, 0.72, car.z + c * 0.82, 5, along * 0.09, 0.48, forward * 0.09, 0.115, 0.61);
        history.damageSmoke = time + 0.13;
      }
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
        chip(i, car.hitContact, car, original, strength, false);
        history.sparkDelay = 0.07;
        history.chipDelay = 0.16;
      }
      history.sparkDelay = Math.max(0, history.sparkDelay - dt);
      history.chipDelay = Math.max(0, history.chipDelay - dt);
      if (car.scrapeContact && (car.scrape ?? 0) > 0.24 && car.speed > 6 && history.sparkDelay === 0) {
        const point = car.scrapeContact;
        if (Math.hypot(point.x - car.x, point.z - car.z) < 3.1) {
          sparks(point, car, car.scrape * 0.62, 1 + Math.round(car.scrape * 3));
          history.sparkDelay = 0.05;
          if (history.chipDelay === 0) {
            chip(i, point, car, original, car.scrape, true);
            history.chipDelay = 0.23;
          }
        }
      }
      if (car.boosting && !history.boost) {
        for (const pipe of camera2.exhaust.slice(i * 4, i * 4 + 4)) {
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
        for (const pipe of camera2.exhaust.slice(i * 4, i * 4 + 4).filter((_, index) => index % 2 === 0)) {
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
    post(time, blur) {
      return [speedEffect, boostEffect, time, Number(blur)];
    },
    reset() {
      particles.length = 0;
      marks = Array(carCount);
      lastTime = void 0;
      rocketTrails.clear();
      speedEffect = 0;
      boostEffect = 0;
      sequence = 0;
    },
    capacity: maxParticles
  };
}

// ../ink-studio-super-lab/scene-kit/scenes/coastal-race/voxel-damage.mjs
var chunkSize = 24;
var axes2 = [[1, 2], [2, 0], [0, 1]];
var neighbours = [[-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1]];
var dirtyNeighbours = [[0, 0, 0], ...neighbours];
var levels = (axes) => axes.map((values) => values.length - 1);
function shapeFrom({ axes, runs }) {
  const size = levels(axes);
  const cells = new Uint8Array(size[0] * size[1] * size[2]);
  let cursor = 0;
  for (let i = 0; i < runs.length; i += 2) {
    const end = cursor + runs[i];
    cells.fill(runs[i + 1], cursor, end);
    cursor = end;
  }
  if (cursor !== cells.length) throw new Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043E\u0431\u044A\u0451\u043C \u0432\u043E\u043A\u0441\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u0443\u0437\u043E\u0432\u0430");
  const chunks = size.map((n) => Math.ceil(n / chunkSize));
  return { axes, size, chunks, cells };
}
var indexOf = (shape, x, y, z) => (y * shape.size[2] + z) * shape.size[0] + x;
function cellAt(shape, cells, p) {
  const [x, y, z] = p, [nx, ny, nz] = shape.size;
  return x >= 0 && y >= 0 && z >= 0 && x < nx && y < ny && z < nz ? cells[indexOf(shape, x, y, z)] : 0;
}
function chunkFaces(shape, cells, key) {
  const [nx, , nz] = shape.chunks;
  const start = [key % nx, Math.floor(key / (nx * nz)), Math.floor(key / nx) % nz].map((n) => n * chunkSize);
  const end = start.map((n, d) => Math.min(n + chunkSize, shape.size[d]));
  const result = [];
  const stride = [1, shape.size[0] * shape.size[2], shape.size[0]];
  for (let d = 0; d < 3; d++) {
    const [u, v] = axes2[d], width = end[u] - start[u], height = end[v] - start[v];
    const mask = new Uint8Array(width * height);
    for (const sign of [-1, 1]) for (let plane = start[d]; plane < end[d]; plane++) {
      const base = plane * stride[d] + start[u] * stride[u] + start[v] * stride[v];
      const neighbor = plane + sign < 0 || plane + sign >= shape.size[d] ? 0 : sign * stride[d];
      for (let j = 0; j < height; j++) for (let i = 0; i < width; i++) {
        const at = base + i * stride[u] + j * stride[v];
        mask[j * width + i] = neighbor && cells[at + neighbor] ? 0 : cells[at];
      }
      for (let j = 0; j < height; j++) for (let i = 0; i < width; i++) {
        const material = mask[j * width + i];
        if (!material) continue;
        let right = i + 1, bottom = j + 1;
        while (right < width && mask[j * width + right] === material) right++;
        rows: while (bottom < height) {
          for (let k = i; k < right; k++) if (mask[bottom * width + k] !== material) break rows;
          bottom++;
        }
        for (let row = j; row < bottom; row++) mask.fill(0, row * width + i, row * width + right);
        result.push(d, sign, plane + (sign > 0 ? 1 : 0), start[u] + i, start[v] + j, start[u] + right, start[v] + bottom, material);
      }
    }
  }
  return result;
}
function cellIndex(axis, value) {
  let a = 0, b = axis.length - 1;
  while (a + 1 < b) {
    const mid = a + b >> 1;
    if (axis[mid] <= value) a = mid;
    else b = mid;
  }
  return a;
}
var cellCenter = (axis, i) => (axis[i] + axis[i + 1]) * 0.5;
var protectedCell = ([x, y, z]) => Math.abs(x) < 0.45 && (y < 0.6 && Math.abs(z) < 0.92 || y < 0.32 && Math.abs(z) < 1.5);
function describe(shape, cells, x, y, z, index = indexOf(shape, x, y, z)) {
  const { axes } = shape;
  return {
    x,
    y,
    z,
    index,
    material: cells[index],
    pos: [cellCenter(axes[0], x), cellCenter(axes[1], y), cellCenter(axes[2], z)],
    size: Math.max(axes[0][x + 1] - axes[0][x], axes[1][y + 1] - axes[1][y], axes[2][z + 1] - axes[2][z])
  };
}
function dropLoose(body, removed) {
  const { shape, cells } = body, [nx, ny, nz] = shape.size;
  const stable = /* @__PURE__ */ new Set();
  const strikes = removed.length;
  let budget = 3700;
  function test(x, y, z) {
    if (x < 0 || y < 0 || z < 0 || x >= nx || y >= ny || z >= nz) return;
    const root = indexOf(shape, x, y, z);
    if (!cells[root] || stable.has(root)) return;
    const component = [root], queued = new Set(component);
    let supported = false;
    for (let i = 0; i < component.length; i++) {
      if (--budget <= 0 || component.length > 2400) {
        supported = true;
        break;
      }
      const id = component[i], a = id % nx, b = Math.floor(id / (nx * nz)), c = Math.floor(id / nx) % nz;
      if (stable.has(id) || protectedCell([cellCenter(shape.axes[0], a), cellCenter(shape.axes[1], b), cellCenter(shape.axes[2], c)])) {
        supported = true;
        break;
      }
      for (const [dx, dy, dz] of neighbours) {
        const u = a + dx, v = b + dy, w = c + dz;
        if (u < 0 || v < 0 || w < 0 || u >= nx || v >= ny || w >= nz) continue;
        const next = indexOf(shape, u, v, w);
        if (!cells[next] || queued.has(next)) continue;
        component.push(next);
        queued.add(next);
      }
    }
    for (const id of component) {
      if (supported) {
        stable.add(id);
        continue;
      }
      removed.push(describe(shape, cells, id % nx, Math.floor(id / (nx * nz)), Math.floor(id / nx) % nz, id));
      cells[id] = 0;
    }
  }
  for (let i = 0; i < strikes && budget > 0; i++) {
    const { x, y, z } = removed[i];
    for (const [dx, dy, dz] of neighbours) {
      if (budget <= 0) break;
      test(x + dx, y + dy, z + dz);
    }
  }
}
function peelTips(body, removed) {
  const { shape, cells } = body, [nx, ny, nz] = shape.size;
  const { axes } = shape;
  const initial = removed.length;
  const limit = initial + 500;
  for (let i = 0; i < removed.length && removed.length < limit; i++) {
    const cut = removed[i];
    for (const [dx, dy, dz] of neighbours) {
      const x = cut.x + dx, y = cut.y + dy, z = cut.z + dz;
      if (x < 0 || y < 0 || z < 0 || x >= nx || y >= ny || z >= nz) continue;
      const index = indexOf(shape, x, y, z);
      if (!cells[index]) continue;
      const row = nx * nz;
      const connected = Number(x > 0 && cells[index - 1] > 0) + Number(x + 1 < nx && cells[index + 1] > 0) + Number(y > 0 && cells[index - row] > 0) + Number(y + 1 < ny && cells[index + row] > 0) + Number(z > 0 && cells[index - nx] > 0) + Number(z + 1 < nz && cells[index + nx] > 0);
      if (connected > 1 || protectedCell([cellCenter(axes[0], x), cellCenter(axes[1], y), cellCenter(axes[2], z)])) continue;
      removed.push(describe(shape, cells, x, y, z, index));
      cells[index] = 0;
    }
  }
}
function carve(body, point, normal, strength, scrape) {
  const { shape } = body, { axes, size } = shape;
  const cells = body.cells ?? shape.cells;
  const center = (d, i) => cellCenter(axes[d], i);
  const face = Math.abs(normal[0]) > Math.abs(normal[2]) ? 0 : 2;
  const sign = normal[face] >= 0 ? -1 : 1;
  const [u, v] = axes2[face];
  let impact, best = Infinity;
  const out = [0, 0, 0];
  for (let j = cellIndex(axes[v], point[v] - 0.38); j <= cellIndex(axes[v], point[v] + 0.38); j++) {
    for (let i = cellIndex(axes[u], point[u] - 0.38); i <= cellIndex(axes[u], point[u] + 0.38); i++) {
      out[u] = i;
      out[v] = j;
      for (let k = sign > 0 ? size[face] - 1 : 0; k >= 0 && k < size[face]; k -= sign) {
        out[face] = k;
        if (!cellAt(shape, cells, out)) continue;
        const hit = out.map((n, d) => center(d, n));
        const depth2 = Math.abs(hit[face] - point[face]);
        if (depth2 > 0.83) break;
        const score = (hit[u] - point[u]) ** 2 + (hit[v] - point[v]) ** 2 + depth2 ** 2 * 0.27;
        if (score < best) {
          best = score;
          impact = hit;
        }
        break;
      }
    }
  }
  if (!impact) return [];
  const depth = scrape ? 0.035 + strength * 0.035 : 0.052 + strength * 0.33;
  const radius = face === 0 ? [depth, 0.095 + strength * 0.24, 0.145 + strength * 0.33] : [0.15 + strength * 0.37, 0.102 + strength * 0.25, depth];
  const fine = axes[0][1] - axes[0][0];
  const step = scrape || strength < 0.2 ? 1 : Math.max(2, Math.round((strength > 0.52 ? 0.097 : 0.054) / fine));
  const lo = impact.map((x, d) => Math.floor(cellIndex(axes[d], x - radius[d]) / step) * step);
  const hi = impact.map((x, d) => cellIndex(axes[d], x + radius[d]));
  const removed = [];
  for (let by = lo[1]; by <= hi[1]; by += step) for (let bz = lo[2]; bz <= hi[2]; bz += step) for (let bx = lo[0]; bx <= hi[0]; bx += step) {
    const start = [bx, by, bz];
    const end = start.map((n, d) => Math.min(n + step, size[d]));
    const scale = start.map((n, d) => (((axes[d][n] + axes[d][end[d]]) * 0.5 - impact[d]) / radius[d]) ** 2);
    const distance = scale[0] + scale[1] + scale[2];
    if (distance > 1.02 + 0.25 * Math.max(...scale)) continue;
    for (let y = by; y < end[1]; y++) for (let z = bz; z < end[2]; z++) for (let x = bx; x < end[0]; x++) {
      const index = indexOf(shape, x, y, z);
      if (!cells[index] || protectedCell([center(0, x), center(1, y), center(2, z)])) continue;
      removed.push(describe(shape, cells, x, y, z, index));
    }
  }
  if (!removed.length) return [];
  body.cells ??= cells.slice();
  for (const { index } of removed) body.cells[index] = 0;
  if (!scrape && strength > 0.42) {
    peelTips(body, removed);
    dropLoose(body, removed);
  }
  const [cx, , cz] = shape.chunks;
  for (const { x, y, z } of removed) {
    for (const [dx, dy, dz] of dirtyNeighbours) {
      const a = x + dx, b = y + dy, c = z + dz;
      if (a < 0 || b < 0 || c < 0 || a >= size[0] || b >= size[1] || c >= size[2]) continue;
      body.dirty.add(Math.floor(a / chunkSize) + cx * (Math.floor(c / chunkSize) + cz * Math.floor(b / chunkSize)));
    }
  }
  return removed;
}
function packChunk(faces, axes, palette, index) {
  let opaque = 0, glass = 0;
  for (let j = 7; j < faces.length; j += 8) {
    const style = palette[faces[j]][1];
    if (style === 3 || style === 16) glass += 84;
    else opaque += 84;
  }
  const data = new Float32Array(opaque + glass);
  let plainAt = 0, glassAt = opaque;
  const p = [0, 0, 0];
  for (let j = 0; j < faces.length; j += 8) {
    const d = faces[j], sign = faces[j + 1], plane = faces[j + 2], [u, v] = axes2[d];
    const [color, style] = palette[faces[j + 7]];
    const transparent = style === 3 || style === 16;
    let at = transparent ? glassAt : plainAt;
    const r = (color >>> 16) / 255, g = (color >>> 8 & 255) / 255, b = (color & 255) / 255;
    const order = sign > 0 ? [0, 1, 2, 0, 2, 3] : [0, 3, 2, 0, 2, 1];
    const a0 = axes[u][faces[j + 3]], b0 = axes[v][faces[j + 4]];
    const a1 = axes[u][faces[j + 5]], b1 = axes[v][faces[j + 6]];
    p[d] = axes[d][plane];
    for (const n of order) {
      p[u] = n === 1 || n === 2 ? a1 : a0;
      p[v] = n >= 2 ? b1 : b0;
      data[at] = p[0];
      data[at + 1] = p[1];
      data[at + 2] = p[2];
      data[at + 3] = d === 0 ? sign : 0;
      data[at + 4] = d === 1 ? sign : 0;
      data[at + 5] = d === 2 ? sign : 0;
      data[at + 6] = r;
      data[at + 7] = g;
      data[at + 8] = b;
      data[at + 9] = style;
      data[at + 12] = 1;
      data[at + 13] = index + 1;
      at += 14;
    }
    if (transparent) glassAt = at;
    else plainAt = at;
  }
  return { data, opaque };
}
function assemble(chunks) {
  let total = 0, opaque = 0;
  for (const chunk of chunks) {
    total += chunk.data.length;
    opaque += chunk.opaque;
  }
  const data = new Float32Array(total);
  let front = 0, back = opaque;
  for (const chunk of chunks) {
    data.set(chunk.data.subarray(0, chunk.opaque), front);
    data.set(chunk.data.subarray(chunk.opaque), back);
    front += chunk.opaque;
    back += chunk.data.length - chunk.opaque;
  }
  return { data, ranges: [opaque / 14, 0, 0, (total - opaque) / 14] };
}
function trimMounts(shape, vertices) {
  const low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < vertices.length; i += 7) for (let d2 = 0; d2 < 3; d2++) {
    low[d2] = Math.min(low[d2], vertices[i + d2]);
    high[d2] = Math.max(high[d2], vertices[i + d2]);
  }
  const d = high[0] - low[0] < high[2] - low[2] ? 0 : 2;
  const du = d === 0 ? 2 : 0;
  const side = Math.sign((low[d] + high[d]) * 0.5) || 1;
  const at = side > 0 ? high[d] + 0.025 : low[d] - 0.025;
  const near = cellIndex(shape.axes[d], at), far = cellIndex(shape.axes[d], at - side * 0.66);
  const mounts = /* @__PURE__ */ new Set(), p = [0, 0, 0];
  for (const a of [0.08, 0.25, 0.5, 0.75, 0.92]) for (const b of [0.1, 0.36, 0.64, 0.9]) {
    p[du] = cellIndex(shape.axes[du], low[du] + a * (high[du] - low[du]));
    p[1] = cellIndex(shape.axes[1], low[1] + b * (high[1] - low[1]));
    for (let i = near; side * (i - far) >= 0; i -= side) {
      p[d] = i;
      if (!cellAt(shape, shape.cells, p)) continue;
      mounts.add(indexOf(shape, ...p));
      break;
    }
  }
  return [...mounts];
}
function packTrim(vertices, palette, index) {
  let opaque = 0;
  for (let i = 6; i < vertices.length; i += 7) {
    const style = palette[vertices[i]][1];
    if (style !== 3 && style !== 16) opaque += 14;
  }
  const data = new Float32Array(vertices.length * 2);
  let front = 0, back = opaque;
  for (let i = 0; i < vertices.length; i += 7) {
    const [color, style] = palette[vertices[i + 6]];
    const glass = style === 3 || style === 16;
    const at = glass ? back : front;
    for (let j = 0; j < 6; j++) data[at + j] = vertices[i + j];
    data[at + 6] = (color >>> 16) / 255;
    data[at + 7] = (color >>> 8 & 255) / 255;
    data[at + 8] = (color & 255) / 255;
    data[at + 9] = style;
    data[at + 12] = 1;
    data[at + 13] = index + 1;
    if (glass) back += 14;
    else front += 14;
  }
  return { data, opaque };
}
function bodyMesh(body) {
  const trim = body.trim.filter((part) => !body.cells || !part.mounts.length || part.mounts.filter((index) => body.cells[index]).length >= part.mounts.length * 0.45);
  return assemble(body.chunks.concat(trim.map((part) => part.geometry)));
}
function createVoxelDamage(shells, cars, upload) {
  const shapes = shells.map((encoded) => {
    const shape = shapeFrom(encoded);
    const count = shape.chunks.reduce((a, b) => a * b, 1);
    shape.faces = Array.from({ length: count }, (_, key) => chunkFaces(shape, shape.cells, key));
    shape.trim = (encoded.trim ?? []).filter((vertices) => vertices.length).map((vertices) => ({ vertices, mounts: trimMounts(shape, vertices) }));
    return shape;
  });
  const bodies = cars.map(({ shape: index, palette }, car) => {
    const shape = shapes[index];
    const stock = shape.faces.map((faces) => packChunk(faces, shape.axes, palette, car));
    const trim = shape.trim.map(({ vertices, mounts }) => ({ geometry: packTrim(vertices, palette, car), mounts }));
    return { shape, palette, stock, trim, chunks: stock.slice(), cells: null, dirty: /* @__PURE__ */ new Set() };
  });
  bodies.forEach((body, i) => upload(i, bodyMesh(body)));
  return {
    strike(index, point, normal, strength, scrape = false) {
      return carve(bodies[index], point, normal, strength, scrape);
    },
    fragments(index, limit) {
      const body = bodies[index], { shape } = body;
      const cells = body.cells ?? shape.cells;
      const [nx, , nz] = shape.size, result = [];
      let seen = 0;
      for (let i = 0; i < cells.length; i += 19) {
        if (!cells[i]) continue;
        const slot = seen++ < limit ? seen - 1 : Math.floor(Math.random() * seen);
        if (slot >= limit) continue;
        result[slot] = describe(shape, cells, i % nx, Math.floor(i / (nx * nz)), Math.floor(i / nx) % nz, i);
      }
      return result;
    },
    flush() {
      bodies.forEach((body, i) => {
        if (!body.dirty.size) return;
        for (const key of body.dirty) {
          const faces = chunkFaces(body.shape, body.cells, key);
          body.chunks[key] = packChunk(faces, body.shape.axes, body.palette, i);
        }
        body.dirty.clear();
        upload(i, bodyMesh(body));
      });
    },
    reset(index) {
      bodies.forEach((body, i) => {
        if (!body.cells || index !== void 0 && i !== index) return;
        body.cells = null;
        body.chunks = body.stock.slice();
        body.dirty.clear();
        upload(i, bodyMesh(body));
      });
    }
  };
}

// ../ink-studio-super-lab/scene-kit/scenes/coastal-race/viewer-gpu.mjs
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
      let moon=normalize(vec3f(.20,.155,.955));
      let disk=smoothstep(.99932,.99958,dot(ray,moon));
      let shade=smoothstep(.99928,.99963,dot(ray,normalize(moon+vec3f(.012,.006,-.005))));
      let lunar=pow(max(0,dot(ray,moon)),325.0)*.065+disk*(.68+shade*.82);
      let clock=view.fillLight.w-floor(view.fillLight.w/53)*53;
      let phase=clamp((clock-19)/1.7,0,1);
      let streakTarget=normalize(vec3f(.23+phase*.38,.31-phase*.10,.94));
      let ribbon=normalize(vec3f(.35,-.10,-.06));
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
    let side=select(turnY(vertex.point-original.xyz,-original.w).x,vertex.point.x,
      vertex.axle.w>0 && vertex.axle.z==1);
    result.carCode=select(-index,index,side>=0);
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
  if(vertex.axle.w>0 && vertex.axle.z==1){
    point=original+turnY(point,heading);
    normal=turnY(normal,heading);
  }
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
  if(appearance.y==8 || appearance.y==10){ aspect=vec3f(1,.73,1); }
  if(appearance.y==9){ aspect=vec3f(.72,.70,3.3); }
  if(appearance.y==11){ aspect=vec3f(1,.27,1); }
  if(appearance.y==13){ aspect=vec3f(1,.26,1.03); }
  if(appearance.y==14){ aspect=vec3f(.88,.71,2.05); }
  if(appearance.y==15){ aspect=vec3f(1,.88,1.12); }
  if(appearance.y==7){
    let axis=normalize(vec3f(1,.45,.31));
    let turn=appearance.w*.82;
    let local=turnY(rotateAxle(corners[indices[index]],axis,turn),appearance.w);
    let normal=turnY(rotateAxle(normals[index/6],axis,turn),appearance.w);
    return project(puff.xyz+local*puff.w,normal,vec4f(appearance.xyz,22));
  }
  let local=turnY(corners[indices[index]]*aspect,appearance.w);
  return project(puff.xyz+local*puff.w,turnY(normals[index/6],appearance.w),vec4f(appearance.xyz,22));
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
    if(input.paint.y==7){
      let packed=u32(input.paint.z);
      let body=vec3f(f32(packed>>16u),f32((packed>>8u)&255u),f32(packed&255u))/255.0;
      let daylight=.35+sun*.65;
      let light=select(vec3f(daylight),vec3f(.28,.32,.42)*(.81+max(0,n.y)*.40),view.night.x>.5);
      return vec4f(linear(body)*light+vec3f(.012,.014,.019),input.paint.x);
    }
    if(input.paint.y==12){
      return vec4f(mix(vec3f(2.5,.57,.09),vec3f(3.2,2.4,1.3),input.paint.z),input.paint.x);
    }
    if(input.paint.y==15){
      return vec4f(mix(vec3f(.026,.031,.036),vec3f(.106,.103,.10),sun),input.paint.x);
    }
    if(input.paint.y>=8){
      let packed=u32(input.paint.z);
      let body=vec3f(f32(packed>>16u),f32((packed>>8u)&255u),f32(packed&255u))/255.0;
      if(input.paint.y==16){ return vec4f(linear(body)*(1.65+sun*.46),input.paint.x); }
      let light=select(.47+sun*.53,select(.48,.90,input.paint.y==10),view.night.x>.5);
      return vec4f(linear(body)*light,input.paint.x);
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
  let carId=u32(abs(input.carCode));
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
  if(carId>0) { drive=view.cars[carId-1u].drive; }
  let lampsOn=carId!=1u || view.race.w>.5;
  if(view.race.x>.5 && view.night.x>.5 && input.distance<106 &&
    style!=2 && style!=6 && style!=25 && style!=26){
    for(var i=0u;i<${carSlots}u;i++){
      let running=select(0.0,1.0,i!=0u || view.race.w>.5);
      let car=view.cars[i].current;
      if(car.y< -10.0){ continue; }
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
      if(car.y< -10.0){ continue; }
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
          (.70+max(0,dot(n,normalize(vec3f(.20,.155,.955))))*.30);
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
var resolveShader = (race) => `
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
  return ${race ? `(${raceNear}*${raceFar})/(${raceNear}+d*(${raceFar}-${raceNear}))` : ".1000501/(1.000501-d)"};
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
function fillExhaust(pipes, time, eye, instances, raceCars, cars, effects, combat, yaw, fireworks) {
  const puffs = [];
  const push = (values) => {
    const depth = (values[0] - eye[0]) ** 2 + (values[1] - eye[1]) ** 2 + (values[2] - eye[2]) ** 2;
    puffs.push({ depth, values });
  };
  for (const [x, y, z, size, alpha, color] of fireworks) push([x, y, z, size, alpha, 16, color, 0]);
  const cycle = 1.28;
  for (let i = 0; i < pipes.length; i++) {
    let { origin: [x, y, z], direction: [dx, dz] } = pipes[i];
    const car = cars?.[Math.floor(i / 4)];
    if (car?.dead) continue;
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
    const ball = p.kind === 2 || p.kind === 5 || p.kind === 15;
    const depth = (p.x - eye[0]) ** 2 + (p.y - eye[1]) ** 2 + (p.z - eye[2]) ** 2;
    const jet = p.kind === 6;
    const opacity = p.kind === 7 ? Math.min(1, 5 * (1 - age)) : jet ? 0.32 * Math.min(1, age * 11) * (1 - age) ** 1.55 : (p.kind === 4 ? 0.31 : ball ? 0.57 : 0.95) * (1 - age) ** (ball ? 1.45 : 0.85);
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
  if (combat) {
    for (const car of cars) {
      if (car.dead || Math.hypot(car.x - eye[0], car.z - eye[2]) > 74) continue;
      const c = Math.cos(car.yaw), s = Math.sin(car.yaw);
      const part = (x, y, z, size, kind, color) => push([car.x + x * c + z * s, y, car.z + z * c - x * s, size, 1, kind, color, car.yaw]);
      if (!car.civilian) {
        const x = car.width * 0.26, z = -car.length * 0.33;
        if (car.equipped?.gun) {
          part(-x, 0.88, z + 0.13, 0.175, 13, 3423045);
          part(-x, 1.01, z + 0.03, 0.14, 14, 5331815);
          part(-x - 0.155, 0.95, z + 0.22, 0.096, 14, 9139529);
          for (const offset of [-0.055, 0.055]) {
            part(-x + offset, 1.04, z - 0.29, 0.054, 9, 3357251);
            part(-x + offset, 1.04, z - 0.435, 0.052, 8, 9083043);
            part(-x + offset, 1.04, z - 0.485, 0.025, 8, 2106412);
          }
        }
        if (car.equipped?.rocket) {
          part(x, 0.9, z + 0.11, 0.22, 13, 3686474);
          part(x, 1.06, z - 0.02, 0.21, 14, 5857887);
          part(x, 1.068, z - 0.37, 0.222, 8, 12616269);
          part(x, 1.068, z - 0.52, 0.153, 8, 2303794);
          part(x, 1.068, z - 0.62, 0.079, 8, 14309182);
        }
        if (car.equipped?.mine) for (const offset of [-0.3, 0, 0.3]) {
          part(offset, 0.57, car.length * 0.48, 0.155, 13, 4739938);
          part(offset, 0.55, car.length * 0.53, 0.073, 10, 12880713);
        }
      }
      if (car === cars[0] || car.health === car.maxHealth || Math.hypot(car.x - eye[0], car.z - eye[2]) > 34) continue;
      for (let i = 0; i < 6; i++) {
        const u = (i - 2.5) * 0.2;
        push([
          car.x + Math.cos(yaw) * u,
          1.97,
          car.z - Math.sin(yaw) * u,
          0.095,
          1,
          11,
          (i + 0.3) / 6 < car.health / car.maxHealth ? 7661212 : 3423046,
          yaw
        ]);
      }
    }
    for (const shot of combat.shots) {
      const angle = Math.atan2(shot.nx, shot.nz);
      if (shot.kind === "mine") {
        const half = shot.halfWidth;
        const beacon = !shot.armed ? 16762737 : Math.sin(shot.age * 15) > -0.25 ? 16734263 : 9189426;
        for (let lane = 0; lane < 7; lane++) {
          const offset = (lane - 3) * half * 2 / 7;
          const x = shot.x + shot.nz * offset, z = shot.z - shot.nx * offset;
          push([x, 0.055, z, half / 7, 1, 13, lane % 2 ? 4936542 : 3160129, angle]);
          push([x, 0.13, z, 0.083, 1, 8, lane % 2 ? 12291145 : 9937320, angle]);
          if (lane === 0 || lane === 3 || lane === 6) push([x, 0.213, z, 0.051, 1, 10, beacon, angle]);
        }
      } else if (shot.kind === "rocket") {
        const part = (distance, y, size, kind, color, alpha = 1) => push([shot.x + shot.nx * distance, y, shot.z + shot.nz * distance, size, alpha, kind, color, angle]);
        part(0, 1.06, 0.14, 14, 16049095);
        part(0.29, 1.06, 0.117, 8, 15096120);
        part(0.41, 1.06, 0.077, 8, 16745296);
        part(-0.24, 1.06, 0.17, 8, 10767924);
        for (let i = 0; i < 4; i++) part(-0.36 - i * 0.16, 1.06, 0.15 - i * 0.022, 12, 0.95 - i * 0.22, 0.98 - i * 0.18);
      } else {
        push([shot.x, 0.97, shot.z, 0.07, 0.95, 9, 16768133, angle]);
      }
    }
    for (const item of combat.drops) {
      const size = item.weapon ? 1 : 0.79, angle = item.age * 1.55;
      const base = 0.31 + Math.sin(item.age * 3.5) * 0.065;
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const color = {
        gun: 16760129,
        rocket: 16344403,
        mine: 12753641,
        repair: 6739048,
        ammo: 14655819,
        nitro: 5038575
      }[item.kind];
      const ivory = 16771500;
      const cube = (u, y, v, r, kind, paint) => push([item.x + (u * cos + v * sin) * size, base + y * size, item.z + (v * cos - u * sin) * size, r * size, 1, kind, paint, angle]);
      push([item.x, 0.022, item.z, 0.51 * size, 0.48, 11, color, angle]);
      cube(0, 0, 0, 0.36, 13, 1978422);
      cube(0, 0.14, 0, 0.374, 13, ivory);
      cube(0, 0.24, 0, 0.382, 13, 3294025);
      cube(0, 0.35, 0, 0.34, 13, color);
      for (const a of [-1, 1]) for (const b of [-1, 1]) {
        cube(a * 0.29, 0.08, b * 0.29, 0.086, 8, color);
        cube(a * 0.29, 0.25, b * 0.29, 0.086, 8, color);
      }
      if (item.kind === "gun") {
        for (const u of [-0.125, 0.125]) cube(u, 0.47, 0, 0.113, 14, color);
      } else if (item.kind === "ammo" || item.kind === "mine") {
        for (const u of [-0.19, 0, 0.19]) {
          cube(u, 0.45, 0, 0.082, 8, color);
          cube(u, 0.55, 0, 0.072, 8, item.kind === "ammo" ? ivory : color);
          if (item.kind === "mine") cube(u, 0.63, 0, 0.043, 8, ivory);
        }
      } else {
        const glyph = {
          rocket: [[0, -2], [-1, -1], [0, -1], [1, -1], [0, 0], [0, 1]],
          repair: [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]],
          nitro: [[0, -2], [0, -1], [-1, 0], [0, 0], [1, 0], [0, 1], [-1, 2]]
        }[item.kind];
        for (const [a, b] of glyph) cube(a * 0.105, 0.462, b * 0.105, 0.062, 10, ivory);
      }
    }
  }
  puffs.sort((a, b) => b.depth - a.depth);
  const count = Math.min(puffs.length, instances.length / 8);
  for (let i = 0; i < count; i++) instances.set(puffs[i].values, i * 8);
  return count;
}
async function createSceneRenderer(device2, bytes, { width, height, format, studio: studio2 = false, race = false }) {
  const headerSize = 24;
  const stride = 56;
  const signature = race ? 1129468467 : 1129469491;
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
  let effects, voxelDamage;
  const hdrFormat = "rgba16float";
  const hdrColor = device2.createTexture({
    size: [width, height],
    format: hdrFormat,
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
  }).createView();
  const shadowDepth = { format: "depth24plus", depthWriteEnabled: true, depthCompare: "less" };
  const depthStencil = race ? { format: "depth32float", depthWriteEnabled: true, depthCompare: "greater" } : shadowDepth;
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
  const resolveModule = device2.createShaderModule({ code: resolveShader(race) });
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
  function draw2(target, camera2, time = 0, cars, { blur = true, headlights = true, night = false, combat, fireworks = [] } = {}) {
    if (race && !voxelDamage) {
      voxelDamage = createVoxelDamage(camera2.voxelShells, camera2.raceCars, (index, { data: data2, ranges }) => {
        const key = "car-shell-" + index;
        let entry = chunks.get(key);
        if (!entry || entry.capacity < data2.byteLength) {
          entry?.vertices.destroy();
          const capacity = Math.max(56, Math.ceil(data2.byteLength * 1.2 / 56) * 56);
          const vertices = device2.createBuffer({ size: capacity, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST });
          entry = { vertices, capacity, ranges };
          chunks.set(key, entry);
        }
        entry.ranges = ranges;
        if (data2.byteLength) device2.queue.writeBuffer(entry.vertices, 0, data2);
      });
      effects = createRaceEffects(carSlots, voxelDamage);
    }
    if (!shadowsReady) {
      const sun = unit(camera2.keyDirection);
      const fill = unit(camera2.fillDirection);
      const across = unit(cross([0, 1, 0], sun));
      const vertical = cross(sun, across);
      data.set([...sun, height, ...across, width, ...vertical, Number(studio2), ...fill, 0], 16);
    }
    const { right, up, back, eye } = viewFrom({ camDist: camera2.dist, camTarget: camera2.target }, camera2.yaw, camera2.pitch, 1);
    const f = camera2.orthoHeight ? 2 / camera2.orthoHeight : 1 / Math.tan(camera2.fov * 0.5);
    const angle = camera2.roll ?? 0, c = Math.cos(angle), s = Math.sin(angle);
    const bankedRight = right.map((value, i) => value * c + up[i] * s);
    const bankedUp = up.map((value, i) => value * c - right[i] * s);
    data.set([...bankedRight, f * height / width, ...bankedUp, f, ...back, Number(Boolean(camera2.orthoHeight)), ...eye, -camera2.pitch * 0.9], 0);
    data[31] = time;
    if (race) {
      const player = cars[0];
      data[nightOffset] = Number(night);
      data.fill(0, nightOffset + 4);
      if (night) {
        const near = (camera2.streetLights ?? []).map((point) => ({
          point,
          distance: Math.hypot(point[0] - eye[0], point[2] - eye[2])
        })).filter((light) => light.distance < 104).sort((a, b) => a.distance - b.distance).slice(0, lampSlots);
        near.forEach(({ point }, i) => data.set([...point, 1], nightOffset + 4 + i * 4));
      }
      data.set([1, player.x - Math.sin(player.yaw) * 22, player.z - Math.cos(player.yaw) * 22, Number(headlights)], 32);
      effects.update(time, camera2, cars, combat);
      voxelDamage.flush();
      cars.forEach((car, i) => {
        const { origin, yaw } = camera2.raceCars[i];
        const braking = car.reverse ? -1 : car.braking ?? 0;
        data.set([
          ...origin,
          yaw,
          car.x,
          car.dead ? -100 : origin[1],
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
      device2.queue.writeBuffer(effectUniform, 0, new Float32Array(effects.post(time, blur)));
    }
    device2.queue.writeBuffer(uniform, 0, data);
    let smoke = 0;
    if (!studio2 && camera2.exhaust?.length) {
      if (!smokeBuffer) {
        smokeData = new Float32Array((camera2.exhaust.length * (puffsPerPipe + (race ? 4 : 0)) + (effects?.capacity ?? 0) + (race ? 320 : 0)) * 8);
        smokeBuffer = device2.createBuffer({ size: smokeData.byteLength, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST });
      }
      smoke = fillExhaust(camera2.exhaust, time, eye, smokeData, camera2.raceCars, cars, effects?.particles, combat, camera2.yaw, fireworks);
      device2.queue.writeBuffer(smokeBuffer, 0, smokeData, 0, smoke * 8);
    }
    const encoder = device2.createCommandEncoder();
    if (race || !shadowsReady) {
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
      depthStencilAttachment: depthAttachment(depth, race ? 0 : 1)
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
  return { draw: draw2, addSection, removeSection, resetRaceEffects() {
    effects?.reset();
    voxelDamage?.reset();
  } };
}

// ../ink-studio-super-lab/scene-kit/scenes/coastal-race/viewer-worker.mjs
var renderer;
var canvas;
var camera;
var device;
var pending;
var studio;
var paused;
var startTime;
var lastFrame = -Infinity;
function draw(now) {
  renderer.draw(canvas.getCurrentTexture().createView(), camera, (now - startTime) / 1e3);
}
function schedule() {
  if (pending || !renderer || paused) return;
  pending = true;
  const frame = async () => {
    const renderedCamera = camera;
    try {
      const now = performance.now();
      if (!paused && (studio || now - lastFrame >= 31)) {
        draw(now);
        lastFrame = now;
        await device.queue.onSubmittedWorkDone();
      }
    } catch (error) {
      paused = true;
      self.postMessage({ error: error.message });
    } finally {
      pending = false;
      if (!studio || renderedCamera !== camera) schedule();
    }
  };
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(frame);
  else setTimeout(frame, 16);
}
async function initialize(message) {
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference: "high-performance" });
  if (!adapter) throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435");
  device = await adapter.requestDevice();
  device.addEventListener("uncapturederror", (event) => self.postMessage({ error: event.error.message }));
  device.lost.then(({ message: message2 }) => self.postMessage({ error: message2 || "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 GPU \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E" }));
  const response = await pagesFetch(message.studio ? "/car.bin" : "/scene.bin", { signal: AbortSignal.timeout(12e3) });
  if (!response.ok) throw new Error("\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430");
  const format = navigator.gpu.getPreferredCanvasFormat();
  canvas = message.canvas.getContext("webgpu");
  if (!canvas) throw new Error("WebGPU \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u043F\u043E\u0442\u043E\u043A\u0435");
  canvas.configure({ device, format, alphaMode: "opaque" });
  camera = message.camera;
  studio = message.studio;
  renderer = await createSceneRenderer(device, await response.arrayBuffer(), {
    width: message.canvas.width,
    height: message.canvas.height,
    format,
    studio: message.studio
  });
  startTime = performance.now();
  draw(startTime);
  await device.queue.onSubmittedWorkDone();
  self.postMessage({ ready: true });
  if (!studio) schedule();
}
self.onmessage = ({ data }) => {
  if (data.canvas) initialize(data).catch((error) => self.postMessage({ error: error.message }));
  else if (data.camera) {
    camera = data.camera;
    schedule();
  } else if (typeof data.paused === "boolean") {
    paused = data.paused;
    schedule();
  }
};
