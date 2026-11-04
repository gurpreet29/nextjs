import Link from 'next/link'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

export default function InternalLink({
  href,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }) {
  return (
    <Link href={href} passHref>
      <a {...props}>{children}</a>
    </Link>
  )
}
