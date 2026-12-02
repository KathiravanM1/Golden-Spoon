import { useInView } from '../../hooks/useInView'

const variants = {
  left: 'translate-x-[-80px] translate-y-0 scale-100',
  right: 'translate-x-[80px] translate-y-0 scale-100',
  up: 'translate-x-0 translate-y-[38px] scale-100',
  menu: 'translate-x-[-54px] translate-y-6 scale-[0.96]',
  zoom: 'translate-x-0 translate-y-0 scale-[0.88]',
}

const delays = {
  0: 'delay-0',
  120: 'delay-[120ms]',
  140: 'delay-[140ms]',
  150: 'delay-[150ms]',
  160: 'delay-[160ms]',
  200: 'delay-[200ms]',
  300: 'delay-[300ms]',
  350: 'delay-[350ms]',
  450: 'delay-[450ms]',
}

/**
 * Scroll-reveal wrapper.
 * Tailwind transitions and transform utilities animate the reveal state.
 *
 * variants:
 *   'left'  — slides in from the left  (translateX -90px)
 *   'right' — slides in from the right (translateX +40px)
 *   'up'    — fades up                 (translateY 24px)
 *   'menu'  — fades in from left       (translateX -60px)
 */
export function Reveal({ children, variant = 'up', delay = 0, className = '' }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className={`will-change-[opacity,transform] transition-[opacity,transform,translate,scale] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${delays[delay] || 'delay-0'} ${inView ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : `opacity-0 ${variants[variant] || variants.up}`} motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${className}`}
    >
      {children}
    </div>
  )
}
