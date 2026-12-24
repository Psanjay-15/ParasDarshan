import { images, imageSrcSet, imageUrl } from '../../data/media'

/** Responsive render from data/media.js, up to 4K on large or high-density screens. */
export default function Picture({ name, alt, sizes = '100vw', priority = false, ...rest }) {
  const { width, height, alt: defaultAlt } = images[name]
  return (
    <img
      src={imageUrl(name, 1920)}
      srcSet={imageSrcSet(name)}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt ?? defaultAlt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      draggable="false"
      {...rest}
    />
  )
}
