import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const revealSelector =
  'main > div > *, main > div > div > *, main > div > div > div > *, main section > *, main section > div > *, main section > div > div > *, main article > *, main form > *'

export default function ScrollReveal({ children }) {
  const containerRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const elements = Array.from(container.querySelectorAll(revealSelector))
    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal')
      element.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 70}ms`)
    })

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-revealed'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [location.pathname])

  return <div ref={containerRef} className="contents">{children}</div>
}