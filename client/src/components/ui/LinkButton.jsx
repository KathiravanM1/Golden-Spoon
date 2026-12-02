/**
 * @param {{ href?: string, onClick?: Function, children: React.ReactNode, className?: string }} props
 */
export function LinkButton({ href, onClick, children, className = '' }) {
  const buttonClass = `relative inline-block cursor-pointer border-0 bg-transparent p-0 font-body text-[clamp(14px,1.2vw,18px)] font-medium uppercase tracking-[0.12em] text-tan no-underline transition-[color,letter-spacing] duration-300 hover:tracking-[0.16em] hover:text-[#d9aa88] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-100 after:bg-tan after:content-[''] after:transition-[transform,background] after:duration-300 hover:after:scale-x-[1.06] hover:after:bg-[#d9aa88] ${className}`
  if (href) {
    return (
      <a href={href} className={buttonClass}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={buttonClass}>
      {children}
    </button>
  )
}
