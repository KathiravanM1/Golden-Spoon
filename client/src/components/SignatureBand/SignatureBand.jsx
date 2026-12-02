import { TwoLineHeading } from '../ui/TwoLineHeading'
import { useSiteContent } from '../../context/SiteContentContext'
import CircularGallery from '../CircularGallery/CircularGallery'

export function SignatureBand() {
  const { signature = {} } = useSiteContent()
  const dishes = Array.isArray(signature.dishes)
    ? signature.dishes.filter((dish) => dish && (
      dish.name || dish.description || dish.price || dish.tag || dish.image?.src
    ))
    : []
  const galleryItems = dishes
    .filter((dish) => dish.image?.src)
    .map((dish) => ({
      image: dish.image.src,
      text: dish.name || dish.tag || 'Signature dish',
      description: [dish.tag, dish.price, dish.description].filter(Boolean).join(' · '),
      alt: dish.image.alt || dish.name || 'Golden Spoon signature dish',
    }))
  const hasHeading = Boolean(signature.script && signature.bold)

  return (
    <section
      className="w-full border-t border-[#ca9770]/20 bg-[#f5f3ef] py-[42px] md:py-[72px]"
      aria-labelledby={hasHeading ? 'signature-heading' : undefined}
      aria-label={hasHeading ? undefined : 'Signature dishes'}
    >
      <div className="mx-auto mb-[26px] w-[min(calc(100%_-_48px),1480px)] text-center max-[760px]:mb-[18px] max-[760px]:w-[min(calc(100%_-_36px),1480px)]">
        {hasHeading && (
          <div id="signature-heading">
            <TwoLineHeading
              script={signature.script}
              bold={signature.bold}
              tone="light"
              showOrnament={false}
              level={2}
            />
          </div>
        )}
        {signature.subtitle && (
          <p className="mb-0 mt-3 font-body text-base leading-[1.7] text-[#555]">
            {signature.subtitle}
          </p>
        )}
      </div>

      {galleryItems.length > 0 && (
        <div className="relative mx-auto h-[600px] w-[min(calc(100%_-_48px),1480px)] max-[760px]:h-[480px] max-[760px]:w-[min(calc(100%_-_36px),1480px)] max-[560px]:h-[390px]">
          <CircularGallery
            items={galleryItems}
            bend={3}
            textColor="#3b2c22"
            borderRadius={0.05}
            scrollEase={0.05}
            autoScroll={0.16}
            className="rounded-[5px]"
            aria-label="Golden Spoon signature dishes"
          />
        </div>
      )}
    </section>
  )
}
