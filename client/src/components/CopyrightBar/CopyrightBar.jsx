import { siteConfig } from '../../data/siteConfig'

export function CopyrightBar() {
  return (
    <footer className="flex h-[90px] items-center justify-center border-t border-white/5 bg-[#0c0c0c]" role="contentinfo">
      <p className="text-center font-body text-[clamp(12px,1vw,15px)] font-light uppercase tracking-[0.12em] text-tan">{siteConfig.copyright}</p>
    </footer>
  )
}
