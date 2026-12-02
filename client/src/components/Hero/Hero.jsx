import { Ornament } from '../ui/Ornament'
import { LazyImage } from '../ui/LazyImage'
import { siteConfig } from '../../data/siteConfig'

export function Hero() {
  const { hero, images } = siteConfig

  return (
    <section
      id="main"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#211b18]"
      aria-label="Hero"
    >
      <LazyImage
        src={images.hero}
        alt=""
        width="100%"
        height="100%"
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 z-0 h-full w-full"
        imageClassName="object-center saturate-[0.88] contrast-[1.04]"
      />
      <div className="absolute inset-0 bg-[#120d0b]/20" />
      <div className="relative z-10 flex flex-col items-center px-4 text-center" id="main-content">
        <p className="animate-hero-script-in font-script text-[clamp(42px,5vw,64px)] font-semibold italic leading-[1.1] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.65)]">{hero.script}</p>
        <h1 className="relative isolate mt-0.5 animate-hero-content-up px-[0.24em] py-[0.08em] pb-[0.12em] font-script text-[clamp(44px,5.5vw,72px)] font-semibold leading-[1.1] tracking-[0.06em] text-black">
          <span aria-hidden="true" className="absolute -inset-x-[0.08em] top-[8%] bottom-[6%] -z-10 origin-left animate-brush-stroke-reveal bg-[linear-gradient(105deg,#bd845f,#dfad88_48%,#c38b67)] [clip-path:polygon(2%_18%,13%_11%,25%_15%,39%_7%,54%_13%,70%_8%,98%_15%,94%_30%,100%_43%,96%_57%,99%_75%,84%_82%,68%_77%,52%_91%,35%_81%,20%_88%,4%_78%,7%_61%,0_47%,5%_32%)] drop-shadow-[0_7px_16px_rgba(0,0,0,0.28)]" />
          <span className="relative z-10 inline-block [text-shadow:0_1px_rgba(255,255,255,0.18)]">{hero.h1}</span>
        </h1>
        <div className="mt-[14px] flex animate-[heroContentUp_900ms_ease-out_650ms_both] justify-center text-white">
          <Ornament />
        </div>
        {siteConfig.showOpeningSoonBadge && (
          <p className="mt-[22px] animate-[heroContentUp_900ms_ease-out_850ms_both] font-body text-[clamp(13px,1.4vw,20px)] font-light uppercase tracking-[0.38em] text-white">{hero.badge}</p>
        )}
      </div>

      <a href="#our-story-preview" className="absolute bottom-[70px] left-1/2 z-10 inline-flex min-h-11 min-w-11 animate-bob items-center justify-center" aria-label="Scroll to our story">
        <svg width="46" height="28" viewBox="0 0 46 28" fill="none" aria-hidden="true" focusable="false">
          <polyline points="2,2 23,24 44,2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  )
}
