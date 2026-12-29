import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/container'
import HeroImage from '@/components/hero-image'

export const metadata: Metadata = {
  title: 'Non-profit Work',
  description: 'Film production for humanitarian and non-profit organizations around the world.',
}

export default function NonprofitWork() {
  return (
    <Container className="pt-4">
      <HeroImage
        publicId="not-for-profit"
        alt="A group of men with field packs and headlamps talking in a street"
      />
      <div className="mx-auto max-w-[30em] space-y-4 pt-8">
        <h1 className="text-3xl font-bold">Non-profit Work</h1>
        <p>
          Our ultimate goal is to tell stories of hope and change throughout the world, and
          supporting initiatives that heal, that educate, that foster understanding and love for one
          another and for our planet are our top priority.
        </p>
        <Link href="/contact" className="button">
          Contact us
        </Link>
      </div>
    </Container>
  )
}
