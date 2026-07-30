import { Header } from './Header'
import { ArrowIcon } from './Icons'

export function Hero() {
  return (
    <section className="hero" id="top">
      <Header />

      <div className="hero__stage">
        <h1 className="sr-only">Maya Rue</h1>

        <div
          className="hero__photo"
          role="img"
          aria-label="Maya Rue, a beauty and lifestyle UGC creator, walking through a sunlit studio in a linen suit"
        />

        <h2 className="hero__wordmark" aria-label="Maya Rue">
          <span>MAY</span>
          <span>RUE</span>
        </h2>

        <p className="hero__eyebrow">
          Beauty
          <br />
          Made
          <br />
          Believable
        </p>

        <div className="hero__bottom">
          <a className="btn hero__cta" href="#work">
            <span>View Work</span>
            <ArrowIcon />
          </a>

          <p className="hero__meta">
            Beauty + Lifestyle
            <br />
            UGC Creator
          </p>
        </div>
      </div>
    </section>
  )
}
