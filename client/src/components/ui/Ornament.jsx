/**
 * Ornament – original inline SVG hairline with scroll caps and three dots.
 * Uses currentColor so it inherits from the parent.
 * @param {{ className?: string }} props
 */
export function Ornament({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`block max-w-full ${className}`}
      width="425"
      height="16"
      viewBox="0 0 425 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left cap scroll */}
      <path
        d="M2 8 C2 5 5 3 8 5 C10 6.5 9 9 7 9 C5.5 9 5 7.5 6.5 7 C7.5 6.5 8.5 7.5 8 8.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left taper line */}
      <line x1="10" y1="8" x2="195" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {/* Taper effect via gradient-like path */}
      <path d="M10 8 Q100 8 195 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Three dots center */}
      <circle cx="204" cy="8" r="1.8" fill="currentColor" />
      <circle cx="212.5" cy="8" r="2.8" fill="currentColor" />
      <circle cx="221" cy="8" r="1.8" fill="currentColor" />

      {/* Right taper line */}
      <path d="M230 8 Q325 8 415 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Right cap scroll */}
      <path
        d="M423 8 C423 5 420 3 417 5 C415 6.5 416 9 418 9 C419.5 9 420 7.5 418.5 7 C417.5 6.5 416.5 7.5 417 8.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
