/** @param {{ variant?: 'light'|'dark', href?: string }} props */
export function Logo({ variant = 'light', href = '#main' }) {
  return (
    <a href={href} className="inline-flex shrink-0 items-center gap-[0.14em] whitespace-nowrap font-body text-[clamp(18px,1.6vw,26px)] font-light uppercase tracking-[0.18em] transition-opacity duration-200 hover:opacity-85" aria-label="Golden Spoon – go to home">
      <svg className="mr-[0.21em] h-[1.05em] w-[0.8em] shrink-0 text-tan" viewBox="0 0 24 32" aria-hidden="true" focusable="false">
        <ellipse cx="12" cy="8.5" rx="7.5" ry="8" fill="currentColor" />
        <path d="M12 16.5v13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <span className="text-tan">GOLDEN</span>
      <span className={variant === 'light' ? 'text-white' : 'text-black'}>SPOON</span>
    </a>
  )
}
