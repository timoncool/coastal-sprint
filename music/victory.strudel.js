// @title Voxel Racing · Victory
setcpm(144 / 4)

const brass = phrase => note(phrase).s("square")
  .attack(.012).decay(.13).sustain(.44).release(.24)
  .lpf(1850).gain(.18)
const harmony = phrase => note(phrase).s("triangle")
  .attack(.035).release(.36).lpf(1350).gain(.13).pan(.39)
const bass = phrase => note(phrase).s("triangle")
  .attack(.014).release(.17).lpf(620).gain(.22)

$: arrange(
  [1, stack(brass("f#4@2 ~ a#4 c#5@2 ~ c#5"), harmony("f#3,a#3,c#4"), bass("f#2@5 ~@3"))],
  [1, stack(brass("d#5@3 c#5 b4@2 g#4@2"), harmony("b3,d#4,f#4@4 c#4,e#4,g#4@4"),
    bass("b2@4 c#3@3 ~"))],
  [1, stack(brass("a#4@2 c#5 d#5 f#5@4"), harmony("f#3,a#3,c#4,f#4"),
    bass("f#2"), note("a#5@2 ~@6").s("sine").gain(.105).attack(.008).release(.37).pan(.62))],
  [1, stack(bass("f#2@2 ~@6"), inkMarker('finished').late(.65))],
)
