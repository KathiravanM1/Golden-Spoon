import { useEffect, useRef } from 'react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'

/** @param {{ onClose: () => void, categories: Array }} props */
export function FullMenuModal({ onClose, categories }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  useLockBodyScroll(true)

  useEffect(() => {
    closeRef.current?.focus()
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
          e.preventDefault()
          ;(e.shiftKey ? last : first).focus()
        }
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/70 p-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Full menu"
        className="relative max-h-[85vh] w-full max-w-[700px] overflow-y-auto bg-white px-8 py-10"
      >
        <button ref={closeRef} className="absolute right-4 top-4 flex min-h-11 min-w-11 items-center justify-center text-black" onClick={onClose} aria-label="Close menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="20" y1="4" x2="4" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <h2 className="mb-8 text-center font-body text-[2rem] font-bold text-[#333]">Our Menu</h2>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
          {categories.map((cat, categoryIndex) => (
            <div key={`${cat.name}-${categoryIndex}`}>
              <h3 className="mb-3 border-b border-[#eee] pb-2 font-body text-[1.1rem] font-bold uppercase tracking-[0.08em] text-tan">{cat.name}</h3>
              <ul className="flex list-none flex-col gap-2 p-0">
                {cat.items.map((item, itemIndex) => (
                  <li key={`${item.name}-${itemIndex}`} className="flex items-start justify-between gap-4 text-[0.95rem] text-black">
                    <span className="flex flex-col gap-0.5">
                      <span>{item.name}</span>
                      {item.description && <span className="text-[0.8rem] leading-[1.45] text-[#777]">{item.description}</span>}
                    </span>
                    <span className="whitespace-nowrap font-semibold text-tan">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
