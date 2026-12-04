// @title Turbo Lap E · Night Drive
// F# major · 156 BPM · 80 bars · arranged from Turbo Lap E.abc
setcpm(156 / 4)

const score = {
  grid: {
    melody: `<[f#4@3 ~ f#4@3 ~@5 f#4@3 ~@5 f#4@3 ~@5 c#5@2 c#5@2]
      [f#4@3 ~ f#4@3 ~@5 f#4@3 ~@5 f#4@3 ~@5 c#5@2 c#5@2]
      [c#5@4 b4@4 a#4@4 g#4@7 ~ a#4@7 ~ f#4@4]
      [f4@7 ~@5 g#4@6 ~@10 c#5@2 c#5@2]>`,
    bass: `<[f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2 f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2]
      [f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2 f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2]
      [b1@2 ~@2 b1@2 ~@6 b1@2 ~@2 b1@2 ~@2 b1@2 ~@6 b1@2 ~@2]
      [c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2 c#2@2 ~@2 c#3@2 ~@6 c#2@2 ~@2]>`,
    chords: `<[f#3,a#3,c#4] [f#3,a#3,c#4] [f#3,b3,d#4] [f3,g#3,c#4]>`
  },
  open: {
    melody: `<[c#5@4 b4@4 a#4@4 g#4@7 ~ a#4@7 ~ f#4@4]
      [f#4@11 ~@5 a#4@5 ~@7 c#5@2 c#5@2]
      [c#5@3 ~ b4@3 ~ a#4@3 ~ g#4@7 ~ a#4@10 ~@2]
      [a#4@3 g#4@7 ~@2 g#4@4 f4@7 ~@5 c#5@2 c#5@2]
      [c#5@4 b4@4 a#4@4 g#4@7 ~ a#4@7 ~ f#4@4]
      [f#4@11 ~@5 d#4@7 ~@5 c#5@2 c#5@2]
      [c#5@3 ~ b4@3 ~ a#4@3 ~ g#4@7 ~ a#4@10 ~@2]
      [g#4@9 ~@3 f4@5 ~@5 c#4@5 ~@5]>`,
    bass: `<[f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2 f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2]
      [d#2@2 ~@2 d#2@2 ~@6 d#2@2 ~@2 d#2@2 ~@2 d#2@2 ~@6 d#2@2 ~@2]
      [b1@2 ~@2 b1@2 ~@6 b1@2 ~@2 b1@2 ~@2 b1@2 ~@6 b1@2 ~@2]
      [c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2 c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2]
      [f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2 f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2]
      [d#2@2 ~@2 d#2@2 ~@6 d#2@2 ~@2 d#2@2 ~@2 d#2@2 ~@6 d#2@2 ~@2]
      [b1@2 ~@2 b1@2 ~@6 b1@2 ~@2 b1@2 ~@2 b1@2 ~@6 b1@2 ~@2]
      [c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2 c#2@2 ~@2 c#2@2 ~@6 g#2@2 ~@2]>`,
    chords: `<[f#3,a#3,c#4] [f#3,a#3,d#4] [f#3,b3,d#4] [f3,g#3,c#4] [f#3,a#3,c#4] [f#3,a#3,d#4] [f#3,b3,d#4] [f3,g#3,c#4]>`
  },
  middle: {
    melody: `<[c#5@7 ~ b4@7 ~ a#4@3 ~ g#4@7 ~ f#4@4]
      [f#4@13 ~@7 c#4@7 ~@5]
      [b4@7 ~ a#4@4 g#4@12 ~@8]
      [f#4@13 ~@7 d#4@6 ~@6]
      [d#5@7 ~ b4@7 ~ a#4@3 ~ g#4@7 ~ f#4@4]
      [a#4@12 ~@8 f#4@6 ~@6]
      [g#4@7 ~@3 b4@5 ~@5 a#4@7 ~@5]
      [f4@9 ~@13 g#4@6 ~@4]>`,
    bass: `<[b1@7 ~@5 b1@3 ~ b1@6 ~@6 b1@2 ~@2]
      [f#2@7 ~@5 f#2@3 ~ f#2@6 ~@6 c#3@2 ~@2]
      [g#1@7 ~@5 g#1@3 ~ g#1@6 ~@6 d#2@2 ~@2]
      [d#2@7 ~@5 d#2@3 ~ d#2@6 ~@6 a#2@2 ~@2]
      [b1@7 ~@5 b1@3 ~ b1@6 ~@6 b1@2 ~@2]
      [f#2@7 ~@5 f#2@3 ~ f#2@6 ~@6 c#3@2 ~@2]
      [g#1@7 ~@5 g#1@3 ~ g#1@6 ~@6 g#1@2 ~@2]
      [c#2@7 ~@5 c#2@3 ~ c#2@6 ~@6 c#2@2 ~@2]>`,
    chords: `<[f#3,b3,d#4] [f#3,a#3,c#4] [g#3,b3,d#4] [f#3,a#3,d#4] [f#3,b3,d#4] [f#3,a#3,c#4] [g#3,b3,d#4] [f3,g#3,c#4]>`
  },
  break: {
    melody: `<[f#4@13 ~@7 d#4@6 ~@6]
      [b3@10 ~@10 f#4@6 ~@6]
      [g#4@11 ~@9 b4@6 ~@6]
      [g#4@7 ~@21 c#5@2 c#5@2]>`,
    bass: `<[d#2@9 ~@7 d#2@5 ~@11]
      [b1@9 ~@7 b1@5 ~@11]
      [g#1@9 ~@7 g#1@5 ~@11]
      [c#2@9 ~@7 c#2@5 ~@11]>`,
    chords: `<[f#3,a#3,d#4] [f#3,b3,d#4] [g#3,b3,d#4] [f3,g#3,c#4]>`
  },
  return: {
    melody: `<[c#5@4 b4@4 a#4@4 g#4@7 ~ a#4@7 ~ f#4@4]
      [f#4@11 ~@5 a#4@5 ~@7 c#5@2 c#5@2]
      [c#5@3 ~ b4@3 ~ a#4@3 ~ g#4@7 ~ a#4@10 ~@2]
      [a#4@4 g#4@6 ~@2 g#4@4 f4@7 ~@5 c#5@2 c#5@2]
      [c#5@3 ~ b4@3 ~ a#4@4 g#4@7 ~@3 f#4@7 ~@3]
      [f#4@11 ~@5 d#4@5 ~@7 c#5@2 c#5@2]
      [c#5@3 ~ d#5@3 ~ a#4@3 ~ g#4@6 ~@2 b4@10 ~@2]
      [g#4@7 ~@5 f4@3 ~ c#4@10 ~@6]
      [c#5@4 b4@4 a#4@4 g#4@7 ~ a#4@7 ~ f#4@4]
      [c#4@6 ~@6 f4@3 ~ a#4@11 ~@5]
      [c#5@4 b4@11 ~ a#4@3 ~ g#4@7 ~ f#4@4]
      [f4@9 ~@7 g#4@5 ~@3 c#4@5 ~@3]>`,
    bass: `<[f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2 f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2]
      [d#2@2 ~@2 d#2@2 ~@6 d#2@2 ~@2 d#2@2 ~@2 d#2@2 ~@6 d#2@2 ~@2]
      [b1@2 ~@2 b1@2 ~@6 b1@2 ~@2 b1@2 ~@2 b1@2 ~@6 b1@2 ~@2]
      [c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2 c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2]
      [f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2 f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2]
      [d#2@2 ~@2 d#2@2 ~@6 d#2@2 ~@2 d#2@2 ~@2 d#2@2 ~@6 d#2@2 ~@2]
      [b1@2 ~@2 b1@2 ~@6 b1@2 ~@2 b1@2 ~@2 b1@2 ~@6 b1@2 ~@2]
      [c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2 c#2@2 ~@2 c#2@2 ~@6 g#2@2 ~@2]
      [f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2 f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2]
      [a#1@2 ~@2 a#1@2 ~@6 a#1@2 ~@2 a#1@2 ~@2 a#1@2 ~@6 a#1@2 ~@2]
      [b1@2 ~@2 b1@2 ~@6 b1@2 ~@2 b1@2 ~@2 b1@2 ~@6 b1@2 ~@2]
      [c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2 c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2]>`,
    chords: `<[f#3,a#3,c#4] [f#3,a#3,d#4] [f#3,b3,d#4] [f3,g#3,c#4] [f#3,a#3,c#4] [f#3,a#3,d#4] [f#3,b3,d#4] [f3,g#3,c#4] [f#3,a#3,c#4] [f3,a#3,c#4] [f#3,b3,d#4] [f3,g#3,c#4]>`
  },
  handoff: {
    melody: `<[f#4@3 ~ f#4@3 ~@5 f#4@3 ~@5 f#4@3 ~@5 c#5@2 c#5@2]
      [f#4@6 ~@6 a#4@6 ~@4 f#4@6 ~@4]
      [d#4@9 ~@11 f#4@6 ~@6]
      [f4@10 ~@8 g#4@5 ~@5 c#5@2 c#5@2]>`,
    bass: `<[f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2 f#2@2 ~@2 f#2@2 ~@6 f#2@2 ~@2]
      [d#2@2 ~@2 d#2@2 ~@6 d#2@2 ~@2 d#2@2 ~@2 d#2@2 ~@6 d#2@2 ~@2]
      [b1@2 ~@2 b1@2 ~@6 b1@2 ~@2 b1@2 ~@2 b1@2 ~@6 f#2@2 ~@2]
      [c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2 c#2@2 ~@2 c#2@2 ~@6 c#2@2 ~@2]>`,
    chords: `<[f#3,a#3,c#4] [f#3,a#3,d#4] [f#3,b3,d#4] [f3,g#3,c#4]>`
  }
}

