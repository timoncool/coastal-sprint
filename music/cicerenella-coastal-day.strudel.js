// @title Cicerenella · Coastal Day
// A small Cicerenella turn, developed over a new 4/4 melody.
// ABC reference: https://baloche.org/tune/tarantella-napoletana/
// 96 bars
setcpm(142 / 4)

const mode = 'coast'
const sections = JSON.parse('[{"style":0,"notes":["g#3@4 ~@2 c4@2 d#4@5 c4@3","c#4@4 c4@2 g#3@6 ~@4","g#3@4 ~@2 c4@2 f4@5 d#4@3","c4@3 c4@3 f4@2 d#4@4 ~@4"],"roots":[["f2","c3"],["c#3","g#3"],["g#2","d#3"],["d#3","a#3"]],"chords":["f3,g#3,c4","c#3,f3,g#3","g#3,c4,d#4","g3,a#3,d#4"]},{"style":1,"notes":["g#3@4 ~@2 c4@2 d#4@5 c4@3","c#4@4 c4@2 g#3@6 ~@4","g#3@4 ~@2 c4@2 f4@5 d#4@3","c4@3 c4@3 f4@2 d#4@4 ~@4"],"roots":[["f2","c3"],["c#3","g#3"],["g#2","d#3"],["d#3","a#3"]],"chords":["f3,g#3,c4","c#3,f3,g#3","g#3,c4,d#4","g3,a#3,d#4"]},{"style":0,"notes":["c#4@4 f4@6 ~@6","c#4@3 ~@3 c4@2 g#3@5 ~@3","c4@4 c4@2 e4@5 g4@3 ~@2","e4@4 c4@4 ~@6 g3@2"],"roots":[["a#2","f3"],["c#3","g#3"],["c3","g3"],["c3","g3"]],"chords":["a#3,c#4,f4","c#3,f3,g#3","c4,e4,g4","c4,e4,g4"]},{"style":2,"notes":["g#3@4 ~@2 c4@2 d#4@5 c4@3","c#4@4 c4@2 g#3@6 ~@4","g#3@4 ~@2 c4@2 f4@5 d#4@3","c4@3 c4@3 f4@2 d#4@4 ~@4"],"roots":[["f2","c3"],["c#3","g#3"],["g#2","d#3"],["d#3","a#3"]],"chords":["f3,g#3,c4","c#3,f3,g#3","g#3,c4,d#4","g3,a#3,d#4"]},{"style":1,"notes":["g#3@4 ~@2 c4@2 d#4@5 c4@3","c#4@4 c4@2 g#3@6 ~@4","g#3@4 ~@2 c4@2 f4@5 d#4@3","c4@3 c4@3 f4@2 d#4@4 ~@4"],"roots":[["f2","c3"],["c#3","g#3"],["g#2","d#3"],["d#3","a#3"]],"chords":["f3,g#3,c4","c#3,f3,g#3","g#3,c4,d#4","g3,a#3,d#4"]},{"style":1,"notes":["c#4@4 f4@6 ~@6","c#4@3 ~@3 c4@2 g#3@5 ~@3","c4@4 c4@2 d#4@5 f4@3 ~@2","e4@4 c4@4 ~@6 g3@2"],"roots":[["a#2","f3"],["c#3","g#3"],["f2","c3"],["c3","g3"]],"chords":["a#3,c#4,f4","c#3,f3,g#3","f3,g#3,c4","c4,e4,g4"]}]')
const grid = JSON.parse('["x ~ ~ ~ x ~ ~ ~ x ~ ~ ~ x ~ ~ ~","~ x ~ x ~ x ~ [x x]"]')
const bars = rows => m('<'+rows.map(row=>'['+row+']').join(' ')+'>')

