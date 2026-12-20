import { describe, expect, it } from 'vitest'
import { allowPointerMotion, HEADLINE_INTERVAL_MS, photoMotion } from '../lib/portfolio-motion'

describe('portfolio motion limits', () => {
  it('disables pointer effects on touch devices', () => {
    expect(allowPointerMotion(true, true, false)).toBe(false)
    expect(allowPointerMotion(false, false, false)).toBe(false)
    expect(allowPointerMotion(true, false, false)).toBe(true)
  })
  it('disables pointer effects when reduced motion is requested', () => {
    expect(allowPointerMotion(true, false, true)).toBe(false)
  })
  it('cycles headlines every two seconds', () => {
    expect(HEADLINE_INTERVAL_MS).toBe(2000)
  })
  it('returns the photo to neutral at its center and bounds parallax', () => {
    expect(photoMotion(0, 0)).toEqual({ rotateX: -0, rotateY: 0, translateX: 0, translateY: 0 })
    expect(photoMotion(2, -2)).toEqual({ rotateX: 7, rotateY: 9, translateX: 5, translateY: -5 })
  })
})