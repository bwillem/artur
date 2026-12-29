import Link from 'next/link'
import Container from '@/components/container'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-6 py-32 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <Link href="/" className="button">
        Back to home
      </Link>
    </Container>
  )
}