const lead = (part, level, cutoff) => stack(
  note(part.melody).s("triangle")
    .attack(.013).decay(.19).sustain(.68).release(.052)
    .lpf(cutoff).gain(level).compressor("-17:1.8:9:.015:.12"),
  note(part.melody).s("square")
    .attack(.021).decay(.10).sustain(.38).release(.047)
    .lpf(cutoff * .64).crush(8).coarse(5).gain(level * .22)
).orbit(1)

const drive = (part, level, cutoff) => note(part.bass).s("sawtooth")
  .attack(.008).decay(.12).sustain(.59).release(.036)
  .hpf(29).lpf(cutoff).gain(level).orbit(2)

const glow = (part, level, cutoff) => stack(
  note(part.chords).s("triangle").attack(.21).decay(.24).sustain(.57).release(.19)
    .hpf(145).lpf(cutoff * .78).gain(level * .81).pan(sine.slow(8).range(.40, .60)),
  note(part.chords).late(3/32).s("sine").attack(.15).decay(.23).sustain(.40).release(.22)
    .hpf(330).lpf(990).gain(level * .22).pan(sine.slow(8).range(.69, .31))
).orbit(3)

const leadEcho = (part, level, depth = 7, rate = 8) => note(part.melody).late(3/32).s("triangle")
  .attack(.025).decay(.11).sustain(.23).release(.10)
  .hpf(410).lpf(1700).crush(depth).coarse(rate).gain(level).pan("<.29 .71>").orbit(3)

