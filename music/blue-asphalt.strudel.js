// @title Blue Asphalt
// D minor. Low, syncopated hook with a quieter answer across the wet circuit.
// 80 bars
setcpm(134 / 4)

// Rows are [lead on a 16-step grid, bass root, fifth, pad voicing].
const verse = [
  ['d4@3 ~@2 f4@2 a3@5 ~@4', 'd2', 'a2', 'd3,f3,a3'],
  ['g3@2 ~@2 a3@3 f4@4 d4@3 ~@2', 'bb1', 'f2', 'd3,f3,bb3'],
  ['c4@3 ~@2 e4@2 g3@5 ~@4', 'c2', 'g2', 'e3,g3,c4'],
  ['a3@3 ~@2 c4@2 f4@4 e4@2 d4@3', 'd2', 'a2', 'f3,a3,d4'],
]
const answer = [
  ['f4@4 e4@2 d4@6 ~@4', 'bb1', 'f2', 'f3,bb3,d4'],
  ['a3@3 ~@2 c4@3 a3@3 g3@3 ~@2', 'f2', 'c3', 'f3,a3,c4'],
  ['g3@4 ~@2 bb3@4 d4@4 ~@2', 'g2', 'd3', 'g3,bb3,d4'],
  ['e4@3 ~@2 c#4@3 a3@5 ~@3', 'a1', 'e2', 'e3,g3,a3,c#4'],
]
const bridge = [
  ['g3@6 ~@2 bb3@5 ~@3', 'g2', 'd3', 'g3,bb3,d4'],
  ['a3@4 ~@2 f4@4 d4@4 ~@2', 'bb1', 'f2', 'f3,a3,bb3,d4'],
  ['e4@5 ~@2 c4@5 ~@4', 'c2', 'g2', 'e3,g3,c4'],
  ['e4@4 ~@2 c#4@4 a3@4 ~@2', 'a1', 'e2', 'e3,g3,a3,c#4'],
]
const bars = rows => m('<' + rows.map(row => '[' + row + ']').join(' ') + '>')
const kick = hit => note("g1").s("sine").struct(hit).penv(23).pdecay(.058)
  .attack(.002).decay(.157).sustain(0).release(.025).lpf(730).gain(.42)
const snare = s("white").struct("~ x ~ x").late(1/70).attack(.002).decay(.10).sustain(0)
  .release(.016).bpf(1880).lpf(3550).crush(9).gain(.20)
const hats = s("white").struct("~ x ~ [~ x] ~ x [~ x] x").attack(.002).decay(.034)
  .sustain(0).bpf(3800).lpf(5100).crush(8).pan(sine.slow(4).range(.33,.63)).gain(.075)

function section(rows,energy) {
  const full=energy>=2,wide=energy===3
  const line=note(bars(rows.map(([lead])=>lead)))
  const bass=note(bars(rows.map(([,root,fifth])=>root+'@3 ~@2 '+root+'@2 ~ '+
    fifth+'@2 '+root+'@3 ~@3'))).s("triangle")
    .attack(.005).decay(.17).sustain(.46).release(.056).hpf(29).lpf(254).gain(full?.34:.26)
  const pad=note(bars(rows.map(row=>row[3]))).s("triangle").attack(.11).decay(.24)
    .sustain(.49).release(.19).hpf(175).lpf(full?880:670).pan(sine.slow(8).range(.39,.61)).gain(.079)
  const lead=line.s("triangle").attack(.016).decay(.15).sustain(.64).release(.081)
    .hpf(131).lpf(full?1470:1070).gain(full?.38:.29)
  const texture=line.s("sawtooth").late(1/96).attack(.017).decay(.10).sustain(.23).release(.061)
    .hpf(208).lpf(930).crush(8).coarse(5).pan(.46).gain(full?.093:.064)
  const echo=wide?line.s("sine").late(3/16).attack(.01).decay(.055).sustain(.15).release(.06)
    .hpf(220).lpf(820).pan(.68).gain(.058):silence
  return stack(bass,pad,lead,texture,echo,
    kick(full?"x ~ ~ [~ x] ~ ~ x ~ x ~ ~ ~ ~ x ~ ~":"x ~ x ~"),
    snare.gain(full?.20:.115),full?hats:silence).busgain(.87)
}

function rainVariation(rows,sectionType){
  const underpass=sectionType==='underpass',lift=sectionType==='lift'
  const notes=note(bars(rows.map(row=>row[0]))).transpose(underpass?-12:0)
  const melody=notes.s("triangle").attack(underpass?.029:.014).decay(.18)
    .sustain(.59).release(.10).hpf(105).lpf(underpass?815:1450).gain(.38)
  const keys=note(bars(rows.map(row=>row[3]))).struct(underpass?"x ~ ~ ~":"~ x ~ ~ x ~ ~ x")
    .s("triangle").attack(.034).decay(.17).sustain(.27).release(.10)
    .hpf(174).lpf(900).pan(sine.slow(8).range(.39,.65)).gain(.081)
  const low=note(bars(rows.map(([,root,fifth])=>root+'@5 ~@2 '+fifth+'@2 ~ '+root+'@4 ~@2')))
    .s(lift?"sawtooth":"triangle").attack(.010).decay(.15).sustain(.39)
    .release(.052).hpf(30).lpf(lift?251:203).gain(underpass?.26:.32)
  const mist=notes.s("sine").late(3/16).attack(.027).decay(.08).sustain(.18)
    .release(.069).hpf(240).lpf(960).crush(8).pan(.63).gain(.054)
  return stack(melody,keys,low,kick(underpass?"x ~ ~ ~":"x ~ x ~ ~ x ~ x"),
    underpass?mist:snare.gain(.20),lift?stack(hats,mist):silence).busgain(underpass?.91:.86)
}

const stems=arrange(
  [4,section(verse,0)], [4,section(verse,2)], [4,section(answer,2)],
  [4,section(verse,3)], [4,section(answer,3)], [4,section(verse,2)],
  [4,section(answer,2)], [4,section(bridge,1)],
  [8,rainVariation(verse,'underpass')], [8,rainVariation(answer,'sync')],
  [8,rainVariation(verse,'lift')], [8,rainVariation(bridge,'underpass')],
  [8,rainVariation(answer,'lift')],
  [4,section(verse,3)], [4,section(answer,2)]
)

// Connect the mix bus once. The compressor stays live across bars and loop seams.
const mixBus = 85
const masterKey = Symbol.for('blue-asphalt.master')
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
    wet.gain.value = .19
    dry.gain.value = .87
    input.connect(coarse).connect(crush).connect(tone).connect(wet).connect(glue)
    pixel = {coarse, crush}
  } catch (error) {
    console.warn('blue-asphalt pixel bus:', error.message)
  }
  glue.connect(ceiling)
  ceiling.connect(controller.output.destinationGain)
  bus[masterKey] = {take, input, output: ceiling, pixel}
  connectedBus = bus
}

$: stems.bus(mixBus).dry(0).onSchedule(connectMaster, false)
