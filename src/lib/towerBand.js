/**
 * Geometry for lighting up one group of floors on the tower render.
 * Each edge is a line across the building (left to right) in the pixel space of media-src/tower-cutout.png.
 * Level i is the area between EDGES[i] and EDGES[i + 1]. All edges have the same number of points,
 * so the band can slide smoothly from one level to the next.
 */
export const TOWER = { width: 935, height: 1430 }

const EDGES = [
  // ground
  [[24, 1424], [90, 1424], [160, 1424], [230, 1424], [290, 1424], [385, 1424], [490, 1424], [560, 1424], [650, 1424], [720, 1424], [766, 1424], [812, 1424], [840, 1424], [860, 1424]],
  // top of the commercial floors
  [[20, 1320], [90, 1318], [160, 1316], [230, 1314], [290, 1312], [385, 1300], [490, 1288], [560, 1283], [650, 1282], [720, 1282], [766, 1283], [812, 1290], [860, 1297], [900, 1304]],
  // top of the podium
  [[12, 1182], [90, 1155], [162, 1132], [190, 1126], [255, 1110], [385, 1086], [490, 1068], [540, 1060], [650, 1046], [720, 1054], [760, 1066], [812, 1086], [860, 1104], [916, 1124]],
  // top of the planting above the podium
  [[12, 1178], [90, 1150], [160, 1128], [162, 1082], [255, 1018], [385, 984], [490, 960], [560, 958], [665, 928], [740, 926], [808, 942], [812, 985], [850, 998], [908, 1016]],
  // underside of the parapet
  [[10, 575], [248, 362], [278, 388], [398, 300], [402, 235], [558, 98], [575, 118], [650, 60], [690, 140], [712, 190], [740, 262], [806, 225], [838, 360], [838, 440]],
  // roofline
  [[6, 520], [248, 308], [278, 336], [396, 243], [398, 184], [558, 41], [575, 66], [650, 6], [692, 92], [714, 138], [741, 218], [808, 174], [838, 326], [838, 420]],
]

// The homes are set back from the podium, so their lower edge stops short of its right-hand end.
const HOMES_BASE = EDGES[3].map(([x, y]) => (x > 806 ? [830, 944] : [x, y]))
const bottomOf = (level) => (level === 3 ? HOMES_BASE : EDGES[level])

const mix = (a, b, t) => a + (b - a) * t

const mixEdge = (from, to, t) => from.map(([x, y], i) => [mix(x, to[i][0], t), mix(y, to[i][1], t)])

/** Outline of the band at a (possibly fractional) level: 0 = commercial … 4 = rooftop. */
export function bandAt(level) {
  const base = Math.min(Math.floor(level), EDGES.length - 2)
  const next = Math.min(base + 1, EDGES.length - 2)
  const t = level - base
  const bottom = mixEdge(bottomOf(base), bottomOf(next), t)
  const top = mixEdge(EDGES[base + 1], EDGES[next + 1], t)
  return [...top, ...bottom.reverse()]
}

export const toSvgPoints = (points) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')

export const toClipPath = (points) =>
  `polygon(${points
    .map(([x, y]) => `${((x / TOWER.width) * 100).toFixed(2)}% ${((y / TOWER.height) * 100).toFixed(2)}%`)
    .join(', ')})`
