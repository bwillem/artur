import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CloudinaryImage from '@/components/cloudinary-image'
import Container from '@/components/container'
import { imageUrl, videoUrl } from '@/util/cloudinary'
import { getFolder } from '@/util/media'
import { getProjects } from '@/util/projects'

export const revalidate = 86400
export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

async function getProject(params: Props['params']) {
  const { slug } = await params
  const project = (await getProjects()).find((candidate) => candidate.slug === slug)
  return project ?? notFound()
}

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title } = await getProject(params)
  return { title }
}

export default async function ProjectPage({ params }: Props) {
  const { title, folder, cover } = await getProject(params)
  const { images, videos } = await getFolder(folder)
  const poster = imageUrl({ publicId: cover.publicId, width: 1280, aspectRatio: '16:9' })

  return (
    <Container className="space-y-8 pt-8">
      <h1 className="text-3xl font-bold">{title}</h1>
      {videos.map(({ publicId }) => (
        <video
          key={publicId}
          controls
          playsInline
          preload="none"
          poster={poster}
          src={videoUrl(publicId)}
          aria-label={title}
          className="aspect-video w-full rounded-sm bg-black"
        />
      ))}
      {videos.length === 0 && (
        <div className="relative aspect-video overflow-hidden rounded-sm">
          <CloudinaryImage
            publicId={cover.publicId}
            blurDataURL={cover.blurDataURL}
            alt={title}
            preload
            sizes="(min-width: 1312px) 1280px, 100vw"
          />
        </div>
      )}
      {images.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-3">
          {images.map(({ publicId, blurDataURL }, index) => (
            <li key={publicId} className="relative aspect-[3/2] overflow-hidden rounded-sm">
              <CloudinaryImage
                publicId={publicId}
                blurDataURL={blurDataURL}
                alt={`${title}, still ${index + 1}`}
                aspectRatio="3:2"
                sizes="(min-width: 1312px) 416px, (min-width: 768px) 33vw, 100vw"
              />
            </li>
          ))}
        </ul>
      )}
    </Container>
  )
}
