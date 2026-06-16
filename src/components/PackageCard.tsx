import { Link } from 'react-router-dom'
import type { Package } from '../data'
import Icon from './Icons'

export default function PackageCard({ pkg }: { pkg: Package }) {
  const { name, days, tagline, price, image, features, popular } = pkg
  return (
    <article className={`pkg-card ${popular ? 'is-popular' : ''}`} data-cursor="hover">
      {popular && <span className="pkg-flag">Most Popular</span>}
      <div className="pkg-media">
        <img src={image} alt={name} loading="lazy" />
        <span className="pkg-days">
          <Icon name="clock" size={14} /> {days} Days
        </span>
      </div>
      <div className="pkg-body">
        <h3>{name}</h3>
        <p className="pkg-tagline">{tagline}</p>
        <ul className="pkg-features">
          {features.map((f) => (
            <li key={f}>
              <Icon name="check" size={16} /> {f}
            </li>
          ))}
        </ul>
        <div className="pkg-footer">
          <div className="pkg-price">
            <span className="pkg-price-label">From</span>
            <span className="pkg-price-value">${price.toLocaleString()}</span>
            <span className="pkg-price-unit">/ person</span>
          </div>
          <Link to="/contact" className="btn btn-primary">
            Book Now
          </Link>
        </div>
      </div>
    </article>
  )
}
