// @title Golden Hour Run
// 114 BPM · A major · 80 bars
setcpm(114/4)

const coast = [
  ['e4@5 ~@2 c#4@3 b3@2 a3@4', 'a1', 'e2', 'a3,c#4,e4'],
  ['b3@4 ~@2 g#3@4 b3@3 c#4@3', 'g#1', 'b2', 'g#3,b3,e4'],
  ['e4@5 ~@2 c#4@3 b3@2 a3@4', 'f#2', 'c#3', 'a3,c#4,e4'],
  ['f#3@3 a3@3 d4@6 ~@4', 'd2', 'a2', 'a3,d4,f#4'],
]
const openRoad = [
  ['e4@5 ~@2 f#4@3 e4@2 c#4@4', 'a1', 'e2', 'a3,c#4,e4'],
  ['b3@4 ~@2 e4@4 b3@3 g#3@3', 'e2', 'b2', 'g#3,b3,e4'],
  ['a3@2 c#4@3 e4@6 c#4@3 ~@2', 'f#2', 'c#3', 'a3,c#4,e4'],
  ['d4@4 c#4@2 a3@7 ~@3', 'd2', 'a2', 'a3,d4,f#4'],
]
const returnLane = [
  ['a3@4 ~@2 d4@5 f#3@3 ~@2', 'd2', 'a2', 'a3,d4,f#4'],
  ['g#3@5 b3@3 e4@5 ~@3', 'e2', 'b2', 'g#3,b3,e4'],
  ['c#4@4 ~@2 a3@4 e4@4 ~@2', 'f#2', 'c#3', 'a3,c#4,e4'],
  ['b3@4 g#3@5 e4@3 ~@4', 'e2', 'b2', 'g#3,b3,e4'],
]
const bars = rows => m('<'+rows.map(row=>'['+row+']').join(' ')+'>')

const kick = note("e1").s("sine").struct("x ~ ~ ~ ~ x ~ ~ x ~ ~ ~ x ~ ~ ~")
  .penv(24).pdecay(.064).attack(.003).decay(.21).sustain(0).lpf(650).gain(.39)
const backbeat = s("white").struct("~ x ~ x").late(1/88).attack(.002).decay(.13)
  .sustain(0).release(.022).bpf(1480).hpf(440).lpf(2990).crush(9).gain(.17)
const tick = s("white").struct("~ x ~ [x ~] ~ x ~ [~ x]")
  .attack(.002).decay(.032).sustain(0).bpf(3170).lpf(4370).crush(9)
  .pan(sine.slow(4).range(.34,.66)).gain(.066)

function section(rows,variation){
  const full=variation>=2
  const phrase=note(bars(rows.map(row=>row[0])))
  const melody=phrase.s("triangle").attack(.022).decay(.19).sustain(.67).release(.11)
    .hpf(123).lpf(full?1450:1100).gain(full?.37:.29)
  const edge=phrase.s("square").attack(.022).decay(.13).sustain(.20).release(.07)
    .hpf(207).lpf(825).crush(8).coarse(4).pan(.54).gain(.074)
  const answer=variation===3?phrase.s("sine").late(3/16).attack(.024).decay(.11)
    .sustain(.14).release(.09).hpf(230).lpf(960).pan(.66).gain(.060):silence
  const low=note(bars(rows.map(([,root,fifth])=>root+'@4 ~@2 '+root+'@2 '+fifth+
    '@3 ~@2 '+root+'@2 ~'))).s("triangle").attack(.007).decay(.20).sustain(.47)
    .release(.059).hpf(29).lpf(235).gain(full?.34:.23)
  const pad=note(bars(rows.map(row=>row[3]))).s("triangle").attack(.21).decay(.28)
    .sustain(.57).release(.19).hpf(185).lpf(760).pan(sine.slow(8).range(.36,.63)).gain(.070)
  return stack(melody,edge,answer,low,pad,kick.gain(full?.39:.24),
    variation?backbeat:silence,full?tick:silence).busgain(.86)
}

function goldenVariation(rows,texture){
  const quiet=texture==='quiet',wide=texture==='wide'
  const line=note(bars(rows.map(row=>row[0])))
  const lead=line.transpose(quiet?-12:0).s("triangle").attack(.029).decay(.24)
    .sustain(.62).release(.13).hpf(112).lpf(quiet?970:1410).gain(quiet?.35:.39)
  const answer=line.s("sine").late(3/16).attack(.025).decay(.11).sustain(.12)
    .release(.085).hpf(216).lpf(890).pan(.62).gain(wide?.079:.045)
  const under=note(bars(rows.map(([,root,fifth])=>root+'@5 ~@2 '+fifth+'@2 ~ '+root+'@4 ~@2')))
    .s("triangle").attack(.012).decay(.20).sustain(.48).release(.064).hpf(31).lpf(223).gain(quiet?.25:.32)
  const keys=note(bars(rows.map(row=>row[3]))).struct(quiet?"x ~ ~ ~":"~ x ~ ~ x ~ ~ x")
    .s("triangle").attack(quiet?.13:.028).decay(.19).sustain(.35).release(.15)
    .hpf(166).lpf(775).crush(9).pan(sine.slow(8).range(.32,.62)).gain(.086)
  const drums=quiet?kick.struct("x ~ ~ ~").gain(.24):
    stack(kick.struct(wide?"x ~ x x":"x ~ ~ x ~ x ~ ~").gain(.36),backbeat,wide?tick:silence)
  return stack(lead,answer,under,keys,drums).busgain(quiet?.92:.88)
}

const stems=arrange(
  [4,section(coast,0)], [8,section(coast,2)], [8,section(openRoad,3)],
  [4,section(returnLane,1)], [8,section(openRoad,3)],
  [8,goldenVariation(coast,'quiet')], [8,goldenVariation(openRoad,'sync')],
  [8,goldenVariation(coast,'wide')], [8,goldenVariation(returnLane,'quiet')],
  [8,goldenVariation(openRoad,'wide')], [4,section(coast,2)],
  [4,section(returnLane,1)]
)

// Connect the mix bus once. The compressor stays live across bars and loop seams.
const mixBus = 87
const masterKey = Symbol.for('golden-hour-run.master')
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
    wet.gain.value = .16
    dry.gain.value = .87
    input.connect(coarse).connect(crush).connect(tone).connect(wet).connect(glue)
    pixel = {coarse, crush}
  } catch (error) {
    console.warn('golden-hour-run pixel bus:', error.message)
  }
  glue.connect(ceiling)
  ceiling.connect(controller.output.destinationGain)
  bus[masterKey] = {take, input, output: ceiling, pixel}
  connectedBus = bus
}

$: stems.bus(mixBus).dry(0).onSchedule(connectMaster, false)
