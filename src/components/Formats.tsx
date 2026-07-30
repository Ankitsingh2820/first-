import { Fragment, type MouseEvent } from 'react'
import { ArrowIcon, PlayIcon } from './Icons'

const CATEGORIES = ['Strategy', 'Scripting', 'Shooting', 'Editing']

const TILT_MAX_DEG = 5

function handleCardTilt(event: MouseEvent<HTMLElement>) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5
  card.style.transform = `perspective(900px) rotateX(${(-y * TILT_MAX_DEG).toFixed(2)}deg) rotateY(${(x * TILT_MAX_DEG).toFixed(2)}deg)`
}

function resetCardTilt(event: MouseEvent<HTMLElement>) {
  event.currentTarget.style.transform = ''
}

export function Formats() {
  return (
    <section className="formats" id="formats" aria-labelledby="formats-title">
      <div className="formats__stage">
        <p className="formats__cats">
          {CATEGORIES.map((label, index) => (
            <Fragment key={label}>
              <span>{label}</span>
              {index < CATEGORIES.length - 1 && <i aria-hidden="true">&bull;</i>}
            </Fragment>
          ))}
        </p>

        <h2 id="formats-title" className="formats__heading">
          Content for every moment.
        </h2>
        <p className="formats__sub">From first hook to final cut.</p>

        <div className="formats__grid">
          <article
            className="formats__card formats__card--paid"
            onMouseMove={handleCardTilt}
            onMouseLeave={resetCardTilt}
          >
            <div className="formats__photo formats__photo--paid" />
            <h3 className="formats__paid-title">
              <span>Paid</span>
              <span>Social Ads</span>
            </h3>
            <span className="formats__rule" aria-hidden="true" />
            <p className="formats__paid-copy">Hook-led videos built to convert.</p>
            <span className="formats__paid-arrow" aria-hidden="true">
              <ArrowIcon />
            </span>
          </article>

          <article className="formats__card formats__card--organic">
            <div className="formats__photo formats__photo--organic" />
            <div className="formats__strip formats__strip--dark">
              <div>
                <h3>Organic UGC</h3>
                <p>Natural content made to belong in-feed.</p>
              </div>
              <span className="formats__strip-arrow" aria-hidden="true">
                <ArrowIcon />
              </span>
            </div>
          </article>

          <article className="formats__card formats__card--product">
            <div className="formats__photo formats__photo--product" />
            <div className="formats__strip formats__strip--peach">
              <div>
                <h3>Product Demos</h3>
                <p>Clear stories that make products easy to want.</p>
              </div>
              <span className="formats__strip-arrow" aria-hidden="true">
                <ArrowIcon />
              </span>
            </div>
          </article>

          <article className="formats__card formats__card--testimonial">
            <div className="formats__photo formats__photo--portrait" />
            <div className="formats__testi">
              <h3>Testimonial Stories</h3>
              <p>Trust-first scripts with a human point of view.</p>
              <button className="formats__play" type="button" aria-label="Play testimonial reel">
                <PlayIcon />
              </button>
              <span className="formats__testi-arrow" aria-hidden="true">
                <ArrowIcon />
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
