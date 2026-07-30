import { useCallback, useState } from 'react'
import { ArrowIcon, PlayIcon } from './Icons'

type Campaign = {
  brand: string
  title: string
  films: string
  watchTime: string
}

const campaigns: Campaign[] = [
  { brand: 'Aera Skin', title: 'The 7-Day Glow', films: '6', watchTime: '2.8×' },
  { brand: 'Softform', title: 'Second Skin', films: '4', watchTime: '3.1×' },
  { brand: 'Ritual Noon', title: 'Midday Reset', films: '5', watchTime: '2.4×' },
]

export function Campaigns() {
  const [index, setIndex] = useState(0)

  const step = useCallback((delta: number) => {
    setIndex((current) => (current + delta + campaigns.length) % campaigns.length)
  }, [])

  const active = campaigns[index]
  const previous = campaigns[(index - 1 + campaigns.length) % campaigns.length]
  const next = campaigns[(index + 1) % campaigns.length]

  return (
    <section className="campaigns" id="campaigns" aria-labelledby="campaigns-title">
      <div className="campaigns__stage">
        <div className="campaigns__intro">
          <h2 id="campaigns-title" className="campaigns__heading">
            <span className="campaigns__heading-line">
              Work that <span className="campaigns__heading-chip" aria-hidden="true" />
            </span>
            <span className="campaigns__heading-line">Moved people.</span>
          </h2>
          <p className="campaigns__subtext">
            Selected beauty campaigns built
            <br />
            to earn attention and action.
          </p>
          <a className="campaigns__scroll" href="#campaigns">
            <span className="campaigns__scroll-arrow" aria-hidden="true" />
            <span>Scroll the work</span>
          </a>
        </div>

        <div className="campaigns__deck">
          <div className="campaigns__peek campaigns__peek--top" aria-hidden="true">
            <span>{previous.brand}</span>
          </div>

          <article className="campaigns__card" aria-live="polite">
            <div className="campaigns__panel">
              <p className="campaigns__brand">{active.brand}</p>
              <h3 className="campaigns__title">{active.title}</h3>

              <div className="campaigns__nav">
                <button type="button" onClick={() => step(-1)} aria-label="Previous campaign">
                  <ArrowIcon />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next campaign">
                  <ArrowIcon />
                </button>
              </div>

              <dl className="campaigns__stats">
                <div>
                  <dt>{active.films}</dt>
                  <dd>UGC Films</dd>
                </div>
                <div>
                  <dt>{active.watchTime}</dt>
                  <dd>Watch Time</dd>
                </div>
              </dl>

              <a className="campaigns__cta" href="#campaigns">
                <span>View case study</span>
                <ArrowIcon />
              </a>
            </div>

            <div className="campaigns__media">
              <div className={`campaigns__hero campaigns__hero--${index}`} />
              <div className="campaigns__clips">
                {[0, 1].map((clip) => (
                  <div className={`campaigns__clip campaigns__clip--${clip}`} key={clip}>
                    <button type="button" aria-label={`Play ${active.brand} clip ${clip + 1}`}>
                      <PlayIcon />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <div className="campaigns__peek campaigns__peek--bottom" aria-hidden="true">
            <span>{next.brand}</span>
          </div>
        </div>

        <div className="campaigns__ticker" aria-hidden="true">
          <p className="campaigns__ticker-track">
            {Array.from({ length: 2 }, (_, cycle) =>
              campaigns.map((campaign, position) => {
                const isLast = cycle === 1 && position === campaigns.length - 1
                return (
                  <span key={`${cycle}-${campaign.brand}`}>
                    <span>{campaign.brand}</span>
                    {!isLast && <i>&bull;</i>}
                  </span>
                )
              }),
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
