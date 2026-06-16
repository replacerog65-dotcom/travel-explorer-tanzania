import { Link } from 'react-router-dom'
import Icon from './Icons'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand brand--light">
            <span className="brand-mark" aria-hidden="true">
              <Icon name="compass" size={22} />
            </span>
            <span className="brand-text">
              Travel Explorer<span className="brand-accent">Tanzania</span>
            </span>
          </Link>
          <p>
            Crafting unforgettable Tanzanian adventures — from the Serengeti plains to the
            spice islands of Zanzibar.
          </p>
          <div className="footer-social">
            {(['facebook', 'instagram', 'twitter', 'youtube'] as const).map((s) => (
              <a key={s} href="#" className="social-link" aria-label={s} data-cursor="hover">
                <Icon name={s} size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/packages">Tour Packages</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Top Destinations</h4>
          <Link to="/destinations">Serengeti National Park</Link>
          <Link to="/destinations">Mount Kilimanjaro</Link>
          <Link to="/destinations">Zanzibar Beach</Link>
          <Link to="/destinations">Ngorongoro Crater</Link>
        </div>

        <div className="footer-col">
          <h4>Get in Touch</h4>
          <p className="footer-contact">
            <Icon name="pin" size={18} /> Dodoma, Tanzania
          </p>
          <p className="footer-contact">
            <Icon name="phone" size={18} /> +255 712 345 678
          </p>
          <p className="footer-contact">
            <Icon name="mail" size={18} /> info@travelexplorer.co.tz
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} Travel Explorer Tanzania. All rights reserved.</p>
          <p>Crafted with passion for the wild heart of Africa.</p>
        </div>
      </div>
    </footer>
  )
}
