import { Logo } from '../ui/Logo'
import { OurStoryBand } from '../OurStoryBand/OurStoryBand'

export function OurStoryPage() {
  return (
    <div className="min-h-screen bg-[#f5f3ef]">
      <header className="sticky top-0 z-[100] border-b border-white/10 bg-[#0c0c0b]/95 text-white backdrop-blur-[14px]">
        <div className="mx-auto flex h-[76px] w-[min(calc(100%_-_64px),1480px)] items-center justify-between gap-8 max-[760px]:h-[68px] max-[760px]:w-[min(calc(100%_-_36px),1480px)] max-[760px]:gap-3 max-[540px]:h-auto max-[540px]:min-h-[68px] max-[540px]:flex-wrap max-[540px]:py-2">
          <Logo variant="light" href="/" />
          <nav className="flex items-center gap-[clamp(22px,4vw,62px)] max-[760px]:gap-[15px] max-[540px]:order-3 max-[540px]:w-full max-[540px]:justify-between max-[540px]:py-1" aria-label="Main navigation">
            <a className="font-body text-xs uppercase tracking-[0.1em] text-[#b8b0a4] transition-colors hover:text-[#deab86] max-[760px]:text-[9px] max-[760px]:tracking-[0.07em]" href="/">Home</a>
            <a className="font-body text-xs uppercase tracking-[0.1em] text-[#deab86] transition-colors max-[760px]:text-[9px] max-[760px]:tracking-[0.07em]" href="/about-us" aria-current="page">Our Story</a>
            <a className="font-body text-xs uppercase tracking-[0.1em] text-[#b8b0a4] transition-colors hover:text-[#deab86] max-[760px]:text-[9px] max-[760px]:tracking-[0.07em]" href="/full-menu">Menu</a>
            <a className="font-body text-xs uppercase tracking-[0.1em] text-[#b8b0a4] transition-colors hover:text-[#deab86] max-[760px]:text-[9px] max-[760px]:tracking-[0.07em]" href="/#contacts">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <h1 className="sr-only">Our Story at Golden Spoon</h1>
        <OurStoryBand />
      </main>

      <footer className="flex items-center justify-between gap-5 border-t border-[#ca9770]/20 bg-[#100f0d] px-[max(32px,calc((100%_-_1360px)_/_2))] py-6 font-body text-[11px] tracking-[0.06em] text-[#b8b0a4] max-[540px]:px-[18px]">
        <p className="m-0">Prepared with care at Golden Spoon.</p>
        <a className="text-[#deab86] transition-colors hover:text-[#f1e8da]" href="/">Return home <span aria-hidden="true">→</span></a>
      </footer>
    </div>
  )
}
