import { lazy, Suspense } from 'react'
import { Logo } from '../ui/Logo'
import { useSiteContent } from '../../context/SiteContentContext'

const AccordionGallery = lazy(() => import('../AccordionGallery/AccordionGallery'))

function categorySlug(name, index) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `menu-${slug || 'category'}-${index + 1}`
}

export function FullMenuPage() {
  const { menu } = useSiteContent()

  return (
    <div className="min-h-screen bg-[#100f0d] text-[#eee8dd]">
      <header className="sticky top-0 z-[100] border-b border-white/10 bg-[#0c0c0b]/95 backdrop-blur-[14px]">
        <div className="mx-auto flex h-[76px] w-[min(calc(100%_-_64px),1480px)] items-center justify-between gap-8 max-[760px]:h-[68px] max-[760px]:w-[min(calc(100%_-_36px),1480px)] max-[760px]:gap-3 max-[540px]:h-auto max-[540px]:min-h-[68px] max-[540px]:flex-wrap max-[540px]:py-2">
          <Logo variant="light" href="/" />
          <nav className="flex items-center gap-[clamp(22px,4vw,62px)] max-[760px]:gap-[15px] max-[540px]:order-3 max-[540px]:w-full max-[540px]:justify-between max-[540px]:py-1">
            <a className="font-body text-xs uppercase tracking-[0.1em] text-[#b8b0a4] transition-colors hover:text-[#deab86] max-[760px]:text-[9px] max-[760px]:tracking-[0.07em]" href="/">Home</a>
            <a className="font-body text-xs uppercase tracking-[0.1em] text-[#b8b0a4] transition-colors hover:text-[#deab86] max-[760px]:text-[9px] max-[760px]:tracking-[0.07em]" href="/about-us">Our Story</a>
            <a className="font-body text-xs uppercase tracking-[0.1em] text-[#deab86] transition-colors max-[760px]:text-[9px] max-[760px]:tracking-[0.07em]" href="/full-menu" aria-current="page">Menu</a>
            <a className="font-body text-xs uppercase tracking-[0.1em] text-[#b8b0a4] transition-colors hover:text-[#deab86] max-[760px]:text-[9px] max-[760px]:tracking-[0.07em]" href="/#contacts">Contact</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-[min(calc(100%_-_64px),1360px)] py-16 pb-24 max-[760px]:w-[min(calc(100%_-_36px),1360px)] max-[760px]:pt-12">
        <section className="mx-auto mb-[54px] max-w-[780px] text-center max-[540px]:mb-[38px]" aria-labelledby="full-menu-title">
          <p className="m-0 font-body text-[10px] font-medium uppercase tracking-[0.28em] text-[#deab86]">Golden Spoon · Korean kitchen</p>
          <h1 id="full-menu-title" className="my-3 font-script text-[clamp(50px,7vw,82px)] font-semibold leading-[1.05] text-[#f1e8da]">{menu.bold}</h1>
          <p className="mx-auto my-0 max-w-[690px] font-body text-[15px] font-light leading-[1.9] text-[#a8a095] max-[540px]:text-[13px]">{menu.paragraph}</p>
          <span className="mx-auto mt-[27px] block h-px w-[58px] bg-tan" aria-hidden="true" />
        </section>

        <nav className="sticky top-[76px] z-20 mb-[57px] flex justify-center gap-[30px] overflow-x-auto border-y border-white/10 bg-[#100f0d]/95 px-5 py-[15px] [scrollbar-width:thin] max-[760px]:top-[68px] max-[760px]:mb-10 max-[760px]:justify-start max-[760px]:gap-[22px] max-[540px]:top-[99px]" aria-label="Menu categories">
          {menu.categories.map((category, index) => (
            <a className="whitespace-nowrap font-body text-[11px] uppercase tracking-[0.12em] text-[#a8a095] transition-colors hover:text-[#deab86]" key={`${category.name}-${index}`} href={`#${categorySlug(category.name, index)}`}>
              {category.name}
            </a>
          ))}
        </nav>

        <div className="grid gap-[67px] max-[540px]:gap-[46px]">
          {menu.categories.map((category, categoryIndex) => {
            const fallbackImages = Array.isArray(menu.images) ? menu.images : []
            const galleryItems = (Array.isArray(category.items) ? category.items : [])
              .map((item, itemIndex) => {
                const fallbackImage = fallbackImages.length
                  ? fallbackImages[(categoryIndex + itemIndex) % fallbackImages.length]?.src
                  : ''
                return {
                  image: item.image?.src || fallbackImage || '',
                  label: item.name,
                  detail: [item.price, item.description].filter(Boolean).join(' · '),
                  alt: item.image?.alt || item.name,
                }
              })
              .filter((item) => item.image)

            return (
              <section
                id={categorySlug(category.name, categoryIndex)}
                className="scroll-mt-[150px]"
                key={`${category.name}-${categoryIndex}`}
              >
                <div className="mb-[22px] flex items-center gap-[18px]">
                  <span className="font-script text-[30px] italic text-[#7e6653]">{String(categoryIndex + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="mb-[5px] font-body text-[8px] uppercase tracking-[0.22em] text-[#8d7968]">From our kitchen</p>
                    <h2 className="m-0 font-script text-[clamp(30px,3.2vw,42px)] font-semibold leading-[1.05] text-[#e8dfd2]">{category.name}</h2>
                  </div>
                  <span className="ml-2 h-px flex-1 bg-gradient-to-r from-[#ca9770]/45 to-white/5" aria-hidden="true" />
                </div>

                {galleryItems.length > 0 ? (
                  <Suspense fallback={<div className="h-[400px] w-full animate-pulse rounded-[10px] bg-white/5" role="status" aria-label={`Loading ${category.name} menu`} />}>
                    <AccordionGallery
                      items={galleryItems}
                      defaultIndex={Math.floor((galleryItems.length - 1) / 2)}
                      height={400}
                      gap={10}
                      radius={10}
                      expandRatio={0.56}
                      accentColor="#deab86"
                      overlayColor="#100f0d"
                      textColor="#f1e8da"
                      parallax={0.28}
                      tilt={5}
                      trigger="hover"
                      grayscale
                      ariaLabel={`${category.name} menu accordion`}
                    />
                  </Suspense>
                ) : (
                  <p className="m-0 font-body text-sm text-[#a8a095]">There are no dishes in this section yet.</p>
                )}
              </section>
            )
          })}
        </div>
      </main>

      <footer className="flex items-center justify-between gap-5 border-t border-white/10 px-[max(32px,calc((100%_-_1360px)_/_2))] py-6 font-body text-[11px] tracking-[0.06em] text-[#8d857a] max-[540px]:px-[18px]">
        <p className="m-0">Prepared with care at Golden Spoon.</p>
        <a className="text-[#deab86] transition-colors hover:text-[#f1e8da]" href="/#contacts">Visit us <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  )
}
