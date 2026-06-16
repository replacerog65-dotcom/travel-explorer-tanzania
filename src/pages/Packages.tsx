import { Link } from 'react-router-dom'
import { packages } from '../data'
import Icon from '../components/Icons'
import Reveal from '../components/Reveal'
import PackageCard from '../components/PackageCard'

const included = [
  { icon: 'shield', title: 'Fully Insured', text: 'Every trip is covered end to end.' },
  { icon: 'headset', title: '24/7 Support', text: 'A coordinator on call, always.' },
  { icon: 'compass', title: 'Expert Guides', text: 'Licensed, local and passionate.' },
  { icon: 'check', title: 'No Hidden Fees', text: 'Transparent, all-inclusive pricing.' },
] as const

export default function Packages() {
  return (
    <>
      <section className="page-hero page-hero--pkg">
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Reveal>
            <span className="eyebrow eyebrow--light">Curated Journeys</span>
            <h1>Tour Packages</h1>
            <p>
              Thoughtfully designed itineraries that balance adventure, comfort and value —
              ready to book, easy to customise.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Choose Your Adventure</span>
            <h2>Popular Packages</h2>
            <p className="section-sub">
              Pick a journey below — each one can be tailored to your dates and dreams.
            </p>
          </Reveal>

          <div className="grid grid-2 grid-2--wide">
            {packages.map((p, i) => (
              <Reveal key={p.id} animation="up" delay={(i % 2) * 110}>
                <PackageCard pkg={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Always Included</span>
            <h2>What Every Package Comes With</h2>
          </Reveal>
          <div className="grid grid-4">
            {included.map((item, i) => (
              <Reveal key={item.title} animation="zoom" delay={i * 90}>
                <div className="feature-card feature-card--sm" data-cursor="hover">
                  <span className="feature-icon">
                    <Icon name={item.icon} size={24} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <Reveal animation="left">
            <h2>Can’t find the perfect fit?</h2>
            <p>
              We build bespoke itineraries from scratch. Tell us your dream and we’ll make it
              real — your way, your pace, your budget.
            </p>
          </Reveal>
          <Reveal animation="right">
            <Link to="/contact" className="btn btn-light btn-lg">
              Request a Custom Trip <Icon name="arrow-right" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
