// engine/src/ui/audio.ts
var DEFAULT_VOLUMES = { master: 0.8, sfx: 0.8, music: 0.35, musicOn: true, muted: false };
var DEFAULT_SOUNDS = {
  swing: "swing",
  hit: "hit",
  death: "death",
  respawn: "respawn",
  "hit-object": "hit",
  break: "crash"
};
var RECIPE_SOUNDS = ["impact", "pickup", "jump", "charge", "confirm", "warning"];
var RECIPES = {
  hit: { family: "impact", seed: 11, shape: { pitchSemitones: -3, decay: 0.7 } },
  impact: { family: "impact", seed: 23 },
  pickup: { family: "pickup", seed: 5 },
  jump: { family: "jump", seed: 9 },
  charge: { family: "charge", seed: 3 },
  confirm: { family: "confirm", seed: 2 },
  warning: { family: "warning", seed: 4 }
};
var TAKES = 4;
function recipeTakes(SR, name, sampleRate) {
  const r = RECIPES[name];
  if (!r) throw new Error(`no recipe sound "${name}"`);
  const base = { format: SR.format, version: 1, family: r.family, seed: r.seed, render: { sampleRate } };
  if (r.shape) base.shape = r.shape;
  const variations = SR.mutate(base, { seed: r.seed * 7 + 1, count: TAKES - 1 }).value;
  return [base, ...variations].map((v) => ({ ...v, render: { ...v.render, sampleRate } }));
}
var SOUND_NAMES = ["swing", "hit", "death", "respawn", "blip", "save", "crash", ...RECIPE_SOUNDS];
function soundsFor(events, extra = {}) {
  const map = { ...DEFAULT_SOUNDS, ...extra };
  const out = [];
  for (const e of events) {
    const s = e.name === "sound" ? (e.data || {}).name : map[e.name];
    if (s && SOUND_NAMES.includes(s)) out.push({ sound: s, event: e });
  }
  return out;
}
var STORE = "ink-engine:audio";
function readVolumes() {
  try {
    const raw = localStorage.getItem(STORE);
    if (raw) return { ...DEFAULT_VOLUMES, ...JSON.parse(raw) };
  } catch {
  }
  return { ...DEFAULT_VOLUMES };
}
var Sound = class {
  constructor(extraSounds = {}, { bindControls = true, backgroundMusic = true } = {}) {
    this.extraSounds = extraSounds;
    this.volumes = readVolumes();
    this.backgroundMusic = backgroundMusic;
    if (!bindControls) return;
    const unlock = () => this.unlock();
    for (const t of ["keydown", "pointerdown"]) {
      addEventListener(t, unlock, { capture: true });
      this.off.push(() => removeEventListener(t, unlock, { capture: true }));
    }
    const keys = (e) => {
      if (e.repeat) return;
      if (e.code === "KeyM") this.set({ musicOn: !this.volumes.musicOn });
      if (e.code === "KeyN") this.set({ muted: !this.volumes.muted });
    };
    addEventListener("keydown", keys);
    this.off.push(() => removeEventListener("keydown", keys));
  }
  ctx = null;
  volumes;
  /** how many of each sound were played (for tests and the status line) */
  played = {};
  gain = {};
  noise = null;
  musicTimer = null;
  backgroundMusic;
  nextBeat = 0;
  beat = 0;
  off = [];
  /** the rendered takes of each recipe sound (a few ms each, made after the context exists) and which plays next */
  takes = {};
  nextTake = {};
  /** make (or wake) the audio context; safe to call any number of times */
  unlock() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!this.ctx) {
      const ctx = new AC();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.connect(ctx.destination);
      const sfx = ctx.createGain(), music = ctx.createGain();
      sfx.connect(master);
      music.connect(master);
      this.gain = { master, sfx, music };
      const n = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = n.getChannelData(0);
      let s = 625341585;
      for (let i = 0; i < d.length; i++) {
        s ^= s << 13;
        s ^= s >>> 17;
        s ^= s << 5;
        d[i] = (s >>> 0) / 4294967296 * 2 - 1;
      }
      this.noise = n;
      this.apply();
      this.renderTakes();
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    this.music();
  }
  /** change volumes or switches, keep them, and hear the change */
  set(v) {
    Object.assign(this.volumes, v);
    try {
      localStorage.setItem(STORE, JSON.stringify(this.volumes));
    } catch {
    }
    this.apply();
    this.music();
  }
  /** Connect game-specific voices to an already unlocked engine channel. */
  input(channel) {
    const node = this.gain[channel];
    if (!node) throw new Error("Unlock sound before connecting a voice");
    return node;
  }
  /** An engine HRTF emitter, usable for both one-shots and moving loops. */
  spatial(out, at, { reference = 3, rolloff = 0.9, range = 60 } = {}) {
    if (!this.ctx) throw new Error("Unlock sound before connecting an emitter");
    const node = this.ctx.createPanner();
    node.panningModel = "HRTF";
    node.distanceModel = "inverse";
    node.refDistance = reference;
    node.rolloffFactor = rolloff;
    node.maxDistance = range;
    if (node.positionX) {
      node.positionX.value = at[0];
      node.positionY.value = at[1];
      node.positionZ.value = at[2];
    } else node.setPosition(at[0], at[1], at[2]);
    node.connect(out);
    return node;
  }
  apply() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, v = this.volumes;
    this.gain.master.gain.setTargetAtTime(v.muted ? 0 : v.master, t, 0.02);
    this.gain.sfx.gain.setTargetAtTime(v.sfx, t, 0.02);
    this.gain.music.gain.setTargetAtTime(this.backgroundMusic && v.musicOn ? v.music : 0, t, 0.05);
  }
  /** the sounds of the game's events since the last frame */
  /**
   * The game's events as sounds. With `where` (an event's place in the world, or null), each sound comes from its place
   * (stage 23): panned and quieter with distance, heard from the listener (listen()).
   */
  events(events, where) {
    for (const { sound, event } of soundsFor(events, this.extraSounds)) this.play(sound, where ? where(event) ?? void 0 : void 0);
  }
  /**
   * Where the player hears from (stage 23): the point the camera follows, turned as the camera is, so a sound left of
   * the player on screen comes from the left. V is the view matrix (column-major, the camera looking down -z).
   */
  listen(at, V) {
    const ctx = this.ctx;
    if (!ctx) return;
    const L = ctx.listener, fwd = [-V[2], -V[6], -V[10]], up = [V[1], V[5], V[9]];
    if (L.positionX) {
      const t = ctx.currentTime;
      L.positionX.setValueAtTime(at[0], t);
      L.positionY.setValueAtTime(at[1], t);
      L.positionZ.setValueAtTime(at[2], t);
      L.forwardX.setValueAtTime(fwd[0], t);
      L.forwardY.setValueAtTime(fwd[1], t);
      L.forwardZ.setValueAtTime(fwd[2], t);
      L.upX.setValueAtTime(up[0], t);
      L.upY.setValueAtTime(up[1], t);
      L.upZ.setValueAtTime(up[2], t);
    } else {
      L.setPosition(at[0], at[1], at[2]);
      L.setOrientation(fwd[0], fwd[1], fwd[2], up[0], up[1], up[2]);
    }
  }
  /** The toolkit's sound recipes, or null when the page's kit has none (then 'hit' falls back to the synthesizer). */
  recipes() {
    const K = window.INK?.KIT;
    return K?.procedural?.mediaGraph?.soundRecipe ?? null;
  }
  /**
   * Render every take, one per tick (5 to 25 ms each), so no frame is held up for long. A sound played before its
   * takes are all made plays the ones it has; one with none yet makes its first take on the spot.
   */
  renderTakes() {
    if (!this.recipes()) return;
    const todo = Object.keys(RECIPES).flatMap((n) => Array.from({ length: TAKES }, () => n));
    const next = () => {
      const name = todo.shift();
      if (!name) return;
      this.addTake(name);
      setTimeout(next, 0);
    };
    setTimeout(next, 0);
  }
  /** the recipes of a sound's takes: the recipe itself and bounded variations of it (seeded: the same every time) */
  plans = {};
  /** Make the next take of a recipe sound at the context's own sample rate; false when there is none left (or no kit). */
  addTake(name) {
    const SR = this.recipes(), ctx = this.ctx, r = RECIPES[name];
    if (!SR || !ctx || !r || this.plans[name] === null) return false;
    const have = this.takes[name] ||= [];
    if (have.length >= TAKES) return false;
    try {
      const sampleRate = Math.min(96e3, Math.max(8e3, Math.round(ctx.sampleRate)));
      const plan = this.plans[name] ||= recipeTakes(SR, name, sampleRate);
      const out = SR.render(plan[have.length]).value;
      const buf = ctx.createBuffer(1, out.samples.length, out.sampleRate);
      buf.getChannelData(0).set(out.samples);
      have.push(buf);
      return true;
    } catch (err) {
      console.warn('sound recipe "' + name + '" could not be made; using the synthesizer', err);
      this.plans[name] = null;
      return false;
    }
  }
  /** the takes of a recipe sound made so far (its first one made now if there is none yet) */
  takesOf(name) {
    if (!this.takes[name]?.length) this.addTake(name);
    return this.takes[name] || [];
  }
  play(name, at) {
    this.played[name] = (this.played[name] || 0) + 1;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== "running") return;
    const t = ctx.currentTime;
    let out = this.gain.sfx;
    if (at) {
      const p = this.spatial(out, [at[0], at[1] + 0.8, at[2]]);
      out = p;
      setTimeout(() => p.disconnect(), 1500);
    }
    const env = (g, peak, a, d) => {
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(peak, t + a);
      g.gain.exponentialRampToValueAtTime(1e-4, t + a + d);
    };
    const tone = (type, f0, f1, dur, peak, at2 = 0) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t + at2);
      o.frequency.exponentialRampToValueAtTime(f1, t + at2 + dur);
      g.gain.setValueAtTime(1e-4, t + at2);
      g.gain.exponentialRampToValueAtTime(peak, t + at2 + 5e-3);
      g.gain.exponentialRampToValueAtTime(1e-4, t + at2 + dur);
      o.connect(g).connect(out);
      o.start(t + at2);
      o.stop(t + at2 + dur + 0.02);
    };
    const hiss = (f0, f1, dur, peak) => {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = this.noise;
      f.type = "bandpass";
      f.Q.value = 1.2;
      f.frequency.setValueAtTime(f0, t);
      f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      env(g, peak, 5e-3, dur);
      s.connect(f).connect(g).connect(out);
      s.start(t, Math.random() * 0.5);
      s.stop(t + dur + 0.02);
    };
    const takes = RECIPES[name] ? this.takesOf(name) : null;
    if (takes && takes.length) {
      const k = (this.nextTake[name] || 0) % takes.length;
      this.nextTake[name] = k + 1;
      const s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = takes[k];
      g.gain.value = 0.6;
      s.connect(g).connect(out);
      s.start(t);
      return;
    }
    switch (name) {
      case "swing":
        hiss(2400, 500, 0.12, 0.35);
        break;
      case "hit":
        tone("square", 240, 70, 0.11, 0.25);
        hiss(1800, 300, 0.06, 0.4);
        break;
      case "death":
        tone("sawtooth", 320, 40, 0.55, 0.22);
        hiss(900, 120, 0.4, 0.25);
        break;
      case "respawn":
        [523.25, 659.25, 783.99, 1046.5].forEach((f, k) => tone("triangle", f, f, 0.09, 0.22, k * 0.07));
        break;
      case "blip":
        tone("square", 880, 880, 0.05, 0.12);
        break;
      case "crash":
        hiss(1200, 90, 0.5, 0.5);
        tone("square", 150, 45, 0.3, 0.2);
        hiss(3e3, 800, 0.15, 0.25);
        break;
      case "save":
        tone("triangle", 660, 660, 0.06, 0.18);
        tone("triangle", 990, 990, 0.08, 0.18, 0.07);
        break;
    }
  }
  /** a quiet loop under the game: a bass and an arpeggio on a minor pentatonic, scheduled a little ahead */
  music() {
    const ctx = this.ctx;
    if (!this.backgroundMusic || !ctx || this.musicTimer !== null) return;
    const BEAT = 60 / 96 / 2;
    const ROOT = 110;
    const SCALE = [0, 3, 5, 7, 10, 12, 15, 17];
    const ARP = [0, 2, 4, 5, 4, 2, 3, 1];
    const CHORDS = [0, 5, 3, 4];
    this.nextBeat = ctx.currentTime + 0.1;
    const tick = () => {
      if (!this.ctx) return;
      while (this.nextBeat < this.ctx.currentTime + 0.3) {
        const t = this.nextBeat, bar = Math.floor(this.beat / 8) % CHORDS.length, step = this.beat % 8, base = SCALE[CHORDS[bar]];
        const note = (semi, type, dur, peak) => {
          const o = this.ctx.createOscillator(), g = this.ctx.createGain();
          o.type = type;
          o.frequency.value = ROOT * Math.pow(2, semi / 12);
          g.gain.setValueAtTime(1e-4, t);
          g.gain.exponentialRampToValueAtTime(peak, t + 0.01);
          g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
          o.connect(g).connect(this.gain.music);
          o.start(t);
          o.stop(t + dur + 0.02);
        };
        if (step % 4 === 0) note(base - 12, "triangle", BEAT * 3.5, 0.5);
        note(base + 12 + SCALE[ARP[step]], "square", BEAT * 0.8, 0.08);
        this.nextBeat += BEAT;
        this.beat++;
      }
    };
    tick();
    this.musicTimer = window.setInterval(tick, 100);
  }
  dispose() {
    for (const f of this.off) f();
    if (this.musicTimer !== null) clearInterval(this.musicTimer);
    void this.ctx?.close();
  }
};