// Percussion comes from oscillators and noise, with the original rhythm grid.
const kick = (pattern, level) => stack(
  note("g1").s("sine").struct(pattern)
    .attack(.002).decay(.17).sustain(0).release(.02)
    .penv(22).pattack(.001).pdecay(.059)
    .lpf(900).gain(level),
  s("white").struct(pattern)
    .attack(.001).decay(.014).sustain(0).release(.006)
    .bpf(1680).bpq(1.05).gain(level * .21)
).compressor("-15:2.0:8:.012:.075").orbit(4)

const snare = (pattern, level) => stack(
  note("g3").s("triangle").struct(pattern)
    .attack(.001).decay(.092).sustain(0).release(.02)
    .penv(7).pattack(.001).pdecay(.030)
    .hpf(140).lpf(1350).gain(level * .69),
  s("white").struct(pattern)
    .attack(.001).decay(.11).sustain(0).release(.026)
    .bpf(1750).bpq(1).hpf(360).lpf(4600).crush(11).gain(level * 1.19)
).compressor("-16:2.0:8:.012:.08").orbit(4)

const hats = (pattern, level) => s("white").struct(pattern)
  .attack(.001).decay(.037).sustain(0).release(.010)
  .bpf(4900).bpq(1.1).lpf(6800).crush(12).gain(level * 1.07).pan(sine.slow(4).range(.34, .46)).orbit(4)

const openHat = s("white").struct("~ ~ ~ x ~ ~ ~ ~")
  .attack(.003).decay(.15).sustain(0).release(.035)
  .bpf(3900).bpq(.86).lpf(6500).crush(12).gain(.14).pan(.64).orbit(4)
const drums = (full = false) => stack(
  kick("x*4", full ? .51 : .45),
  snare("~ x ~ x", .30),
  hats(full ? "~ x ~ ~ ~ x ~ [x x]" : "~ x ~ x ~ x ~ x", .16),
  full ? openHat : silence
)

const intro = stack(
  lead(score.grid, .39, 1550),
  drive(score.grid, .31, 335),
  glow(score.grid, .11, 720),
  kick("<[x ~ x ~] [x ~ x ~] [x x x x] [x ~ ~ ~]>", .40),
  hats("~ x ~ x", .11)
)

const hook = stack(
  drums(), drive(score.open, .41, 540), lead(score.open, .43, 2010), glow(score.open, .12, 970)
)

const bridge = stack(
  kick("x ~ x ~", .39),
  snare("~ ~ x ~", .29),
  hats("~ x ~ ~ ~ x ~ ~", .115),
  drive(score.middle, .34, 420), lead(score.middle, .40, 1670), glow(score.middle, .14, 830), leadEcho(score.middle, .075, 7, 10)
)

const breakDown = stack(
  drive(score.break, .24, 280), lead(score.break, .40, 1410),
  glow(score.break, .105, 685), leadEcho(score.break, .11, "<7 6 5 5>", "<8 10 13 16>"),
  snare("<~ ~ [~ ~ x ~] [~ x ~ ~]>", .21)
)

