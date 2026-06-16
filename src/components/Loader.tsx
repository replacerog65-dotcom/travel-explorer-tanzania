import { useEffect, useState } from 'react'
import Icon from './Icons'

// Brief branded loading animation shown on first paint.
export default function Loader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), 1400)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className={`loader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="loader-inner">
        <span className="loader-mark">
          <Icon name="compass" size={40} />
        </span>
        <span className="loader-title">Travel Explorer Tanzania</span>
        <span className="loader-bar">
          <span className="loader-bar-fill" />
        </span>
      </div>
    </div>
  )
}
