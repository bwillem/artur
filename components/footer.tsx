import Image from 'next/image'
import Link from 'next/link'
import { navigation, site, socialLinks } from '@/content/site'
import Container from './container'
import NavLink from './nav-link'
import Wordmark from './wordmark'

const linkClass = 'transition-colors hover:text-black hover:underline'

export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <Container className="flex flex-col items-center gap-8 py-14 text-center text-xs text-gray-500">
        <Link href="/" aria-label={`${site.name} home`} className="flex flex-col items-center gap-2 text-black">
          <Image alt="" src="/think-farm.png" width={64} height={64} />
          <Wordmark />
        </Link>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <NavLink href={href}>{label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <address className="flex flex-wrap justify-center gap-x-8 gap-y-3 not-italic">
          <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
          <a href={site.phone.href} className={linkClass}>{site.phone.label}</a>
          <span>{site.location}</span>
        </address>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {socialLinks.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className={linkClass}>{label}</a>
            </li>
          ))}
        </ul>
        <p>
          Copyright {new Date().getFullYear()} {site.name}
        </p>
      </Container>
    </footer>
  )
}
