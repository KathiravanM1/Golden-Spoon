import { useEffect, useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'

/**
 * Image with shimmer skeleton placeholder.
 * Tailwind utility classes provide the loading shimmer and reveal.
 * @param {{ src: string, alt: string, width: string|number, height: string|number, className?: string }} props
 */
export function LazyImage({ src, alt, width, height, className = '', imageClassName = '', loading = 'lazy', fetchPriority }) {
  const [loaded, setLoaded] = useState(false)
  const imageRef = useRef(null)
  const [containerRef, inView] = useInView({ threshold: 0.01, rootMargin: '0px' })
  const revealed = loaded && inView
  const positioning = className.split(/\s+/).includes('absolute') ? '' : 'relative'

  useEffect(() => {
    setLoaded(false)
    // Cached images can finish before React attaches the load handler.
    if (imageRef.current?.complete) setLoaded(true)
  }, [src])

  return (
    <div
      ref={containerRef}
      className={`group ${positioning} isolate block overflow-hidden bg-[#e4dbd2] ${className}`}
      data-image-state={revealed ? 'revealed' : loaded ? 'loaded' : 'loading'}
    >
      <span aria-hidden="true" className={`pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.55)_50%,rgba(255,255,255,0)_100%)] [background-size:700px_100%] animate-shimmer transition-opacity duration-[550ms] ${loaded ? 'opacity-0' : 'opacity-100'} motion-reduce:hidden`} />
      <span aria-hidden="true" className={`pointer-events-none absolute inset-0 z-10 origin-right bg-[linear-gradient(115deg,rgba(202,151,112,0.92),rgba(222,171,134,0.82))] transition-transform duration-[850ms] ease-[cubic-bezier(0.77,0,0.18,1)] ${revealed ? 'scale-x-0' : 'scale-x-100'} motion-reduce:hidden`} />
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        width={typeof width === 'number' ? width : undefined}
        height={typeof height === 'number' ? height : undefined}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`relative z-0 block h-full w-full object-cover [transition:opacity_700ms_ease,transform_1050ms_cubic-bezier(0.16,1.25,0.3,1),translate_1050ms_cubic-bezier(0.16,1.25,0.3,1),rotate_1050ms_cubic-bezier(0.16,1.25,0.3,1),scale_1050ms_cubic-bezier(0.16,1.25,0.3,1)] ${revealed ? 'translate-y-0 rotate-0 scale-100 opacity-100' : 'translate-y-[42px] -rotate-1 scale-[0.76] opacity-0'} motion-reduce:translate-y-0 motion-reduce:rotate-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${imageClassName}`}
      />
    </div>
  )
}
