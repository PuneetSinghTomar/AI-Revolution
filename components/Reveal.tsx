'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Reveal({ children, y = 40, delay = 0, stagger = 0, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets = stagger ? el.children : el
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        opacity: 0,
        y,
        duration: 0.9,
        ease: 'power3.out',
        delay,
        stagger: stagger || 0,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      })
    }, el)
    return () => ctx.revert()
  }, [y, delay, stagger])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
