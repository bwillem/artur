import type { Metadata } from 'next'
import CloudinaryImage from '@/components/cloudinary-image'
import Container from '@/components/container'
import ImageLink from '@/components/image-link'
import { getProjects } from '@/util/projects'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Documentary, non-profit and commercial film projects by ThinkFarm Productions.',
}

export default async function Portfolio() {
  const projects = await getProjects()

  return (
    <Container className="pt-4">
      <h1 className="sr-only">Portfolio</h1>
      <ul className="grid gap-4 md:grid-cols-3">
        {projects.map(({ slug, title, cover }, index) => (
          <li key={slug}>
            <ImageLink href={`/portfolio/${slug}`} title={title} className="aspect-[3/2]">
              <CloudinaryImage
                publicId={cover.publicId}
                blurDataURL={cover.blurDataURL}
                alt=""
                aspectRatio="3:2"
                preload={index === 0}
                sizes="(min-width: 1312px) 416px, (min-width: 768px) 33vw, 100vw"
              />
            </ImageLink>
          </li>
        ))}
      </ul>
    </Container>
  )
}
