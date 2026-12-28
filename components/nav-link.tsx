'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

type Props = { href: string; className?: string; onClick?: () => void; children: ReactNode }

export default function NavLink({ href, className = '', ...props }: Props) {
  const pathname = usePathname()
  const isCurrent = pathname === href
  const isWithin = isCurrent || pathname.startsWith(`${href}/`)

  return (
    <Link
      href={href}
      aria-current={isCurrent ? 'page' : undefined}
      className={`border-b text-gray-500 transition-colors hover:border-black hover:text-black ${
        isWithin ? 'border-gray-500' : 'border-transparent'
      } ${className}`}
      {...props}
    />
  )
}
