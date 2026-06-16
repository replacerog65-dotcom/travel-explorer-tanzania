import { useMemo, useState } from 'react'
import { destinations } from '../data'
import type { Category } from '../data'
import Icon from '../components/Icons'
import Reveal from '../components/Reveal'
import DestinationCard from '../components/DestinationCard'

const categories: (Category | 'All')[] = [
  'All',
  'Wildlife',
  'Beaches',
  'Mountains',
  'Cultural Sites',
]

export default function Destinations() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<Category | 'All'>('All')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return destinations.filter((d) => {
      const matchesCat = active === 'All' || d.category === active
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
      return matchesCat && matchesQuery
    })
  }, [query, active])

  return (
    <>
      <section className="page-hero page-hero--dest">
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Reveal>
            <span className="eyebrow eyebrow--light">Explore Tanzania</span>
            <h1>Unforgettable Destinations</h1>
            <p>
              From the thundering hooves of the Great Migration to the silent peak of
              Kilimanjaro — find the place that calls to you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <div className="search-field" data-cursor="hover">
              <Icon name="search" size={20} />
              <input
                type="text"
                placeholder="Search destinations, locations…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search destinations"
              />
              {query && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  <Icon name="close" size={16} />
                </button>
              )}
            </div>

            <div className="filter-chips">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${active === c ? 'is-active' : ''}`}
                  onClick={() => setActive(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <p className="results-count">
            Showing <strong>{results.length}</strong>{' '}
            {results.length === 1 ? 'destination' : 'destinations'}
          </p>

          {results.length > 0 ? (
            <div className="grid grid-3">
              {results.map((d, i) => (
                <Reveal key={d.id} animation="up" delay={(i % 3) * 90}>
                  <DestinationCard destination={d} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Icon name="search" size={40} />
              <h3>No destinations found</h3>
              <p>Try a different search term or category filter.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setQuery('')
                  setActive('All')
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
