import { TwoLineHeading } from '../ui/TwoLineHeading'
import { LinkButton } from '../ui/LinkButton'
import { Reveal } from '../ui/Reveal'
import { useSiteContent } from '../../context/SiteContentContext'
import Masonry from '../Masonry/Masonry'

// top-left(0ms) → bottom-left(150ms) → bottom-right(300ms) → top-right(450ms)
export function MenuSection() {
  const { menu } = useSiteContent()
  const masonryItems = (menu.images || []).map((image, index) => ({
    id: `menu-image-${index}-${image.src}`,
    img: image.src,
    alt: image.alt || 'Golden Spoon menu dish',
    title: image.alt || undefined,
  }))

  function openFullMenu(_item, _index, event) {
    event.preventDefault()
    window.location.assign('/full-menu')
  }

  return (
    <section id="menu" className="scroll-mt-[75px] bg-white py-[75px]" aria-labelledby="menu-heading">
      <div className="mx-auto flex max-w-[1480px] items-center gap-12 px-8 max-[1024px]:flex-col">

        <div className="flex-[0_0_48%] max-[1024px]:mx-auto max-[1024px]:flex-none max-[1024px]:w-full max-[1024px]:max-w-[690px]">
          <Masonry
            items={masonryItems}
            columnWidth={200}
            gap={16}
            radius={5}
            animateFrom="bottom"
            hoverEffect="zoom"
            captions="hover"
            lightbox={false}
            draggable={false}
            onItemClick={openFullMenu}
            className="menu-masonry"
          />
        </div>

        <div className="flex flex-[0_0_48%] flex-col items-center text-center max-[1024px]:mx-auto max-[1024px]:flex-none max-[1024px]:w-full max-[1024px]:max-w-[690px]">
          <Reveal variant="up">
            <TwoLineHeading script={menu.script} bold={menu.bold} level={2} />
          </Reveal>
          <Reveal variant="up" delay={200}>
            <p className="my-6 mb-7 max-w-[690px] font-body text-lg font-light leading-[35px] tracking-[0.01em] text-black max-[480px]:text-base max-[480px]:leading-[1.9]">{menu.paragraph}</p>
          </Reveal>
          <Reveal variant="up" delay={350}>
            <LinkButton href="/full-menu">{menu.cta}</LinkButton>
          </Reveal>
        </div>

      </div>
    </section>
  )
}
