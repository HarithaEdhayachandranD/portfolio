import { type ReactNode, useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'

interface SectionFrameProps {
  id: string
  label: string
  backgroundWord: string
  scriptWord?: string
  descriptor?: string
  children: ReactNode
  className?: string
  contentClassName?: string
}

/** Shared canvas for future portfolio sections. */
export function SectionFrame({
  id,
  label,
  backgroundWord,
  scriptWord,
  descriptor,
  children,
  className = '',
  contentClassName = '',
}: SectionFrameProps) {
  const reducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: false, amount: 0.22 })
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const backgroundY = useTransform(scrollYProgress, [0, 1], [48, -48])

  return (
    <motion.section
      ref={sectionRef}
      id={id}
      aria-label={label}
      initial={reducedMotion ? false : { opacity: 0, y: 24, filter: 'blur(3px)' }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: false, amount: 0.22 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={`section-frame relative isolate min-h-[100svh] scroll-mt-14 overflow-hidden bg-[var(--bg-canvas)] px-4 py-24 text-[var(--ink-primary)] sm:px-7 lg:px-10 ${isInView || reducedMotion ? 'is-visible' : ''} ${className}`}
    >
      <motion.span aria-hidden="true" style={{ y: reducedMotion ? 0 : backgroundY }} className="section-frame-word pointer-events-none absolute top-[17%] left-[4%] select-none font-portfolio text-[clamp(6rem,20vw,18rem)] leading-[.8] tracking-[-.06em] text-transparent sm:top-[20%] sm:left-[7%]">
        {backgroundWord}
      </motion.span>
      {scriptWord && <span aria-hidden="true" className="section-frame-script pointer-events-none absolute top-[35%] right-[7%] font-script text-[clamp(2.5rem,6vw,6rem)] text-[#d2d1cb]">{scriptWord}</span>}
      {descriptor && (
        <p className="section-frame-descriptor font-editorial-mono absolute top-20 left-5 text-[9px] tracking-[.16em] text-[#777] uppercase sm:left-7 lg:left-10">
          {descriptor}
        </p>
      )}
      <p className="section-frame-label font-editorial-mono absolute top-20 right-5 z-10 text-[9px] tracking-[.16em] text-[#777] uppercase sm:right-7 lg:right-10">
        {label}
      </p>
      <div className={`section-frame-content relative z-10 mx-auto w-full max-w-[1440px] ${isInView || reducedMotion ? 'is-visible' : ''} ${contentClassName}`}>
        {children}
      </div>
    </motion.section>
  )
}
