'use client'

import { useEffect, useRef } from 'react'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'default',
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'default' | 'inverted'
}) {
  const headingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const heading = headingRef.current
    if (!heading || !('IntersectionObserver' in window)) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animation: Animation | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (reducedMotion.matches) return
      animation = heading.animate([
        { opacity: 0.35, transform: 'translate(-5px, 14px) rotate(-0.7deg)' },
        { opacity: 1, transform: 'translate(3px, -1px) rotate(0.35deg)', offset: 0.62 },
        { opacity: 1, transform: 'none' },
      ], { duration: 600, easing: 'ease-out' })
    }, { threshold: 0.15 })
    observer.observe(heading)
    return () => {
      observer.disconnect()
      animation?.cancel()
    }
  }, [])

  const centered = align === 'center'
  const inverted = tone === 'inverted'

  return (
    <div ref={headingRef} className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-serif text-3xl font-bold text-balance sm:text-4xl ${
          inverted ? 'text-background' : 'text-foreground'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed text-pretty ${
            inverted ? 'text-background/70' : 'text-muted-foreground'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
