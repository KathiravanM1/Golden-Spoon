import { TwoLineHeading } from '../ui/TwoLineHeading'
import { useSiteContent } from '../../context/SiteContentContext'

function isUsableUrl(value) {
  if (typeof value !== 'string' || !value.trim() || value.includes('[') || value.includes(']')) return false
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol)
  } catch {
    return false
  }
}

function DirectionsButton({ href }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center justify-center rounded-[5px] border border-[#ca9770] px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-[0.1em] text-[#7a5741] transition-colors hover:bg-[#ca9770]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a5741]"
    >
      Get directions
    </a>
  )
}

export function HoursBand() {
  const { hours = {}, contacts = {} } = useSiteContent()
  const hasHeading = Boolean(hours.script && hours.bold)
  const address = typeof contacts.address === 'string' ? contacts.address.trim() : ''
  const directions = isUsableUrl(contacts.directionsUrl)
    ? contacts.directionsUrl
    : address
      ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address)
      : ''
  const mapEmbedUrl = isUsableUrl(contacts.mapEmbedUrl) ? contacts.mapEmbedUrl : ''
  const phone = typeof contacts.phone === 'string' ? contacts.phone.trim() : ''
  const phoneHref = phone ? 'tel:' + phone.replace(/[^\d+]/g, '') : ''
  const hasLocationDetails = Boolean(address || mapEmbedUrl || directions)

  return (
    <section
      className="w-full border-t border-[#ca9770]/20 bg-white py-[42px] md:py-[72px]"
      aria-labelledby={hasHeading ? 'hours-heading' : undefined}
      aria-label={hasHeading ? undefined : 'Opening hours and location'}
    >
      {hasHeading && (
        <div className="mx-auto mb-[26px] flex w-[min(calc(100%_-_48px),1480px)] items-center justify-center max-[760px]:mb-[18px] max-[760px]:w-[min(calc(100%_-_36px),1480px)]">
          <div id="hours-heading">
            <TwoLineHeading
              script={hours.script}
              bold={hours.bold}
              tone="light"
              showOrnament={false}
              level={2}
            />
          </div>
        </div>
      )}

      <div className="mx-auto w-[min(calc(100%_-_48px),1480px)] max-[760px]:w-[min(calc(100%_-_36px),1480px)]">
        <div className="mb-5 flex min-h-[92px] items-center justify-center gap-x-10 gap-y-2 rounded-[5px] border border-[#ca9770]/40 bg-[#f8f4ef] px-6 py-5 text-center shadow-[0_8px_24px_rgba(0,0,0,0.06)] max-[560px]:flex-col max-[560px]:gap-1">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#7a5741]">Open daily</span>
          <span className="block h-8 w-px bg-[#ca9770]/45 max-[560px]:h-px max-[560px]:w-12" aria-hidden="true" />
          <span className="font-body text-[clamp(20px,2.4vw,32px)] font-semibold tracking-[0.04em] text-[#29231f]">10:30 AM <span className="px-1 text-[#ca9770]">–</span> 10:30 PM</span>
        </div>

        {hasLocationDetails && (
          <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-stretch gap-[17px] max-[900px]:grid-cols-1">
            <div className="order-1 flex min-h-[280px] flex-col items-start justify-center rounded-[5px] bg-white p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08)] max-[900px]:order-2 max-[560px]:min-h-0 max-[560px]:p-5">
              <p className="mb-3 mt-0 font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#7a5741]">Visit Golden Spoon</p>
              {address && <address className="mb-5 font-body text-base not-italic leading-[1.7] text-[#333]">{address}</address>}
              {phoneHref && (
                <a className="mb-5 font-body text-sm text-[#7a5741] underline-offset-4 hover:underline" href={phoneHref}>
                  {phone}
                </a>
              )}
              {directions && <DirectionsButton href={directions} />}
            </div>

            <div className="order-2 min-h-[280px] overflow-hidden rounded-[5px] bg-[#f5f3ef] shadow-[0_8px_24px_rgba(0,0,0,0.08)] max-[900px]:order-1">
              {mapEmbedUrl ? (
                <iframe
                  src={mapEmbedUrl}
                  title="Golden Spoon location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-full min-h-[280px] w-full border-0"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center px-8 py-10 text-center">
                  <svg viewBox="0 0 32 40" className="mb-4 h-10 w-8 text-[#ca9770]" fill="none" aria-hidden="true">
                    <path d="M16 38s13-13.4 13-23A13 13 0 1 0 3 15c0 9.6 13 23 13 23Z" stroke="currentColor" strokeWidth="2" />
                    <circle cx="16" cy="15" r="4" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  <p className="mb-2 mt-0 font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#7a5741]">Find us</p>
                  {address && <p className="mb-5 mt-0 max-w-[440px] font-body text-base leading-[1.7] text-[#333]">{address}</p>}
                  {directions && <DirectionsButton href={directions} />}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
