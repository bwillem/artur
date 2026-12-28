import type { ComponentProps } from 'react'

export default function Container({ className = '', ...props }: ComponentProps<'div'>) {
  return <div className={`mx-auto w-full max-w-site px-4 ${className}`} {...props} />
}
