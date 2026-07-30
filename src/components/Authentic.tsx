import { Fragment } from 'react'
import { ArrowIcon, PlayIcon } from './Icons'

const RHYTHM_ITEMS: { text: string; accent?: boolean }[] = [
  { text: 'Real Stories' },
  { text: 'Human Hooks', accent: true },
  { text: 'Beautiful Results' },
]
const RHYTHM_CYCLES = 2

export function Authentic() {
  return (
    <section className="authentic" id="about" aria-labelledby="authentic-title">
      <div className="authentic__stage">
        <div className="authentic__light" aria-hidden="true" />

        <div className="authentic__content">
          <h2 id="authentic-title" className="authentic__heading">
            <span className="authentic__heading-line">Less like an ad.</span>
            <span className="authentic__heading-line">
              More like <span className="authentic__heading-chip" aria-hidden="true" /> real life.
            </span>
          </h2>
          <p className="authentic__subtext">I turn beauty rituals into stories people trust.</p>
          <a className="authentic__cta" href="#">
            <span>Meet Maya</span>
            <ArrowIcon />
          </a>
        </div>

        <div className="authentic__stack">
          <div className="authentic__photo authentic__photo--back" />
          <div className="authentic__photo authentic__photo--mid" />
          <div className="authentic__photo authentic__photo--front">
            <button className="authentic__play" type="button" aria-label="Play story">
              <PlayIcon />
            </button>
          </div>
        </div>

        <div className="authentic__rhythm" aria-label="Real stories, human hooks, beautiful results">
          <p className="authentic__rhythm-track">
            {Array.from({ length: RHYTHM_CYCLES }, (_, cycle) =>
              RHYTHM_ITEMS.map((item, index) => {
                const isLast = cycle === RHYTHM_CYCLES - 1 && index === RHYTHM_ITEMS.length - 1
                return (
                  <Fragment key={`${cycle}-${item.text}`}>
                    <span className={item.accent ? 'authentic__rhythm-accent' : undefined}>{item.text}</span>
                    {!isLast && <i aria-hidden="true">•</i>}
                  </Fragment>
                )
              }),
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
