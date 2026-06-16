import { Link } from 'react-router-dom'
import type { Destination } from '../data'
import Icon from './Icons'

export default function DestinationCard({ destination }: { destination: Destination }) {
  const { name, location, category, rating, description, image } = destination
  return (
    <article className="dest-card" data-cursor="hover">
      <div className="dest-card-media">
        <img src={image} alt={name} loading="lazy" />
        <span className="dest-badge">{category}</span>
        <span className="dest-rating">
          <Icon name="star" size={14} /> {rating.toFixed(1)}
        </span>
      </div>
      <div className="dest-card-body">
        <h3>{name}</h3>
        <p className="dest-location">
          <Icon name="pin" size={15} /> {location}
        </p>
        <p className="dest-desc">{description}</p>
        <Link to="/packages" className="link-arrow">
          Learn More <Icon name="arrow-right" size={16} />
        </Link>
      </div>
    </article>
  )
}