// scene-kit/scenes/coastal-race/sprint-audio.mjs
var clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
function roadNoise(ctx) {
  const length = ctx.sampleRate * 8;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  let seed = 1859070471;
  for (let i = 0; i < length; i++) {
    seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
    channel[i] = seed / 2147483648 - 1;
  }
  let low = 0, mid = 0;
  for (let i = -2048; i < length; i++) {
    const at = (i + length) % length;
    const white = channel[at];
    low += 0.016 * (white - low);
    mid += 0.104 * (white - mid);
    if (i >= 0) channel[i] = 1.3 * low + 0.64 * mid + 0.12 * white;
  }
  return buffer;
}
function cylinderWave(ctx, character) {
  const exhaust = [1, 0.55, 0.82, 0.92, 0.6, 0.85, 0.95, 0.65];
  const block = [0.79, 0.68, 1, 0.67, 0.73, 0.88, 0.64, 0.9];
  const cylinders = character === "block" ? block : exhaust;
  const real = new Float32Array(29), imag = new Float32Array(real.length);
  for (let h = 1; h < real.length; h++) {
    const width = character === "block" ? 0.167 : 0.113;
    const damping = Math.exp(-0.5 * (width * h) ** 2) / (1 + 0.036 * h);
    for (let c = 0; c < cylinders.length; c++) {
      const position = c / 8 + (c % 3 - 1) * 9e-3;
      const phase = 2 * Math.PI * h * position;
      real[h] += Math.cos(phase) * cylinders[c] * damping;
      imag[h] += Math.sin(phase) * cylinders[c] * damping;
    }
  }
  return ctx.createPeriodicWave(real, imag);
}
function createSprintAudio(sound) {
  const ctx = sound.ctx;
  const master = ctx.createGain(), compressor = ctx.createDynamicsCompressor(), output = ctx.createGain();
  master.gain.value = 0;
  compressor.threshold.value = -12;
  compressor.knee.value = 12;
  compressor.ratio.value = 2.6;
  compressor.attack.value = 6e-3;
  compressor.release.value = 0.18;
  output.gain.value = 0.84;
  master.connect(compressor).connect(output).connect(sound.input("sfx"));
  const bed = ctx.createGain();
  bed.connect(master);
  function filter(output2, type, frequency, q) {
    const node = ctx.createBiquadFilter();
    node.type = type;
    node.frequency.value = frequency;
    node.Q.value = q;
    node.connect(output2);
    return node;
  }
  const gearDip = ctx.createGain();
  const motorLevel = ctx.createGain();
  motorLevel.gain.value = 0.58;
  gearDip.connect(motorLevel).connect(bed);
  const motorTop = filter(gearDip, "lowpass", 1420, 0.59);
  const exhaustBass = filter(motorTop, "peaking", 122, 0.89);
  exhaustBass.gain.value = 3.1;
  const exhaustBody = filter(exhaustBass, "peaking", 267, 1.06);
  exhaustBody.gain.value = 2.7;
  const exhaustTone = filter(exhaustBody, "lowpass", 650, 0.63);
  const blockTone = filter(motorTop, "bandpass", 127, 0.62);
  const exhaustWave = cylinderWave(ctx, "exhaust"), blockWave = cylinderWave(ctx, "block");
  function cylinder(wave, output2) {
    const source = ctx.createOscillator(), level = ctx.createGain();
    source.setPeriodicWave(wave);
    source.frequency.value = 1050 / 120;
    level.gain.value = 0;
    source.connect(level).connect(output2);
    source.start();
    return { source, level };
  }
  const exhaust = cylinder(exhaustWave, exhaustTone);
  const block = cylinder(blockWave, blockTone);
  const others = Array.from({ length: 5 }, () => {
    const spatial = sound.spatial(bed, [0, 0, 0], { reference: 7, rolloff: 1.05, range: 118 });
    const tone = filter(spatial, "lowpass", 520, 0.62);
    return { ...cylinder(exhaustWave, tone), tone, spatial, id: null };
  });
  const uneven = ctx.createOscillator(), modulation = ctx.createGain();
  uneven.frequency.value = 10.8;
  modulation.gain.value = 5.5;
  uneven.connect(modulation);
  modulation.connect(exhaust.source.detune);
  modulation.connect(block.source.detune);
  uneven.start();
  const buffer = roadNoise(ctx);
  function filtered(type, frequency, q, offset, rolloff, destination = bed) {
    const level = ctx.createGain();
    level.gain.value = 0;
    level.connect(destination);
    const tail = rolloff ? filter(level, "lowpass", rolloff, 0.62) : level;
    const tone = filter(tail, type, frequency, q);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(tone);
    source.start(0, offset);
    return { tone, level };
  }
  const intake = filtered("bandpass", 455, 0.7, 2.2, 1075, motorTop);
  const exhaustBreath = filtered("bandpass", 246, 0.62, 3.08, 610, exhaustBody);
  const road = filtered("bandpass", 135, 0.59, 0.42, 690);
  const wind = filtered("bandpass", 310, 0.62, 3.47, 1020);
  const tires = filtered("bandpass", 660, 1.25, 5.19, 1370);
  const boost = filtered("bandpass", 470, 0.74, 6.21, 1080);
  const boostAir = filtered("bandpass", 1020, 0.76, 1.8, 1960);
  const boostValve = filtered("bandpass", 690, 0.66, 5.8, 1470, master);
  const brakes = filtered("bandpass", 570, 0.84, 2.61, 1240);
  const brakeBody = filtered("bandpass", 224, 0.78, 3.23, 760);
  const brakeBite = filtered("bandpass", 365, 1.06, 6.8, 1080, master);
  const gravelBody = filtered("bandpass", 245, 1.3, 4.11, 840);
  const gravelTicks = filtered("bandpass", 980, 1.36, 7.1, 2140);
  const metalLevel = ctx.createGain();
  metalLevel.gain.value = 0;
  metalLevel.connect(master);
  const roughness = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const ridges = roughness.getChannelData(0);
  const noise = buffer.getChannelData(0);
  for (let at = 0; at < ridges.length; ) {
    const rough = noise[at];
    ridges[at] = Math.sign(rough) * (0.34 + Math.min(0.65, Math.abs(rough) * 2));
    ridges[at + 1] = -ridges[at] * 0.54;
    at += Math.round(ctx.sampleRate * (14e-4 + Math.abs(rough) * 0.012));
  }
  const ridgeNoise = ctx.createBufferSource();
  ridgeNoise.buffer = roughness;
  ridgeNoise.loop = true;
  ridgeNoise.connect(gravelTicks.tone);
  const metalModes = [[517, 3, 0.68], [731, 7, 0.74], [1189, 11, 0.79], [1763, 15, 0.55], [2581, 20, 0.29]];
  for (const [frequency, q, gain] of metalModes) {
    const peak = ctx.createGain();
    peak.gain.value = gain;
    peak.connect(metalLevel);
    ridgeNoise.connect(filter(peak, "bandpass", frequency, q));
  }
  ridgeNoise.start();
  let previousShift, previousHit = 0, previousPedal, previousBrake = 0, wasBoosting = false;
  function nitroTransition(time, engaged) {
    const body = ctx.createOscillator(), level = ctx.createGain();
    const end = time + (engaged ? 0.14 : 0.11);
    body.frequency.setValueAtTime(engaged ? 124 : 102, time);
    body.frequency.exponentialRampToValueAtTime(engaged ? 49 : 43, end);
    level.gain.setValueAtTime(1e-4, time);
    level.gain.exponentialRampToValueAtTime(engaged ? 0.135 : 0.085, time + 0.012);
    level.gain.exponentialRampToValueAtTime(1e-4, end);
    body.connect(level).connect(master);
    body.start(time);
    body.stop(end);
    body.onended = () => {
      body.disconnect();
      level.disconnect();
    };
    const valve = boostValve.level.gain;
    valve.cancelScheduledValues(time);
    boostValve.tone.frequency.setTargetAtTime(engaged ? 780 : 540, time, 0.018);
    valve.setTargetAtTime(engaged ? 0.27 : 0.17, time, 9e-3);
    valve.setTargetAtTime(0, time + (engaged ? 0.044 : 0.026), engaged ? 0.082 : 0.062);
  }
  function impulse(time, severity, surface) {
    const rail = surface === "rail";
    const strength = (rail ? 0.117 : 0.145) + severity * 0.185;
    const level = ctx.createGain();
    const duration = 0.21;
    level.gain.setValueAtTime(1e-4, time);
    level.gain.exponentialRampToValueAtTime(strength, time + 9e-3);
    level.gain.exponentialRampToValueAtTime(1e-4, time + duration);
    level.connect(master);
    bed.gain.cancelScheduledValues(time);
    bed.gain.setTargetAtTime(1 - 0.31 * severity, time, 0.012);
    bed.gain.setTargetAtTime(1, time + 0.072, 0.095);
    const pressure = ctx.createOscillator();
    pressure.frequency.setValueAtTime(rail ? 138 : 109, time);
    pressure.frequency.exponentialRampToValueAtTime(rail ? 60 : 46, time + duration * 0.62);
    pressure.connect(level);
    pressure.start(time);
    pressure.stop(time + duration + 0.012);
    pressure.onended = () => {
      pressure.disconnect();
      level.disconnect();
    };
    const knock = ctx.createBufferSource(), noiseLevel = ctx.createGain();
    knock.buffer = buffer;
    const body = filter(noiseLevel, "bandpass", (rail ? 880 : 460) + severity * 155, rail ? 1.28 : 0.83);
    noiseLevel.connect(master);
    noiseLevel.gain.setValueAtTime(1e-4, time);
    noiseLevel.gain.exponentialRampToValueAtTime(0.26 + severity * 0.37, time + 6e-3);
    noiseLevel.gain.exponentialRampToValueAtTime(1e-4, time + 0.082);
    knock.connect(body);
    knock.start(time, 4.61, 0.092);
    knock.onended = () => {
      knock.disconnect();
      body.disconnect();
      noiseLevel.disconnect();
    };
  }
  function shiftSound(now, up, power) {
    const strength = 0.54 + 0.46 * power;
    const dip = gearDip.gain;
    dip.cancelScheduledValues(now);
    dip.setTargetAtTime(up ? 0.56 : 0.79, now, 0.013);
    dip.setTargetAtTime(1, now + (up ? 0.081 : 0.046), up ? 0.051 : 0.038);
    const click = ctx.createBufferSource(), hit = ctx.createGain();
    click.buffer = buffer;
    const tone = filter(hit, "bandpass", up ? 780 : 650, 1.06);
    const tail = filter(master, "lowpass", 1520, 0.66);
    click.connect(tone);
    hit.connect(tail);
    const at = now + 0.016;
    hit.gain.setValueAtTime(1e-4, at);
    hit.gain.exponentialRampToValueAtTime(strength * 0.16, at + 4e-3);
    hit.gain.exponentialRampToValueAtTime(1e-4, at + 0.064);
    click.start(at, up ? 1.67 : 2.81, 0.074);
    click.onended = () => {
      click.disconnect();
      tone.disconnect();
      hit.disconnect();
      tail.disconnect();
    };
    const engage = ctx.createOscillator(), level = ctx.createGain();
    const when = now + (up ? 0.07 : 0.034);
    engage.frequency.setValueAtTime(up ? 144 : 103, when);
    engage.frequency.exponentialRampToValueAtTime(up ? 78 : 136, when + 0.07);
    level.gain.setValueAtTime(1e-4, when);
    level.gain.exponentialRampToValueAtTime(strength * (up ? 0.054 : 0.041), when + 0.012);
    level.gain.exponentialRampToValueAtTime(1e-4, when + 0.111);
    engage.connect(level).connect(gearDip);
    engage.start(when);
    engage.stop(when + 0.12);
    engage.onended = () => {
      engage.disconnect();
      level.disconnect();
    };
  }
  let lastCombatPacket;
  const combatSounds = {
    gun: [0.074, 0.115, 203, 78, 1770, 1.12],
    rocket: [0.42, 0.23, 235, 72, 795, 1.68],
    flyby: [0.23, 0.125, 515, 167, 1370, 0.86],
    mine: [0.16, 0.135, 486, 181, 1530, 0.42],
    mineBlast: [0.42, 0.225, 132, 39, 640, 1.48],
    rocketBlast: [0.51, 0.26, 98, 33, 427, 1.65],
    wreck: [0.66, 0.275, 83, 27, 343, 1.43],
    confirmed: [0.066, 0.055, 880, 1020, 1550, 0.06],
    pickup: [0.21, 0.13, 480, 960, 1800, 0.06]
  };
  function combatSound(time, { kind, position }) {
    const preset = combatSounds[kind];
    if (!preset) return;
    const [duration, volume, pitch, endPitch, color, roughness2] = preset;
    const volumeNode = ctx.createGain(), osc = ctx.createOscillator(), noise2 = ctx.createBufferSource();
    const emitter = sound.spatial(master, position, { reference: 12, range: 110 });
    volumeNode.connect(emitter);
    const tail = time + duration;
    volumeNode.gain.setValueAtTime(1e-4, time);
    volumeNode.gain.exponentialRampToValueAtTime(volume, time + (kind === "flyby" ? 0.065 : 9e-3));
    volumeNode.gain.exponentialRampToValueAtTime(volume * 0.42, time + duration * 0.44);
    volumeNode.gain.exponentialRampToValueAtTime(1e-4, tail);
    osc.type = kind === "pickup" || kind === "rocket" || kind === "flyby" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(pitch, time);
    osc.frequency.exponentialRampToValueAtTime(endPitch, tail);
    if (kind === "mine") {
      osc.frequency.setValueAtTime(pitch * 0.72, time + 0.05);
      osc.frequency.setValueAtTime(pitch * 0.52, time + 0.105);
    }
    osc.connect(volumeNode);
    const grit = filter(volumeNode, "bandpass", color, 1.05);
    const blend = ctx.createGain();
    blend.gain.value = roughness2 * 2.4;
    noise2.buffer = buffer;
    noise2.connect(blend).connect(grit);
    noise2.start(time, 2.41, duration);
    osc.start(time);
    osc.stop(tail);
    osc.onended = () => {
      osc.disconnect();
      noise2.disconnect();
      blend.disconnect();
      grit.disconnect();
      volumeNode.disconnect();
      emitter.disconnect();
    };
  }
  return {
    context: ctx,
    update(state, active) {
      const now = ctx.currentTime;
      const target = (param, value, decay = 0.075) => param.setTargetAtTime(value, now, decay);
      target(master.gain, active ? 0.88 : 0, 0.095);
      if (!state) return;
      if (state.combatAudio !== lastCombatPacket) {
        if (active) state.combatAudio?.forEach((event, i) => combatSound(now + i * 9e-3, event));
        lastCombatPacket = state.combatAudio;
      }
      const rpm = clamp(state.rpm, 950, 7600);
      const load = clamp(state.load, 0, 1), v = clamp(state.speed / 165, 0, 1.18);
      const pedal = clamp(state.throttle ?? load, 0, 1);
      const change = pedal - (previousPedal ?? pedal);
      const shifted = previousShift !== void 0 && state.shiftId > previousShift;
      const shift = state.shift ?? 0;
      const toneLoad = (pedal * 0.72 + load * 0.28) * (1 - 0.48 * clamp(shift / 0.135, 0, 1));
      const crank = rpm / 120;
      const rev = (rpm - 950) / 6650;
      target(exhaust.source.frequency, crank, shifted ? 0.027 : 0.044);
      target(block.source.frequency, crank, shifted ? 0.031 : 0.057);
      const ignition = state.respawn ? 0 : 1;
      target(exhaust.level.gain, ignition * (0.053 + toneLoad * 0.185 + rev * 0.021), change < -0.08 ? 0.085 : 0.032);
      target(block.level.gain, ignition * (0.03 + load * 0.057 + rev * 0.022), 0.069);
      target(intake.level.gain, ignition * (4e-3 + toneLoad ** 1.5 * (0.052 + rev * 0.018)), change < -0.08 ? 0.056 : 0.043);
      target(exhaustTone.frequency, 350 + rev * 228 + toneLoad * 330, change < -0.08 ? 0.098 : 0.057);
      if (active && Math.abs(change) > 0.2 && !shifted) {
        const transient = exhaustBreath.level.gain;
        transient.cancelScheduledValues(now);
        transient.setTargetAtTime((change > 0 ? 0.19 : 0.052) * Math.abs(change), now, 0.011);
        transient.setTargetAtTime(0, now + 0.042, change > 0 ? 0.079 : 0.054);
      }
      target(blockTone.frequency, 107 + rev * 71, 0.105);
      target(intake.tone.frequency, 360 + toneLoad * 240 + rev * 155, 0.105);
      target(modulation.gain, 2 + 5 * (1 - rev), 0.12);
      const nearby = state.engines ?? [];
      const ids = new Set(nearby.map((car) => car.id));
      for (const voice of others) if (!ids.has(voice.id)) voice.id = null;
      for (const car of nearby) {
        const voice = others.find((item) => item.id === car.id) ?? others.find((item) => item.id === null);
        if (!voice) continue;
        voice.id = car.id;
        const nearness = clamp(1 - car.distance / 118, 0, 1);
        const edge = clamp((118 - car.distance) / 26, 0, 1);
        target(voice.source.frequency, clamp(car.rpm, 950, 7600) / 120 * (car.doppler ?? 1), 0.052);
        target(voice.tone.frequency, 370 + nearness * 440, 0.096);
        target(voice.level.gain, (car.civilian ? 0.16 : 0.22) * edge * (0.71 + 0.29 * car.load), 0.077);
        const [x, y, z] = car.position;
        target(voice.spatial.positionX, x, 0.041);
        target(voice.spatial.positionY, y, 0.041);
        target(voice.spatial.positionZ, z, 0.041);
      }
      for (const voice of others) if (voice.id === null) target(voice.level.gain, 0, 0.082);
      target(road.tone.frequency, 118 + v * 127, 0.13);
      target(road.level.gain, 0.079 * v ** 0.91, 0.13);
      target(wind.tone.frequency, 258 + v * 358, 0.16);
      target(wind.level.gain, 0.086 * v ** 1.85, 0.18);
      target(tires.tone.frequency, 626 + v * 184, 0.12);
      target(tires.level.gain, clamp((state.slip - 0.14) * 0.57, 0, 0.11) * v, 0.071);
      const boosting = Boolean(state.boosting);
      const boostForce = clamp(state.boostForce ?? Number(boosting), 0, 1);
      target(boost.tone.frequency, 420 + v * 224, 0.13);
      target(boost.level.gain, boostForce * 0.126, boosting ? 0.028 : 0.095);
      target(boostAir.tone.frequency, 850 + v * 410, 0.11);
      target(boostAir.level.gain, boostForce * 0.07, 0.073);
      if (active && boosting !== wasBoosting) nitroTransition(now, boosting);
      const braking = clamp(state.brakePedal ?? state.braking ?? 0, 0, 1);
      const moving = clamp((state.speed - 2.5) / 25, 0, 1);
      target(brakes.tone.frequency, 345 + v * 235, 0.085);
      const padGrip = 1 - 0.43 * clamp((state.slip - 0.18) / 0.5, 0, 1);
      target(brakes.level.gain, braking * moving * padGrip * 0.194, braking > 0.05 ? 0.032 : 0.076);
      target(brakeBody.level.gain, braking * moving * 0.135, 0.052);
      if (active && previousBrake < 0.15 && braking >= 0.15 && state.speed > 5) {
        const bite = brakeBite.level.gain;
        bite.cancelScheduledValues(now);
        bite.setTargetAtTime((0.24 + 0.41 * Math.sqrt(moving)) * braking, now, 9e-3);
        bite.setTargetAtTime(0, now + 0.039, 0.046);
      }
      const scrape = clamp(state.scrape ?? 0, 0, 1);
      target(ridgeNoise.playbackRate, 0.55 + 0.85 * clamp(v, 0, 1) + 0.18 * scrape, 0.075);
      const metalGain = Math.pow(scrape, 0.72) * clamp((state.speed - 3) / 14, 0, 1) * 6.8;
      target(metalLevel.gain, metalGain, metalGain > metalLevel.gain.value ? 0.019 : 0.105);
      const gravel = clamp(state.gravel ?? 0, 0, 1) * moving;
      target(gravelBody.level.gain, gravel * (0.035 + 0.037 * v), 0.065);
      target(gravelTicks.level.gain, gravel * (0.064 + 0.052 * v), 0.06);
      if (active && state.hit > previousHit)
        impulse(now, clamp(state.hitStrength ?? 0, 0, 1), state.hitSurface);
      if (active && shifted && state.gear > 0 && state.speed > 9)
        shiftSound(now, state.shiftDirection > 0, clamp(state.shiftPower ?? load, 0, 1));
      previousShift = state.shiftId;
      previousHit = state.hit;
      previousPedal = pedal;
      previousBrake = braking;
      wasBoosting = boosting;
    }
  };
}
export {
  Sound,
  createSprintAudio
};
