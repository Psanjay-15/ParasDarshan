/**
 * Takes the sunset sky out of the tower render and writes two pictures to media-src/:
 *   hero-scene.png  the whole tower on its street, transparent around it, for the moving sky of the page
 *   tower-day.jpg   the full render in front of a clear day sky, for the overview and the gallery
 *
 *   node scripts/make-sky.mjs && node scripts/make-hero-scene.mjs && npm run media
 *
 * The tower comes from tower-cutout.png, the street and trees from tower.jpg (the same render, uncropped).
 */
import sharp from 'sharp'

const OFFSET = { x: 312, y: 78 } // where tower-cutout.png sits inside tower.jpg
const TOP = 78 // everything above the roof is sky
const TREES = 1262 // highest point of the trees beside the building
const ROAD = 1478 // from here down there is no sky left

const raw = (file) => sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const [{ data: scene, info }, { data: tower, info: towerInfo }] = await Promise.all([
  raw('media-src/tower.jpg'),
  raw('media-src/tower-cutout.png'),
])
const { width, height } = info
const smooth = (from, to, value) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

const outHeight = height - TOP
const out = Buffer.alloc(width * outHeight * 4)
const full = Buffer.alloc(width * height * 4)
for (let y = TOP; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const i = (y * width + x) * 4
    const o = ((y - TOP) * width + x) * 4
    const tx = x - OFFSET.x
    const ty = y - OFFSET.y
    const inside = tx >= 0 && tx < towerInfo.width && ty >= 0 && ty < towerInfo.height
    const towerAlpha = inside ? tower[(ty * towerInfo.width + tx) * 4 + 3] / 255 : 0

    let street = 0
    let streetFull = 0
    if (y > TREES) {
      const light = 0.3 * scene[i] + 0.59 * scene[i + 1] + 0.11 * scene[i + 2]
      const leaves = 1 - smooth(92, 142, light)
      const road = smooth(ROAD - 10, ROAD + 8, y)
      // The street dissolves at both sides; the page continues it with haze.
      const sides = smooth(40, 300, x) * (1 - smooth(1330, 1470, x))
      streetFull = Math.max(leaves, road)
      street = streetFull * sides
    }

    const alpha = Math.max(towerAlpha, street)
    // Daylight on the street: less of the orange evening light.
    const grey = 0.3 * scene[i] + 0.59 * scene[i + 1] + 0.11 * scene[i + 2]
    const day = 0.45 * streetFull * (1 - towerAlpha)
    const cool = [0.97, 1, 1.06]
    for (let k = 0; k < 3; k += 1) {
      const value = scene[i + k] + (grey * cool[k] - scene[i + k]) * day
      out[o + k] = Math.min(255, value)
    }
    out[o + 3] = alpha * 255

    const f = (y * width + x) * 4
    out.copy(full, f, o, o + 3)
    full[f + 3] = Math.max(towerAlpha, streetFull) * 255
  }
}

await sharp(out, { raw: { width, height: outHeight, channels: 4 } }).png().toFile('media-src/hero-scene.png')

const sky = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#7FBCEA"/><stop offset=".38" stop-color="#A6D2F2"/>
    <stop offset=".72" stop-color="#CFE7F8"/><stop offset="1" stop-color="#EDF6FC"/>
  </linearGradient>
  <rect width="100%" height="100%" fill="url(#sky)"/>
</svg>`)
const clouds = await sharp('public/media/images/sky-day-clouds-3840.webp').resize({ width: 2600 }).extract({ left: 0, top: 0, width, height: 940 }).toBuffer()
await sharp(sky)
  .composite([
    { input: clouds, left: 0, top: 60 },
    { input: full, raw: { width, height, channels: 4 }, left: 0, top: 0 },
  ])
  .jpeg({ quality: 95, chromaSubsampling: '4:4:4' })
  .toFile('media-src/tower-day.jpg')
console.log(`hero-scene.png ${width}x${outHeight}, tower-day.jpg ${width}x${height}`)
