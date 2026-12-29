import Link from 'next/link'
import { navigation, site } from '@/content/site'
import Container from './container'
import MobileMenu from './mobile-menu'
import NavLink from './nav-link'
import Wordmark from './wordmark'

export default function Header() {
  return (
    <header className="relative border-b">
      <Container className="flex items-center justify-between py-6">
        <Link href="/" aria-label={`${site.name} home`}>
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <NavLink href={href} className="font-heading text-xs uppercase tracking-label">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu />
      </Container>
    </header>
  )
}
