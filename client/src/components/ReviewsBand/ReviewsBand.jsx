import { useMemo } from 'react'
import { TwoLineHeading } from '../ui/TwoLineHeading'
import { useSiteContent } from '../../context/SiteContentContext'
import DomeGallery from '../DomeGallery/DomeGallery'

const escapeXml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;')

function wrapReview(text, maxCharacters = 34, maxLines = 6) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean)
  const lines = []
  let line = ''
  let index = 0

  for (; index < words.length; index += 1) {
    const next = line ? `${line} ${words[index]}` : words[index]
    if (next.length > maxCharacters && line) {
      lines.push(line)
      line = words[index]
      if (lines.length === maxLines) break
    } else {
      line = next
    }
  }

  if (line && lines.length < maxLines) lines.push(line)
  if (index < words.length && lines.length) {
    lines[lines.length - 1] = `${lines[lines.length - 1].replace(/[.…]+$/, '')}…`
  }
  return lines
}

function reviewImage(review) {
  const ratingValue = review.rating == null || review.rating === '' ? NaN : Number(review.rating)
  const rating = Number.isFinite(ratingValue) ? Math.max(0, Math.min(5, ratingValue)) : null
  const quoteLines = wrapReview(review.text)
  const quote = quoteLines.map((line, index) =>
    `<tspan x="240" dy="${index === 0 ? 0 : 38}">${escapeXml(line)}</tspan>`
  ).join('')
  const stars = rating === null ? '' : Array.from({ length: 5 }, (_, index) =>
    `<text x="${153 + index * 36}" y="138" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="${index < rating ? '#c78f55' : '#d9d1c7'}">★</text>`
  ).join('')
  const name = escapeXml(review.name?.trim() || 'Golden Spoon guest')
  const source = escapeXml(review.source?.trim() || 'Guest review')
  const ratingLabel = rating === null ? 'Guest review' : `${rating.toFixed(rating % 1 ? 1 : 0)} / 5`
  const ratingText = escapeXml(ratingLabel)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="600" viewBox="0 0 480 600">
    <rect x="12" y="12" width="456" height="576" rx="24" fill="#fffaf4" stroke="#dfc6ad" stroke-width="2"/>
    <text x="240" y="78" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="4" fill="#896649">GUEST REVIEW</text>
    ${stars}
    <text x="240" y="169" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="600" letter-spacing="2" fill="#896649">${ratingText}</text>
    <text x="240" y="222" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-style="italic" fill="#bd8b5b">“</text>
    <text x="240" y="260" text-anchor="middle" font-family="Arial, sans-serif" font-size="23" font-weight="500" fill="#382d25">${quote}</text>
    <line x1="84" y1="500" x2="396" y2="500" stroke="#dfc6ad" stroke-width="1.5"/>
    <text x="240" y="540" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" letter-spacing="1" fill="#382d25">${name}</text>
    <text x="240" y="568" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#896649">${source}</text>
  </svg>`
  const alt = [review.name?.trim(), rating === null ? '' : `${rating} out of 5 stars`, review.text?.trim()]
    .filter(Boolean)
    .join('. ') || 'Guest review for Golden Spoon'

  return { src: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`, alt }
}

const isPlaceholder = (value) => /^\s*\[[\s\S]*\]\s*$/.test(String(value || ''))

export function ReviewsBand() {
  const { reviews = {} } = useSiteContent()
  const items = useMemo(() => {
    const sourceItems = Array.isArray(reviews.items) ? reviews.items : []
    return sourceItems.filter((item) => {
      if (!item) return false
      const name = item.name?.trim()
      const text = item.text?.trim()
      return (name || text || item.rating != null) && !isPlaceholder(name) && !isPlaceholder(text)
    })
  }, [reviews.items])
  const images = useMemo(() => items.map(reviewImage), [items])
  const hasHeading = Boolean(reviews.script && reviews.bold)

  return (
    <section
      className="w-full border-t border-[#ca9770]/20 bg-[#f5f3ef] py-[42px] md:py-[72px]"
      aria-labelledby={hasHeading ? 'reviews-heading' : undefined}
      aria-label={hasHeading ? undefined : 'Guest reviews'}
    >
      {hasHeading && (
        <div className="relative mx-auto mb-[26px] flex w-[min(calc(100%_-_48px),1480px)] items-center justify-center max-[760px]:mb-[18px] max-[760px]:w-[min(calc(100%_-_36px),1480px)]">
          <div id="reviews-heading">
            <TwoLineHeading
              script={reviews.script}
              bold={reviews.bold}
              tone="light"
              showOrnament={false}
              level={2}
            />
          </div>
        </div>
      )}

      {reviews.subtitle && (
        <p className="mx-auto mb-6 mt-[-10px] w-[min(calc(100%_-_48px),1480px)] text-center font-body text-base leading-[1.7] text-[#555] max-[760px]:w-[min(calc(100%_-_36px),1480px)]">
          {reviews.subtitle}
        </p>
      )}

      {images.length > 0 && (
        <div className="relative mx-auto h-[560px] w-full max-w-[1480px] overflow-hidden max-[760px]:h-[460px] max-[480px]:h-[400px]">
          <DomeGallery
            images={images}
            fit={0.48}
            minRadius={360}
            maxRadius={900}
            padFactor={0.16}
            overlayBlurColor="#f5f3ef"
            maxVerticalRotationDeg={5}
            dragSensitivity={20}
            dragDampening={0.55}
            openedImageWidth="min(400px, 84vw)"
            openedImageHeight="min(500px, 76vh)"
            imageBorderRadius="12px"
            openedImageBorderRadius="16px"
            grayscale={false}
          />
        </div>
      )}
    </section>
  )
}
