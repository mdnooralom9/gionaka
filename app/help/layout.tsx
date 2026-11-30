import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Help & Support',
  description: 'Find answers to common questions about Gionaka and contact the support team.',
  alternates: { canonical: 'https://gionaka.com/help' },
  openGraph: { title: 'Help & Support | Gionaka', url: 'https://gionaka.com/help' },
}

export default function HelpLayout({ children }: { children: ReactNode }) {
  return children
}
