export const HEADLINE_INTERVAL_MS = 2000

export function allowPointerMotion(finePointer: boolean, touchDevice: boolean, reducedMotion: boolean) {
  return finePointer && !touchDevice && !reducedMotion
}

export function photoMotion(x: number, y: number) {
  const horizontal = Math.max(-1, Math.min(1, x))
  const vertical = Math.max(-1, Math.min(1, y))
  return { rotateX: -vertical * 7, rotateY: horizontal * 9, translateX: horizontal * 5, translateY: vertical * 5 }
}