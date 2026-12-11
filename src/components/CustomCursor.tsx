import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [inContact, setInContact] = useState(false)
  const stateRef = useRef({ visible: false, hovering: false, pressed: false })

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isFinePointer) return

    document.documentElement.classList.add('has-custom-cursor')

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!stateRef.current.visible) {
        stateRef.current.visible = true
        setVisible(true)
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      const target = e.target as HTMLElement | null
      const nextHovering = Boolean(target?.closest('a, button, input, [data-cursor="interactive"]'))
      const nextInContact = Boolean(target?.closest('.contact-panel'))
      if (nextHovering !== stateRef.current.hovering) {
        stateRef.current.hovering = nextHovering
        setHovering(nextHovering)
      }
      setInContact((current) => current === nextInContact ? current : nextInContact)
    }

    const onLeave = () => {
      stateRef.current.visible = false
      setVisible(false)
    }
    const onEnter = () => {
      stateRef.current.visible = true
      setVisible(true)
    }
    const onDown = () => {
      stateRef.current.pressed = true
    }
    const onUp = () => {
      stateRef.current.pressed = false
    }

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      if (ringRef.current) {
        const scale = stateRef.current.pressed ? 0.8 : stateRef.current.hovering ? 1.55 : 1
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    rafId = requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[120] hidden md:block transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={inContact ? { mixBlendMode: 'difference' } : undefined}
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 h-7 w-7 rounded-full border transition-colors duration-200 ${
          inContact
            ? hovering ? 'border-white/90 bg-white/[0.05]' : 'border-white/60 bg-transparent'
            : hovering ? 'border-[#171717]/75 bg-[#171717]/[0.05]' : 'border-[#171717]/30 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full ${inContact ? 'bg-white' : 'bg-[#171717]'} transition-colors duration-200 ${
          hovering ? 'h-1.5 w-1.5 opacity-85' : 'h-1.5 w-1.5 opacity-100'
        }`}
      />
    </div>
  )
}
