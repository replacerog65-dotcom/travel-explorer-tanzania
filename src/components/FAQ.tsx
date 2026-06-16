import { useState } from 'react'
import { faqs } from '../data'
import Icon from './Icons'

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null)

  return (
    <div className="faq">
      {faqs.map((item) => {
        const isOpen = open === item.id
        return (
          <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.id}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
              <span className="faq-icon" aria-hidden="true">
                <Icon name="chevron-down" size={20} />
              </span>
            </button>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
