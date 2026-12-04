// @title Voxel Racing · After the Lap
// Two-bar finish cue: Am9 to Fmaj7, with all held melody pitches in the voicings.
setcpm(123 / 4)

const bell = phrase => note(phrase).s("triangle")
  .attack(.016).decay(.24).sustain(.43).release(.24)
  .hpf(147).lpf(1330).gain(.31)
const bed = phrase => note(phrase).s("sine")
  .attack(.085).decay(.23).sustain(.58).release(.37)
  .hpf(61).lpf(740).gain(.13).pan(.43)

$: arrange(
  [1, stack(bell("e4@3 ~ c4@2 a3@2"), bed("a2,c3,e3,a3"))],
  [1, stack(bell("f4@2 c4@2 a3@2 ~@2"), bed("f2,a2,c3,e3"), inkMarker('finished').late(.9))],
)
