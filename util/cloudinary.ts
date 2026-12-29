type UrlOptions = {
  publicId: string
  width: number
  /** Crops to this shape, keeping the most interesting part. For example "3:2". */
  aspectRatio?: string
}

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
if (!cloudName) throw new Error('NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not set')

const base = `https://res.cloudinary.com/${cloudName}`

const encodeId = (publicId: string) => publicId.split('/').map(encodeURIComponent).join('/')

export function imageUrl({ publicId, width, aspectRatio }: UrlOptions) {
  const crop = aspectRatio ? `ar_${aspectRatio},c_fill,g_auto` : 'c_limit'
  return `${base}/image/upload/f_auto,q_auto,${crop},w_${width}/${encodeId(publicId)}`
}

/** Tiny JPEG, small enough to inline as a blur placeholder. */
export function blurUrl(publicId: string) {
  return `${base}/image/upload/f_jpg,q_30,w_16/${encodeId(publicId)}.jpg`
}

export function videoUrl(publicId: string) {
  return `${base}/video/upload/f_auto:video,q_auto,c_limit,w_1920/${encodeId(publicId)}`
}
