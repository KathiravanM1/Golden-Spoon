import { useEffect, useRef, useState } from 'react'
import { useSiteContent } from '../../context/SiteContentContext'
import { TwoLineHeading } from '../ui/TwoLineHeading'
import ProfileCard from '../ProfileCard/ProfileCard'

const revealDelays = ['delay-0', 'delay-[80ms]', 'delay-[160ms]', 'delay-[240ms]']

function ScrollReveal({ children, className = '', delay = 0 }) {
  const elementRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const element = elementRef.current
    if (!element || !('IntersectionObserver' in window)) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const bounds = element.getBoundingClientRect()
    if (bounds.top < window.innerHeight || bounds.bottom <= 0) return

    setIsVisible(false)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setIsVisible(true)
      observer.disconnect()
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const delayClass = revealDelays[delay / 80] || revealDelays[revealDelays.length - 1]

  return (
    <div
      ref={elementRef}
      className={`transition-[opacity,transform,translate] duration-[600ms] ease-out ${delayClass} ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${className}`}
    >
      {children}
    </div>
  )
}

export function OurStoryBand() {
  const { about = {} } = useSiteContent()
  const values = Array.isArray(about.values)
    ? about.values.filter((value) => value?.title && value?.text)
    : []
  const hasImage = Boolean(about.image?.src)
  const hasBody = Boolean(about.intro || about.journey || values.length)
  const hasHeading = Boolean(about.script && about.bold)
  const managerName = about.manager?.name?.trim()
  const managerRole = about.manager?.role?.trim()
  const crew = Array.isArray(about.crew)
    ? about.crew.filter((member) => member?.name?.trim() && member?.role?.trim())
    : []

  return (
    <section
      id="our-story"
      className="scroll-mt-[96px] w-full bg-[#f5f3ef] py-[42px]"
      aria-labelledby={hasHeading ? 'our-story-heading' : undefined}
      aria-label={hasHeading ? undefined : 'Our story'}
    >
      {hasHeading && (
        <ScrollReveal className="relative mx-auto mb-[26px] flex w-[min(calc(100%_-_48px),1480px)] items-center justify-center max-[760px]:mb-[18px] max-[420px]:mb-[25px] max-[760px]:w-[min(calc(100%_-_36px),1480px)]">
          <div id="our-story-heading">
            <TwoLineHeading
              script={about.script}
              bold={about.bold}
              tone="light"
              showOrnament={false}
              level={2}
            />
          </div>
        </ScrollReveal>
      )}

      {(hasImage || hasBody) && (
        <div className={`mx-auto grid w-[min(calc(100%_-_48px),1480px)] items-center max-[760px]:w-[min(calc(100%_-_36px),1480px)] ${hasImage && hasBody ? 'grid-cols-[0.45fr_0.55fr] gap-[56px] max-[900px]:grid-cols-1 max-[900px]:gap-8' : 'grid-cols-1'}`}>
          {hasImage && (
            <ScrollReveal className={`min-w-0 ${hasBody ? '' : 'mx-auto w-full max-w-[680px]'}`}>
              <img
                src={about.image.src}
                alt={about.image.alt || ''}
                loading="lazy"
                className="block aspect-[4/5] w-full rounded-[5px] object-cover shadow-[0_8px_24px_rgba(0,0,0,0.08)] max-[900px]:aspect-[4/3]"
              />
            </ScrollReveal>
          )}

          {hasBody && (
            <div className={`min-w-0 ${hasImage ? '' : 'mx-auto w-full max-w-[920px]'}`}>
              {about.intro && (
                <ScrollReveal>
                  <p className="m-0 font-body text-[20px] leading-[1.75] text-[#333]">
                    {about.intro}
                  </p>
                </ScrollReveal>
              )}

              {about.journey && (
                <ScrollReveal className={about.intro ? 'mt-5' : ''}>
                  <p className="m-0 font-body text-base leading-[1.8] text-[#555]">
                    {about.journey}
                  </p>
                </ScrollReveal>
              )}

              {values.length > 0 && (
                <>
                  {(about.intro || about.journey) && (
                    <div className="my-7 border-t border-[#ca9770]/50" aria-hidden="true" />
                  )}
                  <div className="grid grid-cols-2 gap-x-8 gap-y-7 max-[559px]:grid-cols-1">
                    {values.map((value, index) => (
                      <ScrollReveal key={`${value.title}-${index}`} delay={index * 80} className="min-w-0">
                        <div className="flex items-start gap-3">
                          <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#ca9770]" aria-hidden="true" />
                          <div className="min-w-0">
                            <h3 className="m-0 font-body text-lg font-semibold leading-snug text-[#333]">
                              {value.title}
                            </h3>
                            <p className="mb-0 mt-2 font-body text-sm leading-[1.75] text-[#555]">
                              {value.text}
                            </p>
                          </div>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {(managerName || crew.length > 0) && (
        <section className="mx-auto mt-14 w-[min(calc(100%_-_48px),1480px)] max-[760px]:mt-10 max-[760px]:w-[min(calc(100%_-_36px),1480px)]" aria-labelledby="about-crew-heading">
          <header className="mx-auto mb-8 max-w-[680px] text-center">
            <p className="mb-2 font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#7a5741]">Our people</p>
            <h2 id="about-crew-heading" className="m-0 font-script text-[clamp(34px,4vw,48px)] font-semibold leading-[1.1] text-[#333]">
              The people behind every plate
            </h2>
            <p className="mb-0 mt-3 font-body text-sm leading-[1.75] text-[#555]">
              Good food is a team effort. Meet the people who make Golden Spoon feel like home.
            </p>
          </header>

          {managerName && (
            <ScrollReveal className="mx-auto mb-8 flex max-w-[420px] flex-col items-center">
              <p className="mb-3 font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7a5741]">Our manager</p>
              <ProfileCard
                name={managerName}
                title={managerRole || 'Manager'}
                avatarUrl={about.manager?.image?.src || ''}
                avatarAlt={about.manager?.image?.alt || `${managerName}, manager of Golden Spoon`}
                showUserInfo={false}
                theme="light"
                holo={0.42}
                glare={0.32}
                tiltStrength={8}
                parallax={5}
                radius={12}
                className="mx-auto"
              />
            </ScrollReveal>
          )}

          {crew.length > 0 ? (
            <div className="grid grid-cols-4 items-start gap-x-6 gap-y-8 max-[1100px]:grid-cols-3 max-[760px]:grid-cols-2 max-[560px]:grid-cols-1">
              {crew.map((member, index) => (
                <ScrollReveal key={`${member.name}-${index}`} delay={index * 80} className="mx-auto w-full max-w-[340px]">
                  <ProfileCard
                    name={member.name}
                    title={member.role}
                    avatarUrl={member.image?.src || ''}
                    avatarAlt={member.image?.alt || `${member.name}, ${member.role}`}
                    showUserInfo={false}
                    theme="light"
                    holo={0.42}
                    glare={0.32}
                    tiltStrength={8}
                    parallax={5}
                    radius={12}
                    className="mx-auto"
                  />
                  {member.bio && (
                    <p className="mx-auto mb-0 mt-3 max-w-[340px] text-center font-body text-sm leading-[1.7] text-[#555]">
                      {member.bio}
                    </p>
                  )}
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <p className="mx-auto mb-0 max-w-[580px] text-center font-body text-sm leading-[1.75] text-[#555]">
              We are getting our crew introductions ready. Check back soon to meet everyone.
            </p>
          )}
        </section>
      )}
      {about.closing && (
        <ScrollReveal className="mx-auto mt-6 w-[min(calc(100%_-_48px),640px)] text-center max-[760px]:w-[min(calc(100%_-_36px),640px)]">
          <p className="m-0 font-body text-base leading-[1.8] text-[#555]">
            {about.closing}
          </p>
        </ScrollReveal>
      )}
    </section>
  )
}
