// hooks/useParallaxMouse.ts
'use client'

import { useEffect, RefObject } from 'react'
import gsap from 'gsap'

interface ParallaxOptions {
  strengthX?: number
  strengthY?: number
  scale?: number
  duration?: number
  ease?: string
}

export const useParallaxMouse = (
  ref: RefObject<HTMLElement | null>,
  options: ParallaxOptions = {}
) => {
  const {
    strengthX = 200,
    strengthY = 100,
    duration = 0.3,
    ease = 'power3.out',
  } = options

  useEffect(() => {
    if (!ref.current) return

    const handleMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      const x = (e.clientX / innerWidth - 0.5) * strengthX
      const y = (e.clientY / innerHeight - 0.5) * strengthY

      gsap.to(ref.current!, {
        x,
        y,
        duration,
        ease,
      })
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [ref, strengthX, strengthY, duration, ease])
}
