import { useCallback, useState } from 'react'
import { ChevronIcon } from './Icons'

/* Reference 7.png is a 1672x941 canvas, so every geometry value in App.css is a
   measured reference coordinate. The three headline runs are condensed by their
   own factor because the reference tracks each run differently; `sx` is the
   measured target-ink-width / natural-ink-width for that run at 4.7173vw. */
type Slide = {
  brand: string
  name: string
  role: string
  /** headline line 1 */
  l1: string
  l1sx: number
  /** headline line 2, before the inline photo */
  l2a: string
  l2asx: number
  /** headline line 2, after the inline photo */
  l2b: string
  accent: string
  l2bsx: number
}

const slides: Slide[] = [
  {
    brand: 'Aera Skin',
    name: 'Elena Park',
    role: 'Brand director — Aera Skin',
    l1: 'Maya found the human moment',
    l1sx: 0.952,
    l2a: 'That made',
    l2asx: 0.8933,
    l2b: 'the product feel ',
    accent: 'personal.',
    l2bsx: 0.8184,
  },
  {
    brand: 'Softform',
    name: 'Devon Hale',
    role: 'Head of brand — Softform',
    l1: 'She made our quiet launch feel',
    l1sx: 0.9445,
    l2a: 'loud in the',
    l2asx: 0.8438,
    l2b: 'room that ',
    accent: 'mattered most.',
    l2bsx: 0.8542,
  },
  {
    brand: 'Ritual Noon',
    name: 'Priya Raman',
    role: 'Founder — Ritual Noon',
    l1: 'One film said more than a year',
    l1sx: 0.9646,
    l2a: 'of polished',
    l2asx: 0.8053,
    l2b: 'slides ever ',
    accent: 'managed to say.',
    l2bsx: 0.8151,
  },
]

export function Voices() {
  const [index, setIndex] = useState(0)

  const step = useCallback((delta: number) => {
    setIndex((current) => (current + delta + slides.length) % slides.length)
  }, [])

  const current = slides[index]
  const previous = slides[(index - 1 + slides.length) % slides.length]
  const next = slides[(index + 1) % slides.length]

  return (
    <section className="voices" id="voices" aria-labelledby="voices-title">
      <div className="voices__stage">
        <p className="voices__eyebrow">What brands remember.</p>

        <h2 id="voices-title" className="voices__quote">
          <span className="voices__mark" aria-hidden="true">
            &ldquo;
          </span>
          <span className="voices__line voices__line--1" style={{ '--sx': current.l1sx } as React.CSSProperties}>
            {current.l1}
          </span>
          <span className="voices__line voices__line--2a" style={{ '--sx': current.l2asx } as React.CSSProperties}>
            {current.l2a}
          </span>
          <span className="voices__inline" aria-hidden="true" />
          <span className="voices__line voices__line--2b" style={{ '--sx': current.l2bsx } as React.CSSProperties}>
            {current.l2b}
            <em>{current.accent}</em>
          </span>
        </h2>

        <figure className="voices__slide voices__slide--prev" aria-hidden="true">
          <span className="voices__frame" />
        </figure>

        <figure className="voices__slide voices__slide--next" aria-hidden="true">
          <span className="voices__frame" />
        </figure>

        <figure className="voices__slide voices__slide--current">
          <span className="voices__frame" />
        </figure>

        <button
          className="voices__arrow voices__arrow--prev"
          type="button"
          onClick={() => step(-1)}
          aria-label={`Show the ${previous.brand} testimonial`}
        >
          <ChevronIcon />
        </button>
        <button
          className="voices__arrow voices__arrow--next"
          type="button"
          onClick={() => step(1)}
          aria-label={`Show the ${next.brand} testimonial`}
        >
          <ChevronIcon />
        </button>

        {/* prev / current / next markers — the centre bar is always the live slide */}
        <div className="voices__dots">
          <button
            className="voices__dot"
            type="button"
            onClick={() => step(-1)}
            aria-label={`Show the ${previous.brand} testimonial`}
          />
          <span className="voices__dot voices__dot--active" aria-hidden="true" />
          <button
            className="voices__dot"
            type="button"
            onClick={() => step(1)}
            aria-label={`Show the ${next.brand} testimonial`}
          />
        </div>

        <p className="voices__name">{current.name}</p>
        <p className="voices__role">{current.role}</p>

        <span className="voices__rule" aria-hidden="true" />

        <nav className="voices__brands" aria-label="Testimonials by brand">
          {slides.map((slide, i) => (
            <button
              key={slide.brand}
              className={`voices__brand${i === index ? ' is-active' : ''}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-current={i === index ? 'true' : undefined}
            >
              {slide.brand}
            </button>
          ))}
        </nav>
      </div>
    </section>
  )
}
