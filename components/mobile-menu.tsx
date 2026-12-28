'use client'

import { useEffect, useRef, useState } from 'react'
import { navigation } from '@/content/site'
import NavLink from './nav-link'

export default function MobileMenu() {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="-mr-2 p-3 font-heading text-xs uppercase tracking-label"
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full z-20 border-b bg-white px-4 pb-6"
      >
        <ul>
          {navigation.map(({ label, href }) => (
            <li key={href} className="py-3">
              <NavLink
                href={href}
                onClick={() => setOpen(false)}
                className="font-heading text-sm uppercase tracking-label"
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
