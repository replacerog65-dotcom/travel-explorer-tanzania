import { Link } from 'react-router-dom'
import { destinations, stats, whyChooseUs } from '../data'
import type { IconName } from '../components/Icons'
import Icon from '../components/Icons'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import Marquee from '../components/Marquee'
import DestinationCard from '../components/DestinationCard'
import TestimonialCarousel from '../components/TestimonialCarousel'

const marqueeWords = [
  'Serengeti',
  'Kilimanjaro',
  'Zanzibar',
  'Ngorongoro',
  'Tarangire',
  'Great Migration',
  'Big Five',
  'Spice Islands',
  'Maasai Culture',
]

export default function Home() {
  const featured = destinations.filter((d) => d.featured)

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="hero-kicker">
            <Icon name="pin" size={16} /> Tanzania, East Africa
          </span>
          <h1 className="hero-title">
            Discover the Beauty of <span className="text-gradient">Tanzania</span>
          </h1>
          <p className="hero-subtitle">
            Explore National Parks, Mountains, Beaches, and Cultural Heritage.
          </p>
          <div className="hero-actions">
            <Link to="/destinations" className="btn btn-primary btn-lg">
              Explore Destinations <Icon name="arrow-right" size={18} />
            </Link>
            <Link to="/packages" className="btn btn-ghost btn-lg">
              <Icon name="play" size={16} /> View Packages
            </Link>
          </div>

          <div className="hero-stats">
            {stats.map((s) => (
              <div className="hero-stat" key={s.id}>
                <strong>
                  <Counter value={s.value} suffix={s.suffix} />
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span className="mouse" />
          <small>Scroll to explore</small>
        </div>
      </section>

      {/* ---------- Marquee strip ---------- */}
      <Marquee
        className="marquee-strip"
        speed={32}
        items={marqueeWords.map((w) => (
          <>
            <Icon name="compass" size={16} /> {w}
          </>
        ))}
      />

      {/* ---------- Featured destinations ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Top Picks</span>
            <h2>Featured Destinations</h2>
            <p className="section-sub">
              Hand-picked wonders that capture the wild, diverse spirit of Tanzania.
            </p>
          </Reveal>

          <div className="grid grid-4">
            {featured.map((d, i) => (
              <Reveal key={d.id} animation="up" delay={i * 90}>
                <DestinationCard destination={d} />
              </Reveal>
            ))}
          </div>

          <Reveal className="section-cta">
            <Link to="/destinations" className="btn btn-outline">
              View All Destinations <Icon name="arrow-right" size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Why choose us ---------- */}
      <section className="section section-tint">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Why Travel With Us</span>
            <h2>Why Choose Us</h2>
            <p className="section-sub">
              Two decades of crafting safe, seamless and soul-stirring journeys.
            </p>
          </Reveal>

          <div className="grid grid-4">
            {whyChooseUs.map((w, i) => (
              <Reveal key={w.id} animation="up" delay={i * 90}>
                <div className="feature-card" data-cursor="hover">
                  <span className="feature-icon">
                    <Icon name={w.icon as IconName} size={26} />
                  </span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Stats band ---------- */}
      <section className="stats-band">
        <div className="container grid grid-4">
          {stats.map((s, i) => (
            <Reveal key={s.id} animation="zoom" delay={i * 90}>
              <div className="stat-block">
                <strong>
                  <Counter value={s.value} suffix={s.suffix} />
                </strong>
                <span>{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Traveler Stories</span>
            <h2>What Our Travelers Say</h2>
            <p className="section-sub">
              Real adventures, real memories — straight from explorers like you.
            </p>
          </Reveal>
          <Reveal>
            <TestimonialCarousel />
          </Reveal>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta-band">
        <div className="container cta-inner">
          <Reveal animation="left">
            <h2>Ready for your Tanzanian adventure?</h2>
            <p>
              Let our experts craft a journey as wild and wonderful as you imagine. Your
              once-in-a-lifetime trip starts with a single message.
            </p>
          </Reveal>
          <Reveal animation="right">
            <Link to="/contact" className="btn btn-light btn-lg">
              Start Planning <Icon name="arrow-right" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
