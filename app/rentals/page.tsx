import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/container'

export const metadata: Metadata = {
  title: 'Production Rentals',
  description:
    'Five-ton grip and lighting truck based in Kelowna, BC, serving the Okanagan-Similkameen, Thompson-Nicola and Kootenay regions.',
}

export default function Rentals() {
  return (
    <Container className="flex flex-col items-center gap-6 py-32 text-center">
      <h1 className="text-4xl font-bold sm:text-6xl">Production Rentals</h1>
      <p>
        Five-ton truck servicing the Okanagan-Similkameen, Thompson-Nicola, and Kootenay regions.
      </p>
      <Link href="/contact" className="button">
        Ask about gear
      </Link>
    </Container>
  )
}
