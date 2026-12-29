import { getBlurDataUrl } from '@/util/media'
import CloudinaryImage from './cloudinary-image'

/** Wide banner at the top of a page. */
export default async function HeroImage({ publicId, alt }: { publicId: string; alt: string }) {
  return (
    <div className="relative h-[300px] overflow-hidden rounded-sm lg:h-[440px]">
      <CloudinaryImage
        publicId={publicId}
        blurDataURL={await getBlurDataUrl(publicId)}
        alt={alt}
        preload
        sizes="(min-width: 1312px) 1280px, 100vw"
      />
    </div>
  )
}
