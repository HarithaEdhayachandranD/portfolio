import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 })
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[100] h-[2px] w-full origin-left bg-[#171717]"
      style={{ scaleX: reducedMotion ? scrollYProgress : progress }}
    />
  )
}
