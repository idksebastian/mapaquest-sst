import { useEffect, useRef } from 'react'

const RADIUS = 44
const KNOB   = 17

export default function Joystick({ onChange }) {
  const wrapRef  = useRef(null)
  const knobRef  = useRef(null)
  const stateRef = useRef({ active: false, ox: 0, oy: 0 })

  useEffect(() => {
    const wrap = wrapRef.current
    const knob = knobRef.current
    if (!wrap || !knob) return

    function getCenter() {
      const r = wrap.getBoundingClientRect()
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
    }

    function applyMove(cx, cy) {
      const { ox, oy } = stateRef.current
      let dx = cx - ox
      let dy = cy - oy
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist > RADIUS) { dx = (dx / dist) * RADIUS; dy = (dy / dist) * RADIUS }
      knob.style.transform = `translate(${dx}px, ${dy}px)`
      onChange(dx / RADIUS, dy / RADIUS, true)
    }

    function reset() {
      stateRef.current.active = false
      knob.style.transform = 'translate(0px, 0px)'
      onChange(0, 0, false)
    }

    function onTouchStart(e) {
      e.preventDefault()
      const c = getCenter()
      stateRef.current = { active: true, ox: c.x, oy: c.y }
      applyMove(e.touches[0].clientX, e.touches[0].clientY)
    }

    function onTouchMove(e) {
      e.preventDefault()
      if (!stateRef.current.active) return
      applyMove(e.touches[0].clientX, e.touches[0].clientY)
    }

    function onTouchEnd(e) {
      e.preventDefault()
      reset()
    }

    // Mouse support for desktop testing
    function onMouseDown(e) {
      const c = getCenter()
      stateRef.current = { active: true, ox: c.x, oy: c.y }
      applyMove(e.clientX, e.clientY)
    }
    function onMouseMove(e) {
      if (!stateRef.current.active) return
      applyMove(e.clientX, e.clientY)
    }
    function onMouseUp() { reset() }

    wrap.addEventListener('touchstart', onTouchStart, { passive: false })
    wrap.addEventListener('touchmove',  onTouchMove,  { passive: false })
    wrap.addEventListener('touchend',   onTouchEnd,   { passive: false })
    wrap.addEventListener('mousedown',  onMouseDown)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup',   onMouseUp)

    return () => {
      wrap.removeEventListener('touchstart', onTouchStart)
      wrap.removeEventListener('touchmove',  onTouchMove)
      wrap.removeEventListener('touchend',   onTouchEnd)
      wrap.removeEventListener('mousedown',  onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup',   onMouseUp)
    }
  }, [onChange])

  return (
    <div ref={wrapRef} style={{
      width: (RADIUS + KNOB) * 2,
      height: (RADIUS + KNOB) * 2,
      borderRadius: '50%',
      background: 'rgba(255,255,255,.12)',
      border: '2px solid rgba(255,255,255,.25)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      touchAction: 'none', userSelect: 'none', cursor: 'pointer',
      flexShrink: 0,
    }}>
      <div ref={knobRef} style={{
        width: KNOB * 2, height: KNOB * 2,
        borderRadius: '50%',
        background: 'rgba(255,255,255,.75)',
        boxShadow: '0 2px 8px rgba(0,0,0,.25)',
        pointerEvents: 'none',
        willChange: 'transform',
      }} />
    </div>
  )
}