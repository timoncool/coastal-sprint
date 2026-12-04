// @title Born Too Early
// Original melody and harmony. Groove reference: Born Too Slow.
// 80 bars
setcpm(128 / 4)
const style = 'bigBeat'
const sections = JSON.parse('[{"kind":"drive","notes":["c4@2 ~@2 g3@3 ~ d#4@3 c4@3 ~@2","g3@2 ~@2 c4@3 ~ a#3@2 g3@4 ~@2","a#3@2 ~@2 f3@3 ~ d4@3 a#3@3 ~@2","c4@3 ~ g#3@5 d#4@3 c4@2 ~@2"],"harmony":[["c2","g2","c3,g3,d#4"],["c2","g2","c3,g3,d#4"],["a#1","f2","f3,a#3,d4"],["g#1","d#2","d#3,g#3,c4"]]},{"kind":"drive","notes":["c4@2 ~@2 g3@3 ~ d#4@3 c4@3 ~@2","g3@2 ~@2 c4@3 ~ a#3@2 g3@4 ~@2","a#3@2 ~@2 f3@3 ~ d4@3 a#3@3 ~@2","c4@3 ~ g#3@5 d#4@3 c4@2 ~@2"],"harmony":[["c2","g2","c3,g3,d#4"],["c2","g2","c3,g3,d#4"],["a#1","f2","f3,a#3,d4"],["g#1","d#2","d#3,g#3,c4"]]},{"kind":"light","notes":["f3@3 c4@5 ~@2 d#4@2 c4@3 ~@1","g#3@4 c4@4 ~@4 d#4@3 ~@1","g3@3 a#3@4 d4@6 ~@2 ~@1","d4@5 ~@2 a#3@6 ~ ~@2"],"harmony":[["f2","c3","f3,g#3,c4"],["g#1","d#2","d#3,g#3,c4"],["g2","d3","d3,g3,a#3"],["a#1","f2","f3,a#3,d4"]]},{"kind":"drive","notes":["c4@2 ~@2 g3@3 ~ d#4@3 c4@3 ~@2","g3@2 ~@2 c4@3 ~ a#3@2 g3@4 ~@2","a#3@2 ~@2 f3@3 ~ d4@3 a#3@3 ~@2","c4@3 ~ g#3@5 d#4@3 c4@2 ~@2"],"harmony":[["c2","g2","c3,g3,d#4"],["c2","g2","c3,g3,d#4"],["a#1","f2","f3,a#3,d4"],["g#1","d#2","d#3,g#3,c4"]]},{"kind":"drive","notes":["c4@2 ~@2 g3@3 ~ d#4@3 c4@3 ~@2","g3@2 ~@2 c4@3 ~ a#3@2 g3@4 ~@2","a#3@2 ~@2 f3@3 ~ d4@3 a#3@3 ~@2","c4@3 ~ g#3@5 d#4@3 c4@2 ~@2"],"harmony":[["c2","g2","c3,g3,d#4"],["c2","g2","c3,g3,d#4"],["a#1","f2","f3,a#3,d4"],["g#1","d#2","d#3,g#3,c4"]]},{"kind":"drive","notes":["f3@3 c4@5 ~@2 d#4@2 c4@3 ~@1","g#3@4 c4@4 ~@4 d#4@3 ~@1","g3@3 a#3@4 d4@6 ~@2 ~@1","d4@5 ~@2 a#3@6 ~ ~@2"],"harmony":[["f2","c3","f3,g#3,c4"],["g#1","d#2","d#3,g#3,c4"],["g2","d3","d3,g3,a#3"],["a#1","f2","f3,a#3,d4"]]},{"kind":"drive","notes":["c4@2 ~@2 g3@3 ~ d#4@3 c4@3 ~@2","g3@2 ~@2 c4@3 ~ a#3@2 g3@4 ~@2","a#3@2 ~@2 f3@3 ~ d4@3 a#3@3 ~@2","c4@3 ~ g#3@5 d#4@3 c4@2 ~@2"],"harmony":[["c2","g2","c3,g3,d#4"],["c2","g2","c3,g3,d#4"],["a#1","f2","f3,a#3,d4"],["g#1","d#2","d#3,g#3,c4"]]},{"kind":"drive","notes":["f3@3 c4@5 ~@2 d#4@2 c4@3 ~@1","g#3@4 c4@4 ~@4 d#4@3 ~@1","g3@3 a#3@4 d4@6 ~@2 ~@1","d4@5 ~@2 a#3@6 ~ ~@2"],"harmony":[["f2","c3","f3,g#3,c4"],["g#1","d#2","d#3,g#3,c4"],["g2","d3","d3,g3,a#3"],["a#1","f2","f3,a#3,d4"]]},{"kind":"light","notes":["c4@2 ~@2 g3@3 ~ d#4@3 c4@3 ~@2","g3@2 ~@2 c4@3 ~ a#3@2 g3@4 ~@2","a#3@2 ~@2 f3@3 ~ d4@3 a#3@3 ~@2","c4@3 ~ g#3@5 d#4@3 c4@2 ~@2"],"harmony":[["c2","g2","c3,g3,d#4"],["c2","g2","c3,g3,d#4"],["a#1","f2","f3,a#3,d4"],["g#1","d#2","d#3,g#3,c4"]]},{"kind":"return","notes":["c4@2 ~@2 g3@3 ~ d#4@3 c4@3 ~@2","g3@2 ~@2 c4@3 ~ a#3@2 g3@4 ~@2","a#3@2 ~@2 f3@3 ~ d4@3 a#3@3 ~@2","c4@3 ~ g#3@5 d#4@3 c4@2 ~@2"],"harmony":[["c2","g2","c3,g3,d#4"],["c2","g2","c3,g3,d#4"],["a#1","f2","f3,a#3,d4"],["g#1","d#2","d#3,g#3,c4"]]}]')
const bars = rows => m('<'+rows.map(row=>'['+row+']').join(' ')+'>')
const prelude = score => note(bars(score.notes))

