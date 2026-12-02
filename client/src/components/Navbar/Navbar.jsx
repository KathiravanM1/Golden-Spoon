import { useEffect, useRef, useState } from 'react'
import { Logo } from '../ui/Logo'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import { siteConfig } from '../../data/siteConfig'

export function Navbar() {
  const scrollY = useScrollPosition()
  const [heroHeight, setHeroHeight] = useState(window.innerHeight)
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)
  const hamburgerRef = useRef(null)
  const firstLinkRef = useRef(null)

  useLockBodyScroll(menuOpen)

  // Measure hero height
  useEffect(() => {
    const hero = document.getElementById('main')
    if (!hero) return
    const ro = new ResizeObserver(() => setHeroHeight(hero.offsetHeight))
    ro.observe(hero)
    return () => ro.disconnect()
  }, [])

  const isLight = scrollY > heroHeight - 75

  // Close on Esc, trap focus
  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') closeMenu()
      if (e.key === 'Tab') {
        const focusable = navRef.current?.querySelectorAll('a, button')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
          e.preventDefault()
          ;(e.shiftKey ? last : first).focus()
        }
      }
    }
    document.addEventListener('keydown', handleKey)
    setTimeout(() => firstLinkRef.current?.focus(), 50)
    return () => document.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
    hamburgerRef.current?.focus()
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] h-[75px] animate-nav-slide-down transition-[background,color,box-shadow] duration-300 ${isLight ? 'bg-white text-black shadow-[0_1px_0_rgba(0,0,0,0.08)]' : 'bg-black/50 text-white'}`}
      role="banner"
    >
      <div className="mx-auto flex h-full max-w-[1480px] items-center justify-between px-10">
        <Logo variant={isLight ? 'dark' : 'light'} />

        <nav
          ref={navRef}
          className={`flex items-center gap-[clamp(28px,4vw,75px)] transition-[translate] duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] max-[767px]:fixed max-[767px]:inset-0 max-[767px]:z-10 max-[767px]:flex-col max-[767px]:justify-center max-[767px]:gap-10 max-[767px]:bg-[#0c0c0c]/[0.97] ${menuOpen ? 'max-[767px]:translate-x-0' : 'max-[767px]:translate-x-full'}`}
          aria-label="Main navigation"
        >
          {siteConfig.navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              ref={i === 0 ? firstLinkRef : null}
              className="inline-flex min-h-11 items-center whitespace-nowrap font-body text-[clamp(11px,0.9vw,14px)] font-medium uppercase tracking-[0.12em] text-inherit transition-colors duration-200 hover:text-tan max-[767px]:text-[1.4rem] max-[767px]:tracking-[0.18em] max-[767px]:text-white"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          ref={hamburgerRef}
          className="relative z-20 hidden min-h-11 min-w-11 flex-col items-center justify-center gap-[5px] p-2 max-[767px]:flex"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {[0, 1, 2].map((index) => (
            <span key={index} className={`block h-0.5 w-6 origin-center bg-current transition-[transform,translate,rotate,scale,opacity] duration-300 ${menuOpen && index === 0 ? 'translate-y-[7px] rotate-45' : ''} ${menuOpen && index === 1 ? 'scale-x-0 opacity-0' : ''} ${menuOpen && index === 2 ? '-translate-y-[7px] -rotate-45' : ''}`} />
          ))}
        </button>
      </div>
    </header>
  )
}
