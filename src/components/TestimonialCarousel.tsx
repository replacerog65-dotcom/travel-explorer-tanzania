import { useCallback, useEffect, useRef, useState } from 'react'
import { testimonials } from '../data'
import Icon from './Icons'

const AUTOPLAY = 6000

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = testimonials.length
  const timer = useRef<number | undefined>(undefined)

  const go = useCallback(
    (next: number) => setIndex((next + count) % count),
    [count],
  )

  useEffect(() => {
    if (paused) return
    timer.current = window.setTimeout(() => go(index + 1), AUTOPLAY)
    return () => window.clearTimeout(timer.current)
  }, [index, paused, go])

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <button
        type="button"
        className="carousel-arrow carousel-prev"
        aria-label="Previous testimonial"
        onClick={() => go(index - 1)}
      >
        <Icon name="chevron-left" size={22} />
      </button>

      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {testimonials.map((t) => (
            <figure className="testimonial" key={t.id}>
              <span className="testimonial-quote" aria-hidden="true">
                <Icon name="quote" size={34} />
              </span>
              <blockquote>{t.text}</blockquote>
              <div className="testimonial-stars" aria-label={`${t.rating} out of 5`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Icon key={i} name="star" size={16} />
                ))}
              </div>
              <figcaption className="testimonial-author">
                <img src={t.avatar} alt={t.name} loading="lazy" />
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.country}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="carousel-arrow carousel-next"
        aria-label="Next testimonial"
        onClick={() => go(index + 1)}
      >
        <Icon name="chevron-right" size={22} />
      </button>

      <div className="carousel-dots">
        {testimonials.map((t, i) => (
          <button
            key={t.id}
            type="button"
            className={`carousel-dot ${i === index ? 'is-active' : ''}`}
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  )
}