const melody = (score, level, cutoff) => {
  const tune = prelude(score)
  return stack(
    tune.s("triangle").attack(.012).decay(.17).sustain(.64).release(.092)
      .hpf(138).lpf(cutoff).gain(level),
    tune.s("sawtooth").late(1/96).attack(.016).decay(.12).sustain(.31).release(.067)
      .hpf(191).lpf(cutoff*.67).crush(8).coarse(5).gain(level*(style==='bigBeat'?.34:.22))
  ).orbit(1)
}
const bass = (score, level) => {
  const rows=score.harmony.map(([root,fifth])=>{
    if(style==='cruise')return root+'@3 ~@2 '+root+'@2 '+fifth+'@2 ~@2 '+root+'@3 ~@2'
    if(style==='bigBeat')return root+'@2 ~@2 '+root+'@2 ~ '+fifth+'@2 ~@2 '+root+'@3 ~@2'
    return ('~ '+root+' '+root+' '+root+' ~ '+root+' '+fifth+' '+root+' ').repeat(2).trim()
  })
  return note(bars(rows)).s(style==='bigBeat'?'sawtooth':'triangle')
    .attack(.006).decay(style==='trance'?.071:.134).sustain(.43).release(.046)
    .hpf(30).lpf(style==='bigBeat'?312:228).gain(level).orbit(2)
}
const keys = (score, level) => {
  const voicing=note(bars(score.harmony.map(chord=>chord[2])))
  if(style==='bigBeat')return voicing.struct("~ x ~ ~ ~ x ~ [~ x]").s("sawtooth")
    .attack(.009).decay(.11).sustain(.16).release(.057).hpf(220)
    .lpf(1120).crush(8).gain(level).pan("<.41 .59>").orbit(3)
  if(style==='trance')return voicing.struct("~ x ~ x ~ x ~ x").s("triangle")
    .attack(.007).decay(.112).sustain(.19).release(.052).hpf(242)
    .lpf(sine.slow(8).range(630,1260)).gain(level).pan("<.35 .65>").orbit(3)
  return voicing.s("triangle").attack(.064).decay(.23).sustain(.59).release(.18)
    .hpf(191).lpf(910).gain(level).pan(sine.slow(8).range(.36,.65)).orbit(3)
}
const lift = (score, level) => prelude(score).late(3/32).s("sine")
  .attack(.01).decay(.09).sustain(.25).release(.093).hpf(365)
  .lpf(1260).crush(6).coarse(8).gain(level).pan("<.33 .67>").orbit(3)

