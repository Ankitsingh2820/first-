import { Fragment } from 'react'
import { ChevronDownIcon, EnvelopeIcon, PlaneIcon } from './Icons'

/* Reference 8.png is a 1672x941 canvas. Because the stage is locked to 16:9,
   one reference pixel is 0.0598vw on BOTH axes, so every offset inside the form
   card is expressed in vw and every stage-level offset as x/1672 or y/941. */

const TICKER = ['Briefs open', 'Beauty', 'Wellness', 'Lifestyle']

const CAMPAIGN_TYPES = [
  'Short-form social',
  'Product launch film',
  'Always-on retainer',
  'Founder story',
]

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      {/* Measured: the reference sits at ~0.5x the luminance of the supplied
          asset, so a flat tint (not a gradient) brings it to the same level. */}
      <div className="contact__tint" aria-hidden="true" />

      <div className="contact__stage">
        <h2 id="contact-title" className="contact__heading">
          <span className="contact__line contact__line--1">Let&rsquo;s make something</span>
          <span className="contact__line contact__line--2a">Worth</span>
          <span className="contact__inline" aria-hidden="true" />
          <span className="contact__line contact__line--2b">Watching.</span>
        </h2>

        <p className="contact__sub">Share the idea. I&rsquo;ll shape the story.</p>

        {/* Cut-out creator asset slot. No transparent PNG exists in the project
            yet; drop one in as a background-image here and it lands on the
            reference geometry without touching anything else. */}
        <div className="contact__model" aria-hidden="true" />

        <p className="contact__mail">
          <span className="contact__mail-icon">
            <EnvelopeIcon />
          </span>
          <a href="mailto:hello@mayarue.studio">hello@mayarue.studio</a>
        </p>

        <form className="contact__card" onSubmit={(event) => event.preventDefault()}>
          <p className="contact__card-title">Start a campaign</p>
          <p className="contact__card-intro">
            Tell me what you&rsquo;re making and where you want it to go.
          </p>

          <label className="contact__f contact__f--name">
            <span className="contact__label">Your name + brand</span>
            <input type="text" name="name" placeholder="Name, brand or agency" autoComplete="name" />
          </label>

          <label className="contact__f contact__f--email">
            <span className="contact__label">Work email</span>
            <input type="email" name="email" autoComplete="email" />
          </label>

          <label className="contact__f contact__f--type">
            <span className="contact__label">Campaign type</span>
            <select name="campaign" defaultValue="">
              <option value="" disabled />
              {CAMPAIGN_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <span className="contact__chevron" aria-hidden="true">
              <ChevronDownIcon />
            </span>
          </label>

          <label className="contact__f contact__f--budget">
            <span className="contact__label">Budget + timeline</span>
            <input type="text" name="budget" />
          </label>

          <label className="contact__f contact__f--idea">
            <span className="contact__label">Tell me about the idea</span>
            <textarea name="idea" rows={1} />
          </label>

          <button className="contact__submit" type="submit">
            <span>Send the brief</span>
            <span className="contact__plane" aria-hidden="true">
              <PlaneIcon />
            </span>
          </button>

          <p className="contact__note">You&rsquo;ll hear back within 2 business days.</p>
        </form>

        <span className="contact__rule" aria-hidden="true" />

        {/* two cycles, flat children, so space-between reproduces the
            reference's continuous editorial rhythm rather than four columns */}
        <div className="contact__ticker" aria-hidden="true">
          {Array.from({ length: 2 }, (_, cycle) =>
            TICKER.map((label) => (
              <Fragment key={`${cycle}-${label}`}>
                <span className={label === 'Briefs open' ? 'is-accent' : undefined}>{label}</span>
                <i>&bull;</i>
              </Fragment>
            )),
          )}
        </div>
      </div>
    </section>
  )
}
