/** Mouse position for parallax; RAF-throttled, values in [-1, 1]. */
let x = 0
let y = 0
let pendingX = 0
let pendingY = 0
let rafId = null

function flush() {
  x = pendingX
  y = pendingY
  rafId = null
}

function onMove(e) {
  pendingX = (e.clientX / window.innerWidth) * 2 - 1
  pendingY = -(e.clientY / window.innerHeight) * 2 + 1
  if (rafId == null) rafId = requestAnimationFrame(flush)
}

export function getMouse() {
  return { x, y }
}

export function initMouseParallax() {
  if (typeof document === 'undefined') return () => {}
  document.addEventListener('mousemove', onMove, { passive: true })
  return () => {
    document.removeEventListener('mousemove', onMove)
    if (rafId != null) cancelAnimationFrame(rafId)
  }
}
