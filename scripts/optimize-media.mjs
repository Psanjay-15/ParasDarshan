/**
 * Turns the master renders in media-src/ into responsive WebP files in public/media/images/.
 *
 *   npm run media
 *
 * To upgrade a render, replace the file in media-src/ with the 4K master (same name) and re-run.
 * Masters smaller than an output width are enlarged with Lanczos + light sharpening.
 */
import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'media-src'
const OUT = 'public/media/images'
const WIDTHS = [960, 1920, 3840]
// Portrait files are capped so they do not become needlessly tall.
const MAX_WIDTH = { 'tower-cutout': 2240, tower: 2880, 'hero-scene': 2880, 'tower-day': 2880 }

await mkdir(OUT, { recursive: true })
const files = (await readdir(SRC)).filter((file) => /\.(jpe?g|png|webp|tiff?)$/i.test(file))

await Promise.all(
  files.map(async (file) => {
    const { name } = path.parse(file)
    const { width: sourceWidth } = await sharp(path.join(SRC, file)).metadata()

    for (const label of WIDTHS) {
      const width = Math.min(label, MAX_WIDTH[name] ?? label)
      let image = sharp(path.join(SRC, file)).resize({ width, kernel: 'lanczos3' })
      if (width > sourceWidth) image = image.sharpen({ sigma: 1.1, m1: 0.6, m2: 1.6 })
      const info = await image
        .webp({ quality: label === 3840 ? 74 : 80, alphaQuality: 90 })
        .toFile(path.join(OUT, `${name}-${label}.webp`))
      const note = width > sourceWidth ? `enlarged from ${sourceWidth}px` : 'native'
      console.log(`${name}-${label}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB  ${note}`)
    }
  }),
)
