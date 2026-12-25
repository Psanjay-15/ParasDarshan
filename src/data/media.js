/** Every render lives in media-src/ and is exported to public/media/images by `npm run media`. */
const BASE = `${import.meta.env.BASE_URL}media/`

export const images = {
  'tower-day': { width: 1481, height: 1600, largest: 2880, alt: 'Paras Darshan tower under a clear sky, G+21 with a commercial podium' },
  'tower-cutout': { width: 935, height: 1430, largest: 2240, alt: 'Paras Darshan tower' },
  'hero-scene': { width: 1481, height: 1522, largest: 2880, alt: 'Paras Darshan, the whole tower from the street to the roof' },
  balconies: { width: 1600, height: 896, largest: 3840, alt: 'Lit balconies at dusk, above the road' },
  living: { width: 1600, height: 900, largest: 3840, alt: 'Living and dining room' },
  lobby: { width: 1600, height: 900, largest: 3840, alt: 'Marble entrance lobby with reception' },
  rooftop: { width: 1600, height: 1157, largest: 3840, alt: 'Aerial view of the rooftop gardens and decks' },
}

export const imageUrl = (name, size) => `${BASE}images/${name}-${size}.webp`

export const imageSrcSet = (name) =>
  [
    `${imageUrl(name, 960)} 960w`,
    `${imageUrl(name, 1920)} 1920w`,
    `${imageUrl(name, 3840)} ${images[name].largest}w`,
  ].join(', ')

/** Painted by scripts/make-sky.mjs: 1920 or 3840 px wide, transparent around the clouds, repeats sideways. */
export const dayClouds = (size) => `${BASE}images/sky-day-clouds-${size}.webp`
