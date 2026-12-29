import type { Metadata } from 'next'
import Container from '@/components/container'
import { site, socialLinks } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact ThinkFarm Productions about film production, equipment rentals or a non-profit project.',
}

export default function Contact() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-[30em] space-y-6">
        <h1 className="text-3xl font-bold">Contact</h1>
        <p>
          If you have a project or collaboration you’d like to discuss, reach out and let us know.
        </p>
        <address className="space-y-2 not-italic">
          <p>
            <a href={`mailto:${site.email}`} className="underline">{site.email}</a>
          </p>
          <p>
            <a href={site.phone.href} className="underline">{site.phone.label}</a>
          </p>
          <p>{site.location}</p>
        </address>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {socialLinks.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="underline">{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  )
}
