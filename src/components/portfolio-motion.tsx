import { useEffect, useRef, useState, type ReactNode } from 'react'
import { allowPointerMotion, HEADLINE_INTERVAL_MS, photoMotion } from '@/lib/portfolio-motion'

function useMotionPreferences() {
  const [preferences, setPreferences] = useState({ pointer: false, reduced: true })
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const touch = window.matchMedia('(any-pointer: coarse)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPreferences({ pointer: allowPointerMotion(fine.matches, touch.matches || navigator.maxTouchPoints > 0, reduced.matches), reduced: reduced.matches })
    update()
    for (const query of [fine, touch, reduced]) query.addEventListener('change', update)
    return () => { for (const query of [fine, touch, reduced]) query.removeEventListener('change', update) }
  }, [])
  return preferences
}

export function AnimatedHeadline() {
  const words = ['Intelligent Solutions', 'Smart Models', 'Real Impact', 'Practical AI']
  const [index, setIndex] = useState(0)
  const { reduced } = useMotionPreferences()
  useEffect(() => {
    if (reduced) return
    const interval = window.setInterval(() => setIndex(value => (value + 1) % 4), HEADLINE_INTERVAL_MS)
    return () => window.clearInterval(interval)
  }, [reduced])
  return <em className="headline-slot"><span className="sr-only">Intelligent Solutions</span><span key={index} className="headline-word" aria-hidden="true">{words[index]}</span></em>
}

export function TiltPortrait({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null)
  const { pointer } = useMotionPreferences()
  useEffect(() => {
    const element = frame.current
    if (!element) return
    const reset = () => {
      for (const key of ['--photo-rx', '--photo-ry', '--photo-tx', '--photo-ty', '--shine-opacity']) element.style.removeProperty(key)
    }
    if (!pointer) { reset(); return }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const bounds = element.parentElement?.getBoundingClientRect()
      if (!bounds) return
      const x = (event.clientX - bounds.left) / bounds.width
      const y = (event.clientY - bounds.top) / bounds.height
      const motion = photoMotion(x * 2 - 1, y * 2 - 1)
      element.style.setProperty('--photo-rx', `${motion.rotateX}deg`)
      element.style.setProperty('--photo-ry', `${motion.rotateY}deg`)
      element.style.setProperty('--photo-tx', `${motion.translateX}px`)
      element.style.setProperty('--photo-ty', `${motion.translateY}px`)
      element.style.setProperty('--shine-x', `${x * 100}%`)
      element.style.setProperty('--shine-y', `${y * 100}%`)
      element.style.setProperty('--shine-opacity', '1')
    }
    const surface = element.parentElement
    surface?.addEventListener('pointermove', move)
    surface?.addEventListener('pointerleave', reset)
    return () => { surface?.removeEventListener('pointermove', move); surface?.removeEventListener('pointerleave', reset); reset() }
  }, [pointer])
  return <div className="portrait-interaction"><div ref={frame} className="portrait-frame">{children}<span className="portrait-shine" aria-hidden="true" /></div></div>
}