const reprise = stack(
  drums(true), drive(score.return, .44, 580), lead(score.return, .45, 2090), glow(score.return, .12, 1020), leadEcho(score.return, .065, 7, 8)
)

const turn = stack(
  kick("<[x x x x] [x ~ x ~] [x ~ x ~] [x ~ x ~]>", .40),
  snare("<[~ x ~ ~] [~ x ~ ~] [~ x ~ ~] [~ ~ ~ ~]>", .23), hats("~ x ~ x", .11),
  drive(score.handoff, .32, 345), lead(score.handoff, .39, 1680), glow(score.handoff, .10, 780)
)

const lowHook = part => note(part.melody).transpose(-12).s("triangle")
  .attack(.026).decay(.21).sustain(.55).release(.078).hpf(110).lpf(1260)
  .crush(9).gain(.36).orbit(1)
const dashChords = part => note(part.chords).struct("~ x ~ [~ x] ~ x ~ ~")
  .s("triangle").attack(.012).decay(.14).sustain(.21).release(.08)
  .hpf(200).lpf(960).pan(sine.slow(8).range(.33,.64)).gain(.11).orbit(3)
const syncEngine = stack(kick("x ~ ~ x ~ ~ x ~",.39),
  snare("~ ~ x ~",.24),hats("~ x ~ ~ [~ x] ~ x ~",.115))

const stems = arrange(
  [4, intro.busgain(.93)],
  [8, hook.busgain(.74)],
  [8, bridge.busgain(.88)],
  [4, breakDown.busgain(1.09)],
  [12, reprise.busgain(.69)],
  [8, stack(lowHook(score.open),drive(score.open,.30,345),dashChords(score.open),syncEngine).busgain(.90)],
  [8, stack(lead(score.middle,.35,1560),drive(score.middle,.32,400),
    dashChords(score.middle),leadEcho(score.middle,.061),drums()).busgain(.83)],
  [8, stack(lowHook(score.break),glow(score.break,.13,790),
    drive(score.break,.27,302),kick("x ~ ~ ~",.33),hats("~ x ~ x",.082)).busgain(.96)],
  [8, stack(lead(score.return,.44,1930),drive(score.return,.41,510),
    dashChords(score.return),drums(true)).busgain(.76)],
  [8, stack(lowHook(score.grid),dashChords(score.grid),drive(score.grid,.33,375),syncEngine,
    leadEcho(score.grid,.043)).busgain(.88)],
  [4, turn.busgain(.89)]
)

// Connect the mix bus once. The compressor stays live across bars and loop seams.
const mixBus = 77
const masterKey = Symbol.for('turbo-lap-e.master')
const take = {}
let connectedBus

function connectMaster() {
  const controller = getSuperdoughAudioController()
  const bus = controller.getBus(mixBus)
  if (bus === connectedBus && bus[masterKey]?.take === take) return

  const previous = bus[masterKey]
  if (previous) {
    bus.disconnect(previous.input)
    previous.output.disconnect()
  }

  const ac = controller.audioContext
  const input = ac.createGain()
  input.gain.value = .92
  const glue = ac.createDynamicsCompressor()
  glue.threshold.value = -13
  glue.knee.value = 10
  glue.ratio.value = 1.65
  glue.attack.value = .021
  glue.release.value = .14

  const ceiling = ac.createWaveShaper()
  ceiling.curve = Float32Array.from({length:2049}, (_, index) => {
    const x = (index - 1024) / 1024
    const a = Math.abs(x)
    return a <= .78 ? x : Math.sign(x) * (.78 + .15 * Math.tanh((a - .78) / .15))
  })
  ceiling.oversample = '2x'

  bus.connect(input)

  // Blend Bulka's native bit-depth and sample-hold processors across the full mix.
  const dry = ac.createGain()
  input.connect(dry).connect(glue)
  let pixel
  try {
    const coarse = new AudioWorkletNode(ac, 'coarse-processor', {outputChannelCount: [2]})
    const crush = new AudioWorkletNode(ac, 'crush-processor', {outputChannelCount: [2]})
    coarse.parameters.get('coarse').value = 4
    crush.parameters.get('crush').value = 6
    const tone = ac.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.value = 5900
    tone.Q.value = .6
    const wet = ac.createGain()
    wet.gain.value = .26
    dry.gain.value = .78
    input.connect(coarse).connect(crush).connect(tone).connect(wet).connect(glue)
    pixel = {coarse, crush}
  } catch (error) {
    console.warn('Turbo Lap E pixel bus:', error.message)
  }
  glue.connect(ceiling)
  ceiling.connect(controller.output.destinationGain)
  bus[masterKey] = {take, input, output: ceiling, pixel}
  connectedBus = bus
}

$: stems.bus(mixBus).dry(0).onSchedule(connectMaster, false)
