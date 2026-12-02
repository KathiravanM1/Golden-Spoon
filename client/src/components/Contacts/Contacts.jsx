import { useSiteContent } from '../../context/SiteContentContext'
import { Reveal } from '../ui/Reveal'

function externalUrl(value) {
  if (typeof value !== 'string' || !value.trim() || value.includes('[') || value.includes(']')) return ''
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol) ? value : ''
  } catch {
    return ''
  }
}

function SocialCard({ href, title, detail, icon }) {
  const content = (
    <>
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-tan/45 text-tan" aria-hidden="true">{icon}</span>
      <span className="text-left">
        <strong className="block font-body text-sm font-semibold uppercase tracking-[0.12em] text-white">{title}</strong>
        <span className="mt-1 block font-body text-sm text-white/65">{detail}</span>
      </span>
      {href && <span className="ml-auto text-tan" aria-hidden="true">↗</span>}
    </>
  )
  const classes = 'flex min-h-[88px] w-full max-w-[360px] items-center gap-4 rounded-[5px] border border-white/15 bg-white/[0.04] px-5 py-4 text-left transition-colors hover:border-tan/70 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan'

  return href
    ? <a className={classes} href={href} target="_blank" rel="noreferrer">{content}</a>
    : <div className={`${classes} cursor-default`} aria-label={`${title} link has not been added yet`}>{content}</div>
}

export function Contacts() {
  const { contacts = {} } = useSiteContent()
  const instagramUrl = externalUrl(contacts.instagramUrl)
  const googleReviewUrl = externalUrl(contacts.googleReviewUrl)

  return (
    <section id="contacts" className="scroll-mt-[75px] bg-[#0c0c0c] px-8 py-[55px] pb-10 text-center" aria-labelledby="contacts-heading">
      <Reveal variant="up">
        <h2 id="contacts-heading" className="mb-7 font-body text-[clamp(18px,1.6vw,26px)] font-semibold uppercase tracking-[0.14em] text-white">{contacts.heading || 'Find us online'}</h2>
      </Reveal>
      <Reveal variant="up" delay={140}>
        <div className="mx-auto flex max-w-[780px] flex-wrap justify-center gap-4">
          <SocialCard
            href={instagramUrl}
            title="Instagram"
            detail={instagramUrl ? 'Follow Golden Spoon' : 'Page link coming soon'}
            icon={<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r=".8" fill="currentColor" /></svg>}
          />
          <SocialCard
            href={googleReviewUrl}
            title="Google Reviews"
            detail={googleReviewUrl ? 'Read or leave a review' : 'Review page coming soon'}
            icon={<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3.5 14.6 9l6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6-4.4-4.2 6-.8L12 3.5Z" /></svg>}
          />
        </div>
      </Reveal>
    </section>
  )
}
