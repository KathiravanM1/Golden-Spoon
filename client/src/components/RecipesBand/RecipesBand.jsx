import { TwoLineHeading } from '../ui/TwoLineHeading'
import { useSiteContent } from '../../context/SiteContentContext'
import FlexCarousel from '../FlexCarousel/FlexCarousel'

export function RecipesBand() {
  const { recipes } = useSiteContent()
  const images = recipes.images || []
  const carouselItems = images.map((image, index) => ({
    ...image,
    title: image.title || image.alt || `Golden Spoon recipe ${index + 1}`,
  }))

  return (
    <section className="w-full bg-[#f5f3ef] py-[42px] pb-[34px]" aria-label={`${recipes.script} ${recipes.bold} gallery`}>
      <div className="relative mx-auto mb-[26px] flex w-[min(calc(100%_-_48px),1480px)] items-center justify-center max-[760px]:mb-[18px] max-[420px]:mb-[25px]">
        <TwoLineHeading script={recipes.script} bold={recipes.bold} tone="light" showOrnament={false} level={2} />
      </div>

      {images.length > 0 && (
        <div className="mx-auto h-[430px] w-full max-w-[1480px] px-6 py-3 sm:h-[500px] lg:h-[560px] max-[560px]:h-[360px] max-[560px]:px-3">
          <FlexCarousel
            items={carouselItems}
            preset="liquid"
            intro="rise"
            cardHeight={0.5}
            gap={12}
            squeeze={0.2}
            focusOnClick
            autoplay
            interval={4}
            captions
            className="rounded-[5px]"
          />
        </div>
      )}
    </section>
  )
}
