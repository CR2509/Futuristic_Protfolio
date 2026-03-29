import { useState, useEffect } from 'react'
import { SECTION_ORDER, SECTION_IDS } from '@/config/cameraPositions'

const IDS = SECTION_ORDER.map((k) => SECTION_IDS[k])

export function useCurrentSection() {
  const [current, setCurrent] = useState('hero')

  useEffect(() => {
    function update() {
      const scrollY = window.scrollY ?? document.documentElement.scrollTop
      const centerY = scrollY + window.innerHeight * 0.5
      for (let i = 0; i < IDS.length; i++) {
        const el = document.getElementById(IDS[i])
        if (!el) continue
        const top = el.offsetTop
        const h = el.offsetHeight
        if (centerY >= top && centerY < top + h) {
          setCurrent(SECTION_ORDER[i])
          return
        }
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return current
}

export function useScrollToSection() {
  return (key) => {
    const id = SECTION_IDS[key]
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
}
