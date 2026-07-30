export function ArrowIcon() {
  return (
    <svg className="arrow" viewBox="0 0 30 10" aria-hidden="true" focusable="false">
      <path d="M0 5h26.5M22.3 1 27 5l-4.7 4" />
    </svg>
  )
}

export function PlayIcon() {
  return (
    <svg className="play-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  )
}

/* Thin carousel chevron. The viewBox is the reference ink box (15 x 27 of the
   1672 x 941 canvas) so the stroke scales with the stage. */
export function ChevronIcon() {
  return (
    <svg className="chev" viewBox="0 0 15 27" aria-hidden="true" focusable="false">
      <path d="M13.2 1.4 2 13.5l11.2 12.1" />
    </svg>
  )
}

/* ---- contact-section icons; viewBoxes are the reference ink boxes ---- */

export function EnvelopeIcon() {
  return (
    <svg className="ico" viewBox="0 0 36 27" aria-hidden="true" focusable="false">
      <rect x="1.1" y="1.1" width="33.8" height="24.8" rx="2.4" />
      <path d="M1.8 2.4 18 15.1 34.2 2.4" />
    </svg>
  )
}

export function ChevronDownIcon() {
  return (
    <svg className="ico" viewBox="0 0 20 11" aria-hidden="true" focusable="false">
      <path d="M1.2 1.3 10 9.6l8.8-8.3" />
    </svg>
  )
}

export function PlaneIcon() {
  return (
    <svg className="ico" viewBox="0 0 29 28" aria-hidden="true" focusable="false">
      <path d="M27.6 1.4 1.6 11.6l10.2 4.3 4.1 10.4L27.6 1.4Z" />
      <path d="m11.8 15.9 7.8-7.8" />
    </svg>
  )
}

/* ---- outlined process-stage icons ---- */

export function SpeechIcon() {
  return (
    <svg className="ico" viewBox="0 0 24 22" aria-hidden="true" focusable="false">
      <path d="M2.6 1h18.8a1.6 1.6 0 0 1 1.6 1.6v11.3a1.6 1.6 0 0 1-1.6 1.6H9.4L4.2 20.4v-4.9H2.6A1.6 1.6 0 0 1 1 13.9V2.6A1.6 1.6 0 0 1 2.6 1Z" />
    </svg>
  )
}

export function BulbIcon() {
  return (
    <svg className="ico" viewBox="0 0 22 26" aria-hidden="true" focusable="false">
      <path d="M11 1.2a7.4 7.4 0 0 0-4.3 13.4c.8.6 1.3 1.5 1.3 2.5v.7h6v-.7c0-1 .5-1.9 1.3-2.5A7.4 7.4 0 0 0 11 1.2Z" />
      <path d="M8 21h6M9 24.4h4" />
    </svg>
  )
}

export function CameraIcon() {
  return (
    <svg className="ico" viewBox="0 0 30 18" aria-hidden="true" focusable="false">
      <rect x="1" y="2.6" width="18.6" height="12.8" rx="2.6" />
      <path d="m21.4 9 7.2-4.4v8.8L21.4 9Z" />
    </svg>
  )
}

export function SendIcon() {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M22.6 1.4 1.6 9.9l7.9 3.3 3.2 8 9.9-19.8Z" />
      <path d="m9.5 13.2 6.2-6.2" />
    </svg>
  )
}

export function PlayCircleIcon() {
  return (
    <svg className="ico ico--play" viewBox="0 0 60 60" aria-hidden="true" focusable="false">
      <circle cx="30" cy="30" r="28.5" />
      <path d="M24 18.5v23l18-11.5-18-11.5Z" />
    </svg>
  )
}
