import type { ComponentProps } from 'react'
import { ikSrcSet, ikUrl } from '@/lib/imagekit'

type Props = ComponentProps<'img'> & { path: string; sizes: string; large?: boolean }

/** A 16:9 livery photo from ImageKit, loaded at the size it is shown. */
export function Photo({ path, large = false, alt = '', ...props }: Props) {
  return (
    <img
      src={ikUrl(path, { width: large ? 1600 : 640, quality: 72 })}
      srcSet={ikSrcSet(path, 72, large)}
      width={1920}
      height={1080}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      {...props}
    />
  )
}
