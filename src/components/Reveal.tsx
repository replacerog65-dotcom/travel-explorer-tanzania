import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

type Animation = 'up' | 'left' | 'right' | 'zoom' | 'fade'

interface RevealProps {
  children: ReactNode
  animation?: Animation
  delay?: number
  className?: string
  as?: 'div' | 'section' | 'li' | 'article'
}

// Reveals its children with a transition the first time it scrolls into view.
export default function Reveal({
  children,
  animation = 'up',
  delay = 0,
  className = '',
  as: Tag = 'div',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref as never}
      className={`reveal reveal-${animation} ${shown ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
