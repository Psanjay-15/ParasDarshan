/**
 * Paints the moving clouds of the day sky: a strip with a few soft clouds on a transparent background, at a true 4K.
 * Its left and right edges join, so DaySky.jsx can let it drift across the screen without a visible seam.
 * The blue itself is a CSS gradient, so it is perfectly clean at any size.
 *
 *   node scripts/make-sky.mjs
 *
 * For more or less cloud, add or remove lines in CLOUDS.
 */
import sharp from 'sharp'

const WIDTH = 3840
const HEIGHT = 1400
const OUT = 'public/media/images/sky-day-clouds'

// Centre x, centre y, half width, half height (px), strength 0-1, shape number.
const CLOUDS = [
  [620, 420, 470, 130, 0.95, 11],
  [1900, 860, 330, 85, 0.8, 64],
  [2980, 330, 560, 120, 0.85, 43],
]

const random = (x, y, seed) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1274126177)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10)
const noise = (x, y, seed) => {
  const x0 = Math.floor(x), y0 = Math.floor(y)
  const u = ease(x - x0), v = ease(y - y0)
  const top = random(x0, y0, seed) * (1 - u) + random(x0 + 1, y0, seed) * u
  const bottom = random(x0, y0 + 1, seed) * (1 - u) + random(x0 + 1, y0 + 1, seed) * u
  return top * (1 - v) + bottom * v
}
const layers = (x, y, seed, count) => {
  let sum = 0, weight = 0.5, total = 0
  for (let i = 0; i < count; i += 1) {
    sum += noise(x, y, seed) * weight
    total += weight
    weight *= 0.52
    ;[x, y] = [x * 1.62 - y * 1.18 + 17.3, x * 1.18 + y * 1.62 + 9.1]
  }
  return sum / total
}
const smooth = (from, to, value) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

/** Thickness of one cloud at a point: a flat-bottomed mound, broken up by noise. */
const thickness = (dx, dy, halfWidth, halfHeight, seed, detail) => {
  const u = dx / halfWidth
  const v = dy / halfHeight
  const mound = 1 - u * u - v * v * (v > 0 ? 2.6 : 0.8)
  if (mound < -1.2) return 0
  const size = halfHeight * 1.05
  const bend = layers(dx / size / 2 + 5, dy / size / 2, seed + 1, 3) - 0.5
  const puffs = layers(dx / size / 1.5 + bend, dy / size + bend * 0.7, seed, detail) - 0.5
  return smooth(-0.05, 1.05, mound * 0.62 + puffs * 2.1 - 0.1)
}

const pixels = Buffer.alloc(WIDTH * HEIGHT * 4, 255)
for (let i = 3; i < pixels.length; i += 4) pixels[i] = 0

for (const [cx, cy, halfWidth, halfHeight, strength, seed] of CLOUDS) {
  const reachX = Math.round(halfWidth * 1.5)
  const reachY = Math.round(halfHeight * 1.8)
  for (let dy = -reachY; dy <= reachY; dy += 1) {
    const y = cy + dy
    if (y < 0 || y >= HEIGHT) continue
    for (let dx = -reachX; dx <= reachX; dx += 1) {
      const body = thickness(dx, dy, halfWidth, halfHeight, seed, 7)
      if (body < 0.004) continue
      // Sunlight from the upper left: whatever has cloud above it falls into a soft blue shade.
      const above = thickness(dx - halfHeight * 0.22, dy - halfHeight * 0.4, halfWidth, halfHeight, seed, 4)
      const shade = above * body * 0.6
      const i = (y * WIDTH + ((cx + dx + WIDTH) % WIDTH)) * 4
      pixels[i] = 255 - 62 * shade
      pixels[i + 1] = 255 - 38 * shade
      pixels[i + 2] = 255 - 16 * shade
      pixels[i + 3] = 255 * strength * body
    }
  }
}

const sky = sharp(pixels, { raw: { width: WIDTH, height: HEIGHT, channels: 4 } })
await Promise.all(
  [1920, 3840].map(async (width) => {
    const info = await sky.clone().resize({ width }).webp({ quality: 82, alphaQuality: 85 }).toFile(`${OUT}-${width}.webp`)
    console.log(`${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`)
  }),
)
