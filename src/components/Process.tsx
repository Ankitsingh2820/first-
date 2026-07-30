import { Fragment } from 'react'
import { BulbIcon, CameraIcon, PlayCircleIcon, SendIcon, SpeechIcon } from './Icons'

const TICKER = ['Brief', 'Concept', 'Create', 'Deliver']

export function Process() {
  return (
    <section className="process" id="process" aria-labelledby="process-title">
      <div className="process__stage">
        <div className="process__divider" aria-hidden="true" />

        {/* Curved connector, drawn in reference coordinates and sitting behind the cards. */}
        <svg
          className="process__path"
          viewBox="0 0 1672 941"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M418 528 C 520 520, 560 470, 665 458 C 790 444, 860 452, 960 436 C 1090 415, 1180 420, 1300 438 C 1420 456, 1500 486, 1640 497" />
          <path className="process__path-head" d="M638 444 l26 14 -26 14" />
          <path className="process__path-head" d="M1616 483 l26 14 -26 14" />
        </svg>

        <div className="process__panel">
          <h2 id="process-title" className="process__heading">
            <span>From brief</span>
            <span>To in-</span>
            <span>Feed.</span>
          </h2>
          <div className="process__inline-photo" aria-hidden="true" />
          <p className="process__lede">Clear, collaborative, and built to move.</p>
          <span className="process__tick" aria-hidden="true" />
          <p className="process__follow">Follow the process</p>
        </div>

        <article className="process__step process__step--brief">
          <span className="process__ico process__ico--brief">
            <SpeechIcon />
          </span>
          <div className="process__shot" />
          <h3>Brief</h3>
          <p>
            Goals, audience,
            <br />
            deliverables.
          </p>
        </article>

        <article className="process__step process__step--concept">
          <span className="process__ico process__ico--concept">
            <BulbIcon />
          </span>
          <div className="process__shot" />
          <h3>Concept</h3>
          <p>
            Hooks, scripts, shot
            <br />
            list.
          </p>
        </article>

        <article className="process__step process__step--create">
          <div className="process__shot" />
          <div className="process__create-row">
            <span className="process__ico process__ico--camera">
              <CameraIcon />
            </span>
            <h3>Create</h3>
            <button className="process__play" type="button" aria-label="Play the process reel">
              <PlayCircleIcon />
            </button>
          </div>
          <p>Film, edit, refine.</p>
        </article>

        <article className="process__step process__step--deliver">
          <span className="process__ico process__ico--deliver">
            <SendIcon />
          </span>
          <div className="process__shot" />
          <h3>Deliver</h3>
          <p>Platform-ready files.</p>
        </article>

        <div className="process__ticker" aria-hidden="true">
          <p>
            {Array.from({ length: 2 }, (_, cycle) =>
              TICKER.map((label, index) => {
                const isLast = cycle === 1 && index === TICKER.length - 1
                return (
                  <Fragment key={`${cycle}-${label}`}>
                    <span>{label}</span>
                    {!isLast && <i>&bull;</i>}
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
