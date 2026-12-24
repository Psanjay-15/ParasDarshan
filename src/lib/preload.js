import { imageUrl } from '../data/media'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function loadImage(src) {
  const image = new Image()
  image.src = src
  return image.decode().catch(() => {})
}

/** Resolves when the hero can be shown without popping in. Never blocks longer than 4 seconds. */
export function heroReady() {
  const size = window.innerWidth < 900 ? 960 : 1920
  const assets = Promise.all([
    document.fonts.ready,
    loadImage(imageUrl('tower-cutout', size)),
    wait(1500),
  ])
  return Promise.race([assets, wait(4000)])
}
