import { useEffect, useRef, useState } from 'react'

/**
 * Returns [ref, inView].
 * inView becomes true once the element enters the viewport and stays true.
 * Observer is set up after the first paint (rAF) so getBoundingClientRect is accurate.
 */
export function useInView({ threshold = 0.08, rootMargin = '0px 0px -6% 0px' } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    let raf
    let observer

    raf = requestAnimationFrame(() => {
      const el = ref.current
      if (!el) return

      // Keep content visible in older browsers or embedded webviews without
      // IntersectionObserver support.
      if (!('IntersectionObserver' in window)) {
        setInView(true)
        return
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInView(true)
            observer.disconnect()
          }
        },
        { threshold, rootMargin }
      )
      observer.observe(el)
    })

    return () => {
      cancelAnimationFrame(raf)
      observer?.disconnect()
    }
  }, [threshold, rootMargin])

  return [ref, inView]
}