const lead = (score, intensity) => {
  const notes = note(bars(score.notes))
  const cutoff = mode==='night' ? 1360 : mode==='motor' ? 2020 : 1710
  return stack(
    notes.s("triangle").attack(.012).decay(.154).sustain(.61).release(.08)
      .hpf(126).lpf(cutoff).gain(intensity),
    notes.s("sawtooth").late(1/96).attack(.011).decay(.105).sustain(.30).release(.05)
      .hpf(180).lpf(cutoff*.66).crush(8).coarse(5).gain(intensity*(mode==='motor'?.39:.23))
  ).orbit(1)
}
const bass = (score, intensity) => {
  const rows = score.roots.map(([root,fifth])=>mode==='break'
    ? root+'@3 ~@2 '+root+'@3 ~ '+fifth+'@2 ~@2 '+root+'@3'
    : mode==='motor'
    ? root+'@2 ~ '+root+'@2 ~ '+fifth+'@2 '+root+'@2 ~@2 '+root+'@2 ~@2'
    : '~ '+root+'@2 ~ '+root+'@2 ~ '+fifth+'@2 ~ '+root+'@2 ~ '+root+'@3')
  return note(bars(rows)).s("triangle").attack(.007).decay(.139).sustain(.46).release(.04)
    .hpf(30).lpf(mode==='motor'?265:216).gain(intensity).orbit(2)
}
const chords = (score, gain) => {
  const notes=note(m('<'+score.chords.join(' ')+'>'))
  return (mode==='motor'
    ? notes.struct("x ~ ~ x ~ ~ x ~ x ~ ~ x ~ x ~ ~").s("sawtooth")
      .attack(.008).decay(.095).sustain(.12).release(.055).hpf(202).lpf(1430).crush(8)
    : notes.s("triangle").attack(.15).decay(.25).sustain(.62).release(.198)
      .hpf(206).lpf(790).pan(sine.slow(8).range(.36,.64))
  ).gain(gain).orbit(3)
}
const kick = thin => note("g1").s("sine").struct(thin ? "x ~ ~ ~ x ~ ~ ~" : m(grid[0]))
  .attack(.002).decay(.16).sustain(0).release(.022).penv(21).pattack(.001).pdecay(.060)
  .lpf(860).gain(thin?.39:.46)
const snare = thin => s("white").struct(mode==='motor'?"~ x ~ [x [~ x]]":"~ x ~ x")
  .attack(.002).decay(.10).sustain(0).release(.026).bpf(1730).hpf(465)
  .lpf(3810).crush(9).gain(thin?.16:.244)
const hats = thin => s("white").struct(thin?"~ x ~ x":m(grid[1]))
  .attack(.002).decay(.036).sustain(0).release(.013).bpf(3930).lpf(4930)
  .pan(sine.slow(4).range(.36,.58)).crush(10).gain(mode==='night'?.10:.127)
const rhythm = thin => stack(kick(thin),snare(thin),hats(thin)).orbit(4)

function coastalVerse(score){
  const thin=score.style===0
  return stack(
    lead(score, thin?.42:.456), bass(score,mode==='break'?.41:.345),
    chords(score,mode==='motor'?.095:thin?.065:.086), rhythm(thin)
  ).busgain(thin?.91:score.style===2?.80:.84)
}

function coastalVariation(score,texture){
  const sparse=texture==='sparse',sync=texture==='sync'
  const tune=note(bars(score.notes)).transpose(sparse?-12:0).s("triangle")
    .attack(sparse?.033:.015).decay(sparse?.24:.106).sustain(.57).release(.086)
    .hpf(112).lpf(sparse?950:1450).crush(9).gain(sparse?.36:.42)
  const stabs=note(bars(score.chords)).struct("~ x ~ ~ x ~ [~ x] ~").s("sawtooth")
    .attack(.016).decay(.15).sustain(.18).release(.068).hpf(210).lpf(770)
    .crush(9).pan(sine.slow(6).range(.35,.65)).gain(sync?.096:.063)
  const pulse=note("g1").s("sine").struct(sparse?"x ~ x ~":"x ~ ~ x ~ ~ x ~")
    .penv(18).pdecay(.066).attack(.003).decay(.17).sustain(0).lpf(740).gain(sparse?.32:.405)
  const drums=sync?stack(pulse,snare(false),hats(true)):
    sparse?stack(pulse,hats(true).gain(.066)):rhythm(false)
  return stack(tune,bass(score,sparse?.27:.34),stabs,drums,
    sync?silence:chords(score,.060)).busgain(sparse?.97:.86)
}

const stems = arrange(
  ...sections.slice(0,4).map(score=>[8,coastalVerse(score)]),
  [8,coastalVariation(sections[1],'sync')], [8,coastalVariation(sections[2],'sparse')],
  [8,coastalVariation(sections[4],'drive')], [8,coastalVariation(sections[5],'sync')],
  [8,coastalVariation(sections[0],'sparse')], [8,coastalVariation(sections[3],'drive')],
  ...sections.slice(4).map(score=>[8,coastalVerse(score)])
)



// Connect the mix bus once. The compressor stays live across bars and loop seams.
const mixBus = 80
const masterKey = Symbol.for('cicerenella.master')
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
    console.warn('Cicerenella · Coastal Day pixel bus:', error.message)
  }
  glue.connect(ceiling)
  ceiling.connect(controller.output.destinationGain)
  bus[masterKey] = {take, input, output: ceiling, pixel}
  connectedBus = bus
}

$: stems.bus(mixBus).dry(0).onSchedule(connectMaster, false)
