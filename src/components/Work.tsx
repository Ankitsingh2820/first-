import type { MouseEvent } from 'react'
import { PlayIcon } from './Icons'

const TILT_MAX_DEG = 6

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

const formats = [
  {
    title: 'Beauty\nRoutines',
    className: 'work__card--side',
  },
  {
    title: 'Product\nStories',
    description: 'Unboxings with a human point of view.',
    className: 'work__card--feature',
  },
  {
    title: 'Social\nAds',
    className: 'work__card--side',
  },
]

const RHYTHM_WORDS = ['Hook', 'Hold', 'Convert', 'Repeat']
const RHYTHM_REPEATS = 8

export function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work__stage">
        <div className="work__heading">
          <h2 id="work-title">
            Made to be <span className="work__heading-mark" aria-hidden="true" /> watched.
          </h2>
          <p>Three formats. One unmistakable voice.</p>
        </div>

        <div className="work__templates">
          {formats.map((format) => (
            <article
              className={`work__card ${format.className}`}
              key={format.title}
              onMouseMove={handleCardTilt}
              onMouseLeave={resetCardTilt}
            >
              <h3>{format.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h3>
              {format.description && (
                <div className="work__card-reveal">
                  <p>{format.description}</p>
                  <button className="work__play" type="button">
                    <span className="work__play-icon">
                      <PlayIcon />
                    </span>
                    <span>Play story</span>
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="work__rhythm" aria-label="Hook, hold, convert, repeat">
          <p className="work__rhythm-track">
            {Array.from({ length: RHYTHM_REPEATS * 2 }, (_, copy) => (
              <span className="work__rhythm-unit" key={copy}>
                {RHYTHM_WORDS.map((word) => (
                  <span key={word}>
                    <span>{word}</span>
                    <i>•</i>
                  </span>
                ))}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
