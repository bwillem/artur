import 'server-only'
import { v2 as cloudinary } from 'cloudinary'
import { cache } from 'react'
import { blurUrl } from './cloudinary'

// Credentials come from CLOUDINARY_URL.
cloudinary.config({ secure: true })

type Resource = {
  public_id: string
  filename: string
  resource_type: string
}

export type MediaItem = {
  publicId: string
  filename: string
  blurDataURL?: string
}

/** A missing placeholder should never break a page, so failures return undefined. */
export const getBlurDataUrl = cache(async (publicId: string) => {
  try {
    const response = await fetch(blurUrl(publicId))
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const bytes = Buffer.from(await response.arrayBuffer())
    return `data:image/jpeg;base64,${bytes.toString('base64')}`
  } catch (error) {
    console.warn(`No blur placeholder for ${publicId}:`, error)
    return undefined
  }
})

/** Lists the images and videos in one Cloudinary folder. */
export const getFolder = cache(async (folder: string) => {
  const { resources } = (await cloudinary.search
    .expression(`folder:"${folder}"`)
    .sort_by('public_id', 'asc')
    .max_results(100)
    .execute()) as { resources: Resource[] }

  const toItem = ({ public_id, filename }: Resource): MediaItem => ({
    publicId: public_id,
    filename,
  })

  const images = await Promise.all(
    resources
      .filter((resource) => resource.resource_type === 'image')
      .map(async (resource) => ({
        ...toItem(resource),
        blurDataURL: await getBlurDataUrl(resource.public_id),
      })),
  )
  const videos = resources.filter((resource) => resource.resource_type === 'video').map(toItem)

  return { images, videos }
})
