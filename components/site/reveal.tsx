import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Static content avoids per-card hydration and observers on the landing page.
export function Reveal({
  children,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'section' | 'span'
}) {
  return <Tag className={cn(className)}>{children}</Tag>
}
