import Link from 'next/link'
import type { ReactNode } from 'react'

type Props = {
  href: string
  title: string
  /** An image that fills the link. Use empty alt text: the title names the link. */
  children: ReactNode
  className?: string
}

export default function ImageLink({ href, title, children, className = '' }: Props) {
  return (
    <Link href={href} className={`group relative block overflow-hidden rounded-sm ${className}`}>
      {children}
      <span className="absolute inset-0 flex items-center justify-center bg-black/40 p-4 transition-colors duration-500 group-hover:bg-black/60">
        <span className="text-center font-heading font-light uppercase tracking-title text-white">
          {title}
        </span>
      </span>
    </Link>
  )
}
