import Image from 'next/image'
import Container from '@/components/container'
import ImageLink from '@/components/image-link'
import { site } from '@/content/site'
import about from '@/public/img/about.png'
import cinematography from '@/public/img/cinematography.png'
import nonprofit from '@/public/img/nonprofit.png'

const bands = [
  { title: 'Cinematography', href: '/portfolio', image: cinematography },
  { title: 'Gear rental', href: '/rentals', image: about },
  { title: 'Non-profit', href: '/our-nonprofit-work', image: nonprofit },
]

export default function Home() {
  return (
    <Container className="flex flex-col gap-4 pt-4">
      <h1 className="sr-only">{site.name}</h1>
      {bands.map(({ title, href, image }, index) => (
        <ImageLink key={href} href={href} title={title} className="aspect-[3/2] sm:aspect-[3/1]">
          <Image
            src={image}
            alt=""
            fill
            preload={index === 0}
            placeholder="blur"
            // On phones the 3:1 image is cropped to 3:2, so it renders at twice the box width.
            sizes="(min-width: 1312px) 1280px, (min-width: 640px) 100vw, 200vw"
            className="object-cover"
          />
        </ImageLink>
      ))}
    </Container>
  )
}
