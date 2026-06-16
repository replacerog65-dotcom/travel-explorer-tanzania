import type { ReactNode } from 'react'

interface MarqueeProps {
  items: ReactNode[]
  speed?: number // seconds for one full loop
  reverse?: boolean
  className?: string
}

// Infinite, seamless marquee. The track is duplicated so the animation can
// translate by -50% and loop without any visible jump. Pauses on hover.
export default function Marquee({
  items,
  speed = 28,
  reverse = false,
  className = '',
}: MarqueeProps) {
  const loop = [...items, ...items]
  return (
    <div className={`marquee ${className}`} data-cursor="hover">
      <div
        className="marquee-track"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {loop.map((item, i) => (
          <span className="marquee-item" key={i}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
