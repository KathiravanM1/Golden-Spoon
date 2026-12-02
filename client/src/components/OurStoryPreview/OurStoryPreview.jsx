import { useSiteContent } from '../../context/SiteContentContext'
import { LinkButton } from '../ui/LinkButton'
import { TwoLineHeading } from '../ui/TwoLineHeading'

export function OurStoryPreview() {
  const { story = {} } = useSiteContent()
  const previewSource = story.paragraph || ''
  const preview = previewSource.match(/^[^.!?]+[.!?]/)?.[0] || previewSource
  const hasHeading = Boolean(story.script && story.bold)
  const previewImage = story.images?.[0]
  const hasImage = Boolean(previewImage?.src)

  if (!hasHeading && !preview) return null

  return (
    <section
      id="our-story-preview"
      className="scroll-mt-[96px] w-full bg-white py-[64px] max-[760px]:py-[48px]"
      aria-labelledby={hasHeading ? 'our-story-preview-heading' : undefined}
      aria-label={hasHeading ? undefined : 'About Golden Spoon'}
    >
      <div className={`mx-auto w-[min(calc(100%_-_48px),1100px)] items-center max-[760px]:w-[min(calc(100%_-_36px),1100px)] ${hasImage ? 'grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-12 max-[760px]:grid-cols-1 max-[760px]:gap-7' : 'max-w-[640px]'}`}>
        {hasImage && (
          <img
            src={previewImage.src}
            alt={previewImage.alt || ''}
            loading="lazy"
            className="block aspect-[4/3] w-full rounded-[5px] object-cover shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
          />
        )}

        <div className="text-center">
          {hasHeading && (
            <div id="our-story-preview-heading" className="mb-5">
              <TwoLineHeading
                script={story.script}
                bold={story.bold}
                tone="light"
                showOrnament={false}
                level={2}
              />
            </div>
          )}

          {preview && (
            <p className="mx-auto mb-6 mt-0 max-w-[640px] font-body text-base leading-[1.8] text-[#555]">
              {preview}
            </p>
          )}

          <LinkButton href="/about-us">{story.cta || 'ABOUT US'}</LinkButton>
        </div>
      </div>
    </section>
  )
}
