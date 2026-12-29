'use client'

import Image, { type ImageProps } from 'next/image'
import { imageUrl } from '@/util/cloudinary'

type Props = Omit<
  ImageProps,
  'src' | 'alt' | 'loader' | 'placeholder' | 'sizes' | 'quality' | 'width' | 'height' | 'fill'
> & {
  publicId: string
  /** Describe the picture, or pass "" if it is purely decorative. */
  alt: string
  /** How wide the image is displayed at each screen size. */
  sizes: string
  /** Crops the delivered image, for example "3:2". */
  aspectRatio?: string
}

/**
 * Fills its parent, which must be positioned and have a size.
 * Cloudinary does the resizing, so images skip Next.js's own optimizer.
 */
export default function CloudinaryImage({
  publicId,
  aspectRatio,
  alt,
  blurDataURL,
  className = '',
  ...props
}: Props) {
  return (
    <Image
      {...props}
      fill
      alt={alt}
      src={publicId}
      loader={({ width }) => imageUrl({ publicId, width, aspectRatio })}
      placeholder={blurDataURL ? 'blur' : 'empty'}
      blurDataURL={blurDataURL}
      className={`object-cover ${className}`}
    />
  )
}