const beat = thin => {
  const kicks=style==='cruise' ? m('x ~ ~ ~ ~ x ~ ~ x ~ ~ [~ x] ~ ~ x ~')
    : style==='bigBeat' ? m('x ~ ~ [~ x] ~ ~ x ~ ~ x ~ ~ x ~ [~ x] ~') : m('x*4')
  const kick=note("g1").s("sine").struct(thin ? "x ~ x ~" : kicks)
    .penv(22).pattack(.001).pdecay(.061).attack(.002).decay(.16)
    .sustain(0).release(.021).lpf(880).gain(thin?.40:.465)
  const snare=s("white").struct("~ x ~ x").late(style==='cruise'?1/64:0)
    .attack(.002).decay(.10).sustain(0).release(.021).bpf(1710).hpf(475)
    .lpf(3820).crush(9).gain(thin?.155:.234)
  const h=s("white").struct(style==='cruise'?"~ x ~ [~ x] ~ x ~ x":
    style==='bigBeat'?"~ x ~ x ~ [x x] ~ x":"~ x ~ x ~ x ~ [x x]")
    .attack(.002).decay(style==='trance'?.048:.034).sustain(0).release(.015)
    .bpf(3810).lpf(5160).crush(10).pan(sine.slow(4).range(.37,.61)).gain(thin?.078:.123)
  return stack(kick,snare,h).orbit(4)
}
function nightVerse(score,index){
  const thin=score.kind==='light'
  const exit=score.kind==='return'
  return stack(
    melody(score,thin?.417:.45,1690+(thin?-236:exit?-75:70*Math.min(index,4))),
    bass(score,thin?.295:style==='bigBeat'?.37:.348),
    keys(score,thin?.10:style==='cruise'?.091:.077),
    style==='cruise'&&thin?lift(score,.042):silence,
    beat(thin)
  ).busgain(thin?.96:exit?.88:.84)
}

function nightVariation(score,half){
  const lead=prelude(score).transpose(half?-12:0).s(half?"triangle":"square")
    .attack(.014).decay(.145).sustain(.51).release(.076).hpf(118)
    .lpf(half?1080:1420).crush(8).coarse(4).gain(half?.345:.34).orbit(1)
  const kick=note("g1").s("sine").struct(half?"x ~ ~ x ~ ~ x ~":"x ~ x ~ ~ x ~ x")
    .penv(23).pdecay(.060).attack(.002).decay(.165).sustain(0).lpf(800).gain(.42)
  const clap=s("white").struct(half?"~ ~ x ~":"~ x ~ x").attack(.002).decay(.13)
    .sustain(0).release(.02).bpf(1540).lpf(3500).crush(9).gain(half?.19:.22)
  const hats=s("white").struct("~ x ~ [x ~] ~ x ~ [~ x]").attack(.002).decay(.038)
    .sustain(0).bpf(3500).lpf(4470).crush(8).pan(sine.slow(8).range(.34,.65)).gain(.085)
  return stack(lead,bass(score,half?.32:.37),keys(score,half?.095:.074),kick,clap,
    half?silence:hats,half?silence:lift(score,.062)).busgain(half?.92:.88)
}

const stems = arrange(
  ...sections.slice(0,7).map((score,index)=>[4,nightVerse(score,index)]),
  [8,nightVariation(sections[0],true)], [8,nightVariation(sections[2],false)],
  [8,nightVariation(sections[2],true)], [8,nightVariation(sections[0],false)],
  [8,nightVariation(sections[7],false)],
  ...sections.slice(7).map((score,index)=>[4,nightVerse(score,index+7)])
)



// Connect the mix bus once. The compressor stays live across bars and loop seams.
const mixBus = 84
const masterKey = Symbol.for('born-too-early.master')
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
    console.warn('Born Too Early pixel bus:', error.message)
  }
  glue.connect(ceiling)
  ceiling.connect(controller.output.destinationGain)
  bus[masterKey] = {take, input, output: ceiling, pixel}
  connectedBus = bus
}

$: stems.bus(mixBus).dry(0).onSchedule(connectMaster, false)
