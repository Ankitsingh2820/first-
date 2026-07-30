import { useState } from 'react'
import { ArrowIcon } from './Icons'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className={`header${isOpen ? ' is-open' : ''}`}>
      <a className="header__logo" href="#top">
        Maya Rue
      </a>

      <nav className="header__nav" id="menu" aria-label="Primary">
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#process">Process</a>
        <a className="btn header__cta" href="#contact">
          <span>Start a Project</span>
          <ArrowIcon />
        </a>
      </nav>

      <button
        className="header__toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="menu"
        aria-label="Menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span></span>
        <span></span>
      </button>
    </header>
  )
}
