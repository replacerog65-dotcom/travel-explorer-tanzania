import { useState } from 'react'
import type { FormEvent } from 'react'
import { destinations } from '../data'
import Icon from '../components/Icons'
import Reveal from '../components/Reveal'
import FAQ from '../components/FAQ'

interface FormState {
  name: string
  email: string
  phone: string
  destination: string
  message: string
}

const empty: FormState = {
  name: '',
  email: '',
  phone: '',
  destination: '',
  message: '',
}

const info = [
  { icon: 'pin', label: 'Address', value: 'Dodoma, Tanzania' },
  { icon: 'phone', label: 'Phone', value: '+255 712 345 678' },
  { icon: 'mail', label: 'Email', value: 'info@travelexplorer.co.tz' },
  { icon: 'clock', label: 'Hours', value: 'Mon – Sun · 24/7 Support' },
] as const

export default function Contact() {
  const [form, setForm] = useState<FormState>(empty)
  const [sent, setSent] = useState(false)

  const update = (key: keyof FormState, value: string) =>
    setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // Frontend only — no backend. Simply acknowledge the submission.
    setSent(true)
    setForm(empty)
    window.setTimeout(() => setSent(false), 6000)
  }

  return (
    <>
      <section className="page-hero page-hero--contact">
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Reveal>
            <span className="eyebrow eyebrow--light">Let’s Talk</span>
            <h1>Get in Touch</h1>
            <p>
              Questions, custom trips or last-minute bookings — our team replies within 24
              hours. Reach out and start your adventure today.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          {/* Info column */}
          <Reveal animation="left" className="contact-info">
            <span className="eyebrow">Travel Explorer Tanzania</span>
            <h2>Contact Information</h2>
            <p className="section-sub">
              We’d love to hear from you. Here’s how to reach us.
            </p>
            <ul className="info-list">
              {info.map((item) => (
                <li key={item.label} data-cursor="hover">
                  <span className="info-icon">
                    <Icon name={item.icon} size={22} />
                  </span>
                  <span>
                    <small>{item.label}</small>
                    <strong>{item.value}</strong>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Form column */}
          <Reveal animation="right" className="contact-form-wrap">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send us a message</h3>

              <div className="field-row">
                <label className="field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="John Doe"
                  />
                </label>
                <label className="field">
                  <span>Email</span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <div className="field-row">
                <label className="field">
                  <span>Phone Number</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="+255 712 345 678"
                  />
                </label>
                <label className="field">
                  <span>Destination Interested In</span>
                  <select
                    value={form.destination}
                    onChange={(e) => update('destination', e.target.value)}
                  >
                    <option value="">Select a destination</option>
                    {destinations.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="field">
                <span>Message</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Tell us about your dream trip…"
                />
              </label>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                Send Message <Icon name="arrow-right" size={18} />
              </button>

              {sent && (
                <p className="form-success" role="status">
                  <Icon name="check" size={18} /> Thank you! Your message has been sent — we’ll
                  be in touch within 24 hours.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-tint">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Good to Know</span>
            <h2>Frequently Asked Questions</h2>
            <p className="section-sub">
              Everything you need to know before you pack your bags.
            </p>
          </Reveal>
          <Reveal className="faq-wrap">
            <FAQ />
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="map-section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Find Us</span>
            <h2>Our Location</h2>
          </Reveal>
        </div>
        <Reveal className="map-frame">
          <iframe
            title="Travel Explorer Tanzania location — Dodoma"
            src="https://www.openstreetmap.org/export/embed.html?bbox=35.6%2C-6.25%2C35.85%2C-6.1&layer=mapnik&marker=-6.17%2C35.74"
            loading="lazy"
          />
          <div className="map-pin">
            <Icon name="pin" size={20} /> Dodoma, Tanzania
          </div>
        </Reveal>
      </section>
    </>
  )
}
