export function BackToTop() {
  return (
    <a href="#main" className="inline-flex min-h-11 min-w-11 items-center justify-center opacity-80 transition-opacity hover:opacity-100" aria-label="Back to top">
      <svg width="46" height="28" viewBox="0 0 46 28" fill="none" aria-hidden="true" focusable="false">
        <polyline points="2,26 23,4 44,26" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  )
}
