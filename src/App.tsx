import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from 'react'
import gsap from 'gsap'
import { AnimatePresence, motion, useAnimationControls, useInView, useReducedMotion } from 'framer-motion'
import { ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, Award, Check, Copy, Github, Linkedin, LoaderCircle, Mail, Send, X } from 'lucide-react'
import type { IconType } from 'react-icons'
import {
  SiApachemaven, SiCss, SiGit, SiGithub, SiHibernate, SiHtml5, SiIntellijidea,
  SiJavascript, SiMysql, SiMongodb, SiOpenjdk, SiPostgresql, SiPostman, SiReact,
  SiSpring, SiSpringboot, SiTailwindcss,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { TopNav } from './components/TopNav'
import { DepthCanvas } from './components/DepthCanvas'
import { BackgroundScript, HandwrittenMy } from './components/HandwrittenScript'
import { OutlinedPortfolio } from './components/OutlinedPortfolio'
import { PortraitLayer } from './components/PortraitLayer'
import { CustomCursor } from './components/CustomCursor'
import { ScrollProgress } from './components/ScrollProgress'
import { SectionFrame } from './components/SectionFrame'
import { PROJECT_PREVIEW_COMPONENTS, type ProjectPreviewKind } from './components/ProjectPreviews'
import infosysCertificatePdf from '../certificates/infosys-spring-data-jpa.pdf?url'
import nptelDesignThinkingPdf from '../certificates/nptel-design-thinking.pdf?url'
import nptelOrganizationalBehaviorPdf from '../certificates/nptel-organizational-behavior.pdf?url'
import hackerrankSqlPdf from '../certificates/hackerrank-sql-intermediate.pdf?url'
import hackerrankReactPdf from '../certificates/frontend_developer_react certificate.pdf?url'

const bundledPortraits = import.meta.glob<string>(
  '/src/assets/portrait-cutout.png',
  { eager: true, import: 'default' }
)
const INITIAL_PORTRAIT = Object.values(bundledPortraits)[0] ?? null

const CONTACT_DETAILS = {
  email: 'haritha.e2024cse@sece.ac.in',
  phone: '6383299358',
  linkedin: 'https://www.linkedin.com/in/haritha-e-028a71333/',
  github: 'https://github.com/HarithaEdhayachandranD',
  resume: '/Haritha-Resume.pdf',
} as const

// Set VITE_FORMSPREE_ID in .env to your Formspree form ID.
const CONTACT_FORM_ID = import.meta.env.VITE_FORMSPREE_ID || 'mljnjgpr'
const CONTACT_FORM_ENDPOINT = `https://formspree.io/f/${CONTACT_FORM_ID}`

const FOCUS_AREAS = [
  { number: '01', titleBefore: 'Backend with Spring', scriptWord: 'Boot', description: 'Building REST APIs with Spring Boot, JPA and databases.' },
  { number: '02', titleBefore: 'Clean interfaces with', scriptWord: 'React', description: 'Responsive, good-looking pages that are simple to use.' },
  { number: '03', titleBefore: 'Working with', scriptWord: 'databases', description: 'Designing and querying data with MySQL, MongoDB and PostgreSQL.' },
  { number: '04', titleBefore: 'Computer science', scriptWord: 'basics', description: 'OOPs, DSA, DBMS, Operating Systems and Computer Networks.' },
] as const

const SKILL_GROUPS: { title: string; skills: { name: string; icon?: IconType }[] }[] = [
  { title: 'Frontend', skills: [{ name: 'React', icon: SiReact }, { name: 'JavaScript', icon: SiJavascript }, { name: 'HTML', icon: SiHtml5 }, { name: 'CSS', icon: SiCss }, { name: 'Tailwind CSS', icon: SiTailwindcss }] },
  { title: 'Backend', skills: [{ name: 'Java', icon: SiOpenjdk }, { name: 'Spring Boot', icon: SiSpringboot }, { name: 'Spring Data JPA', icon: SiSpring }, { name: 'Hibernate', icon: SiHibernate }, { name: 'REST APIs' }] },
  { title: 'Databases', skills: [{ name: 'MySQL', icon: SiMysql }, { name: 'MongoDB', icon: SiMongodb }, { name: 'PostgreSQL', icon: SiPostgresql }] },
  { title: 'Tools', skills: [{ name: 'Git', icon: SiGit }, { name: 'GitHub', icon: SiGithub }, { name: 'VS Code', icon: VscVscode }, { name: 'IntelliJ IDEA', icon: SiIntellijidea }, { name: 'Postman', icon: SiPostman }, { name: 'Maven', icon: SiApachemaven }] },
  { title: 'Core Concepts', skills: [{ name: 'OOPs' }, { name: 'Data Structures and Algorithms' }, { name: 'DBMS' }, { name: 'SQL' }, { name: 'Computer Networks' }, { name: 'Operating Systems' }, { name: 'REST API Design' }] },
]

const CERTIFICATES = [
  { provider: 'INFOSYS SPRINGBOARD', title: 'Spring Data JPA with Boot', note: 'Course completion', date: 'Dec 2026', link: infosysCertificatePdf, image: '/images/certificates/infosys-spring-data-jpa-1.png' },
  { provider: 'NPTEL', title: 'Design Thinking', note: 'Score: 88', date: '', link: nptelDesignThinkingPdf, image: '/images/certificates/nptel-design-thinking-1.png' },
  { provider: 'NPTEL', title: 'Organizational Behavior', note: 'Score: 88', date: '', link: nptelOrganizationalBehaviorPdf, image: '/images/certificates/nptel-organizational-behavior-1.png' },
  { provider: 'HACKERRANK', title: 'SQL (Intermediate)', note: 'Intermediate level', date: '', link: hackerrankSqlPdf, image: '/images/certificates/hackerrank-sql-intermediate-1.png' },
  { provider: 'HACKERRANK', title: 'React Certification', note: 'Certification', date: '', link: hackerrankReactPdf, image: '/images/certificates/frontend-developer-react-1.png' },
] as const

const SELECTED_WORK = [
  {
    index: '01',
    title: 'RetroBoard',
    preview: 'retroboard',
    summary: 'A team retrospective tool with live sessions, voting, video calls, and a team health score.',
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'Socket.io'],
    liveDemo: '',
    github: 'https://github.com/HarithaEdhayachandranD',
    features: ['Run live team retrospective sessions', 'Vote on feedback and discussion points', 'Connect through video calls', 'Track a team health score'],
    screenshots: [],
  },
  {
    index: '02',
    title: 'ProcureSense',
    preview: 'procuresense',
    summary: 'A smart procurement platform that predicts supplier risk and delivery delays, then recommends suppliers.',
    stack: ['React', 'Node.js', 'FastAPI', 'PostgreSQL', 'Scikit-learn'],
    liveDemo: '',
    github: 'https://github.com/HarithaEdhayachandranD',
    features: ['Predict supplier risk', 'Forecast delivery delays', 'Recommend suitable suppliers'],
    screenshots: [],
  },
  {
    index: '03',
    title: 'EMI Management System',
    preview: 'emi',
    summary: 'Track loans and EMI payments, due dates and balances in one place.',
    detailDescription: [
      'A system to manage loans and monthly EMI payments. Users can add loans, review the EMI schedule, and keep balances easy to understand.',
      'Track paid and pending installments, get reminders before due dates, and review clear reports to stay on top of upcoming payments.',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'MySQL'],
    liveDemo: '',
    github: 'https://github.com/HarithaEdhayachandranD',
    features: ['Loan and customer management', 'Automatic EMI calculation', 'Payment tracking', 'Due date reminders', 'Reports'],
    screenshots: [],
  },
] as const

type SelectedProject = (typeof SELECTED_WORK)[number]
function ProjectPreviewSlide({ project, previewIndex, large = false }: { project: SelectedProject; previewIndex: number; large?: boolean }) {
  const Preview = PROJECT_PREVIEW_COMPONENTS[project.preview as ProjectPreviewKind][previewIndex]
  const imagePath = project.screenshots?.[previewIndex]
  const [imageFailed, setImageFailed] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    setImageFailed(false)
    setImageLoaded(false)
  }, [imagePath])

  if (imagePath && !imageFailed) {
    return <div className={`project-preview-image-frame ${large ? 'is-large' : ''}`}>
      {!imageLoaded && <span className="project-preview-image-skeleton" aria-hidden="true" />}
      <img src={imagePath} alt={`${project.title} screen ${previewIndex + 1}`} loading={large ? 'eager' : 'lazy'} decoding="async" onLoad={() => setImageLoaded(true)} onError={() => setImageFailed(true)} />
    </div>
  }

  return <Preview />
}

function ProjectPreviewCarousel({ project, reducedMotion }: { project: SelectedProject; reducedMotion: boolean | null }) {
  const [activePreview, setActivePreview] = useState(0)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (!hovered || reducedMotion !== false) return
    const timer = window.setInterval(() => setActivePreview((current) => (current + 1) % 3), 1500)
    return () => window.clearInterval(timer)
  }, [hovered, reducedMotion])

  const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

  return (
    <span className="project-feature-image project-preview-card-image" onMouseEnter={() => { if (canHover()) setHovered(true) }} onMouseLeave={() => setHovered(false)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={`${project.index}-${activePreview}`} className="project-preview-slide" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reducedMotion ? undefined : { opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.35 }}>
          <ProjectPreviewSlide project={project} previewIndex={activePreview} />
        </motion.span>
      </AnimatePresence>
      <span className="project-preview-dots" aria-hidden="true">{[0, 1, 2].map((dot) => <i key={dot} className={dot === activePreview ? 'is-active' : ''} />)}</span>
    </span>
  )
}

function ProjectDetailGallery({ project, reducedMotion }: { project: SelectedProject; reducedMotion: boolean | null }) {
  const [activePreview, setActivePreview] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const changePreview = (direction: number) => setActivePreview((current) => (current + direction + 3) % 3)

  useEffect(() => {
    if (!lightboxOpen) return
    const handleKeys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.stopPropagation(); setLightboxOpen(false) }
      if (event.key === 'ArrowLeft') { event.preventDefault(); changePreview(-1) }
      if (event.key === 'ArrowRight') { event.preventDefault(); changePreview(1) }
    }
    window.addEventListener('keydown', handleKeys)
    return () => window.removeEventListener('keydown', handleKeys)
  }, [lightboxOpen])

  const previewContent = (large = false) => <AnimatePresence mode="wait" initial={false}>
    <motion.div key={`${project.index}-${activePreview}`} className="project-gallery-current" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reducedMotion ? undefined : { opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.24 }}>
      <ProjectPreviewSlide project={project} previewIndex={activePreview} large={large} />
    </motion.div>
  </AnimatePresence>

  return <>
    <div className="project-detail-gallery">
      <div className="project-detail-gallery-stage" onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null }} onTouchEnd={(event) => { if (touchStartX.current === null) return; const delta = event.changedTouches[0].clientX - touchStartX.current; if (Math.abs(delta) > 45) changePreview(delta < 0 ? 1 : -1); touchStartX.current = null }}>
        <button type="button" className="project-detail-image-open" aria-label={`Open ${project.title} preview full screen`} onClick={() => setLightboxOpen(true)}>{previewContent(true)}</button>
        <button type="button" className="project-gallery-arrow is-previous" onClick={() => changePreview(-1)} aria-label="Previous project preview"><ArrowLeft className="h-4 w-4" /></button>
        <button type="button" className="project-gallery-arrow is-next" onClick={() => changePreview(1)} aria-label="Next project preview"><ArrowRight className="h-4 w-4" /></button>
      </div>
      <div className="project-detail-thumbnails" aria-label="Project preview thumbnails">{[0, 1, 2].map((index) => <button type="button" key={index} className={activePreview === index ? 'is-active' : ''} onClick={() => setActivePreview(index)} aria-label={`Show preview ${index + 1}`}>{<ProjectPreviewSlide project={project} previewIndex={index} />}</button>)}</div>
    </div>
    <AnimatePresence>
      {lightboxOpen && <motion.div className="project-image-lightbox" role="dialog" aria-modal="true" aria-label={`${project.title} preview`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightboxOpen(false)}>
        <motion.div className="project-image-lightbox-content" initial={reducedMotion ? false : { scale: .9 }} animate={{ scale: 1 }} exit={reducedMotion ? undefined : { scale: .94 }} transition={{ duration: reducedMotion ? 0 : .28 }} onClick={(event) => event.stopPropagation()}>
          <button type="button" className="project-image-lightbox-close" onClick={() => setLightboxOpen(false)} aria-label="Close preview"><X className="h-5 w-5" /></button>
          <button type="button" className="project-image-lightbox-arrow is-previous" onClick={() => changePreview(-1)} aria-label="Previous preview"><ArrowLeft className="h-5 w-5" /></button>
          <div className="project-image-lightbox-stage">{previewContent(true)}</div>
          <button type="button" className="project-image-lightbox-arrow is-next" onClick={() => changePreview(1)} aria-label="Next preview"><ArrowRight className="h-5 w-5" /></button>
          <div className="project-image-lightbox-caption font-editorial-mono">{project.title} · PREVIEW 0{activePreview + 1} / 03</div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </>
}

function ProjectShowcaseCard({
  project,
  index,
  reducedMotion,
  onOpen,
}: {
  project: SelectedProject
  index: number
  reducedMotion: boolean | null
  onOpen: (project: SelectedProject) => void
}) {
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false })

  const updateCursor = (event: ReactPointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    setCursor({ x: event.clientX - bounds.left, y: event.clientY - bounds.top, visible: true })
  }

  return (
    <motion.article
      className="project-feature-card mx-auto w-full max-w-[1160px]"
      initial={reducedMotion ? false : { opacity: 0, y: 32 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.22 }}
      transition={{ duration: 0.65, delay: reducedMotion ? 0 : index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={updateCursor}
      onPointerLeave={() => setCursor((current) => ({ ...current, visible: false }))}
    >
      <span className="project-feature-number font-portfolio" aria-hidden="true">{project.index}</span>
      <div className="project-feature-body">
        <button type="button" className="project-open-trigger" onClick={() => onOpen(project)} aria-label={`View details for ${project.title}`}>
          <ProjectPreviewCarousel project={project} reducedMotion={reducedMotion} />
          <span className="project-feature-copy">
            <span className="font-editorial-mono text-[9px] tracking-[.16em] text-[#85857f]">SELECTED WORK / {project.index}</span>
            <span className="project-feature-title">{project.title}</span>
            <span className="project-feature-summary">{project.summary}</span>
            <span className="project-feature-tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</span>
            <span className="project-details-hint">Open project details <ArrowUpRight className="project-card-arrow h-4 w-4" /></span>
          </span>
        </button>
        <div className="project-feature-actions">
          <a
            href={project.liveDemo || '#'}
            onClick={(event) => { if (!project.liveDemo) event.preventDefault() }}
            aria-disabled={!project.liveDemo}
            title={project.liveDemo ? 'Open live demo' : 'Add the live demo URL in the project list'}
            className="project-pill project-pill-dark"
          >Live Demo <ArrowUpRight className="project-card-arrow h-3.5 w-3.5" /></a>
          <a href={project.github} target="_blank" rel="noreferrer" className="project-pill project-pill-light">GitHub <ArrowUpRight className="project-card-arrow h-3.5 w-3.5" /></a>
        </div>
      </div>
      <span className={`project-view-cursor ${cursor.visible ? 'is-visible' : ''}`} style={{ left: cursor.x, top: cursor.y }} aria-hidden="true">VIEW</span>
    </motion.article>
  )
}

function FocusAreaRow({ area, index, reducedMotion }: {
  area: (typeof FOCUS_AREAS)[number]
  index: number
  reducedMotion: boolean | null
}) {
  const [revealed, setRevealed] = useState(false)

  return (
    <motion.article
      className={`focus-area-row ${revealed ? 'is-visible' : ''}`}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.22 }}
      onViewportEnter={() => setRevealed(true)}
      onViewportLeave={() => setRevealed(false)}
      transition={{ duration: 0.62, delay: reducedMotion ? 0 : index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileTap={reducedMotion ? undefined : { scale: 0.995 }}
    >
      {index === 0 && <span className="focus-area-line focus-area-line-top" aria-hidden="true" />}
      <span className="focus-area-number font-editorial-mono">{area.number}</span>
      <h3 className="focus-area-title">{area.titleBefore} <span className="font-script">{area.scriptWord}</span></h3>
      <p className="focus-area-description">{area.description}</p>
      <span className="focus-area-line focus-area-line-bottom" aria-hidden="true" />
    </motion.article>
  )
}

function CertificatePreview({ certificate, onOpen, large = false }: { certificate: (typeof CERTIFICATES)[number]; onOpen: () => void; large?: boolean }) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <button type="button" className={`certificate-preview ${large ? 'certificate-preview-large' : ''}`} onClick={onOpen} aria-label={`Preview ${certificate.title} certificate`}>
      {certificate.image && !imageFailed ? (
        <>
          {!imageLoaded && <span className="certificate-image-skeleton" aria-hidden="true" />}
          <img
            className={`certificate-preview-image ${imageLoaded ? 'is-loaded' : ''}`}
            src={certificate.image}
            alt={`${certificate.title} certificate`}
            loading={large ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageFailed(true)}
          />
        </>
      ) : (
        <span className="certificate-preview-frame">
          <span className="certificate-preview-brand font-editorial-mono">{certificate.provider}</span>
          <Award aria-hidden="true" className="certificate-preview-award" />
          <span className="certificate-preview-caption">CERTIFICATE OF COMPLETION</span>
          <strong>{certificate.title}</strong>
          <span className="certificate-preview-line" />
          <small>HARITHA</small>
        </span>
      )}
      {!large && <span className="certificate-preview-hint">Click to view</span>}
    </button>
  )
}

function CertificatesSection({ reducedMotion }: { reducedMotion: boolean | null }) {
  const railRef = useRef<HTMLDivElement>(null)
  const alignedContentRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false })
  const hintPlayedRef = useRef(false)
  const railAnimation = useAnimationControls()
  const contentInView = useInView(alignedContentRef, { once: true, amount: 0.12 })
  const [centerCard, setCenterCard] = useState(0)
  const [hasScrolled, setHasScrolled] = useState(false)
  const [preview, setPreview] = useState<(typeof CERTIFICATES)[number] | null>(null)

  const updateCenter = () => {
    const rail = railRef.current
    if (!rail) return
    const maxScroll = rail.scrollWidth - rail.clientWidth
    const lastIndex = CERTIFICATES.length - 1
    const progress = maxScroll > 0 ? rail.scrollLeft / maxScroll : 0
    setCenterCard(Math.round(progress * lastIndex))
  }

  useEffect(() => {
    if (!contentInView || reducedMotion !== false || hintPlayedRef.current) return
    hintPlayedRef.current = true
    void railAnimation.start({ x: -40, transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } }).then(() =>
      railAnimation.start({ x: 0, transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } })
    )
  }, [contentInView, reducedMotion, railAnimation])

  const moveRail = (direction: number) => {
    const rail = railRef.current
    if (!rail) return
    if ((direction < 0 && centerCard === 0) || (direction > 0 && centerCard === CERTIFICATES.length - 1)) return
    const maxScroll = rail.scrollWidth - rail.clientWidth
    const lastIndex = CERTIFICATES.length - 1
    const step = lastIndex > 0 ? maxScroll / lastIndex : 0
    rail.scrollTo({ left: Math.max(0, Math.min(maxScroll, rail.scrollLeft + direction * step)), behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const progress = CERTIFICATES.length > 1 ? (centerCard / (CERTIFICATES.length - 1)) * 100 : 100

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setPreview(null) }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <SectionFrame id="certificates" label="05 / CERTIFICATES" backgroundWord="CERTIFIED" className="certificates-section z-10" contentClassName="pt-2 sm:pt-4">
        <div ref={alignedContentRef} className="certificates-aligned-content mx-auto w-full max-w-[1160px]">
        <div className="mb-20 flex flex-col gap-5 sm:mb-24 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="certificates-title" className="text-5xl font-semibold leading-[.98] tracking-[-.065em] text-[#171717] sm:text-7xl">
            Always <span className="font-script font-bold tracking-normal text-[#999890]">learning</span>
          </h2>
        </div>
        <motion.div
          className={`certificate-rail-wrap ${hasScrolled ? 'has-scrolled' : ''}`}
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
        <motion.div
          ref={railRef}
          className="certificate-rail"
          animate={railAnimation}
          role="region"
          aria-label="Certificates carousel"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') { event.preventDefault(); moveRail(-1) }
            if (event.key === 'ArrowRight') { event.preventDefault(); moveRail(1) }
          }}
          onScroll={() => { setHasScrolled((railRef.current?.scrollLeft ?? 0) > 2); updateCenter() }}
          onPointerDown={(event) => {
            if (event.button !== 0) return
            dragRef.current = { active: true, startX: event.clientX, startScroll: railRef.current?.scrollLeft ?? 0, moved: false }
            railRef.current?.classList.add('is-dragging')
          }}
          onPointerMove={(event) => {
            if (!dragRef.current.active || !railRef.current) return
            const delta = event.clientX - dragRef.current.startX
            if (Math.abs(delta) > 4) dragRef.current.moved = true
            railRef.current.scrollLeft = dragRef.current.startScroll - delta
          }}
          onPointerUp={() => { dragRef.current.active = false; railRef.current?.classList.remove('is-dragging') }}
          onPointerCancel={() => { dragRef.current.active = false; railRef.current?.classList.remove('is-dragging') }}
          onPointerLeave={() => { dragRef.current.active = false; railRef.current?.classList.remove('is-dragging') }}
        >
          {CERTIFICATES.map((certificate, index) => (
            <motion.article
              key={certificate.title}
              data-certificate-index={index}
              className={`certificate-feature-card ${centerCard === index ? 'is-centered' : ''}`}
              whileHover={reducedMotion ? undefined : { rotateX: 1.2, rotateY: -1.5, y: -4 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'center center' }}
            >
              <span className="certificate-feature-number font-portfolio" aria-hidden="true">0{index + 1}</span>
              <div className="certificate-feature-provider font-editorial-mono"><span>{certificate.provider}</span><span className="certificate-seal"><Award aria-hidden="true" /></span></div>
              <span className="certificate-preview-wrap" onClickCapture={(event) => { if (dragRef.current.moved) { event.preventDefault(); event.stopPropagation() } dragRef.current.moved = false }}>
                <CertificatePreview certificate={certificate} onOpen={() => setPreview(certificate)} />
              </span>
              <div className="certificate-feature-copy">
                <h3>{certificate.title}</h3>
                <p>{certificate.note}</p>
                {certificate.date && <time>{certificate.date}</time>}
              </div>
              <a className="certificate-view-button" href={certificate.link} target="_blank" rel="noreferrer">
                View Certificate <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </motion.article>
          ))}
          <span className="certificate-rail-end-spacer" aria-hidden="true" />
        </motion.div>
        </motion.div>
        <div className="certificate-carousel-footer">
          <div className="certificate-carousel-progress" aria-label={`Certificate ${centerCard + 1} of ${CERTIFICATES.length}`}>
            <span className="certificate-carousel-count font-editorial-mono">{String(centerCard + 1).padStart(2, '0')} / {String(CERTIFICATES.length).padStart(2, '0')}</span>
            <span className="certificate-progress-track" aria-hidden="true"><span style={{ width: `${progress}%` }} /></span>
          </div>
          <div className="flex items-center gap-2" aria-label="Certificate carousel controls">
            <button type="button" className="certificate-nav-button" onClick={() => moveRail(-1)} disabled={centerCard === 0} aria-label="Previous certificate"><ArrowLeft className="h-4 w-4" /></button>
            <button type="button" className="certificate-nav-button certificate-nav-next" onClick={() => moveRail(1)} disabled={centerCard === CERTIFICATES.length - 1} aria-label="Next certificate"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
        <p className="certificate-swipe-hint font-editorial-mono">DRAG OR SWIPE TO EXPLORE</p>
        </div>
      </SectionFrame>
      <AnimatePresence>
        {preview && (
          <motion.div className="certificate-lightbox" role="dialog" aria-modal="true" aria-label={`${preview.title} certificate preview`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPreview(null)}>
            <motion.div className="certificate-lightbox-content" initial={reducedMotion ? false : { scale: 0.88, y: 18 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 10 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} onClick={(event) => event.stopPropagation()}>
              <button type="button" className="certificate-lightbox-close" onClick={() => setPreview(null)} aria-label="Close certificate preview"><X className="h-5 w-5" /></button>
              <CertificatePreview certificate={preview} onOpen={() => undefined} large />
              <div className="certificate-lightbox-caption"><span className="font-editorial-mono">{preview.provider}</span><h3>{preview.title}</h3><p>{preview.note}{preview.date && ` · ${preview.date}`}</p><small>Use “View Certificate” to open the original PDF.</small></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function App() {
  const heroRef = useRef<HTMLElement>(null)
  const bgScriptRef = useRef<SVGSVGElement>(null)
  const portfolioRef = useRef<HTMLDivElement>(null)
  const myScriptRef = useRef<SVGSVGElement>(null)
  const portraitWrapRef = useRef<HTMLDivElement>(null)
  const identityRef = useRef<HTMLDivElement>(null)
  const scrollRootRef = useRef<HTMLDivElement>(null)

  const mouseRef = useRef({ x: 0, y: 0 })
  const [portraitSrc, setPortraitSrc] = useState<string | null>(INITIAL_PORTRAIT)
  const [contactCopied, setContactCopied] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({})
  const [contactFormStatus, setContactFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [contactHoneypot, setContactHoneypot] = useState('')
  const [activeSection, setActiveSection] = useState('top')
  const [selectedProject, setSelectedProject] = useState<SelectedProject | null>(null)
  const reducedMotion = useReducedMotion()

  const scrollToSection = (id: string) => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' })
  }

  const submitContactForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const errors: Record<string, string> = {}
    if (!contactForm.name.trim()) errors.name = 'Please add your name.'
    if (!contactForm.email.trim()) errors.email = 'Please add your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim())) errors.email = 'Please enter a valid email address.'
    if (!contactForm.message.trim()) errors.message = 'Please write a short message.'
    setContactErrors(errors)
    if (Object.keys(errors).length) return
    if (contactHoneypot) return

    setContactFormStatus('sending')
    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: contactForm.name.trim(), email: contactForm.email.trim(), message: contactForm.message.trim(), _gotcha: contactHoneypot, _subject: 'New message from my portfolio' }),
      })
      if (!response.ok) throw new Error('Contact form submission failed')
      setContactForm({ name: '', email: '', message: '' })
      setContactFormStatus('success')
    } catch {
      setContactFormStatus('error')
    }
  }

  useEffect(() => {
    if (contactFormStatus !== 'success') return
    const timeout = window.setTimeout(() => setContactFormStatus('idle'), 4000)
    return () => window.clearTimeout(timeout)
  }, [contactFormStatus])

  useEffect(() => {
    const root = scrollRootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    root.classList.add('scroll-motion-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting && entry.intersectionRatio >= 0.22)
      })
    }, { threshold: [0, 0.22] })

    root.querySelectorAll<HTMLElement>('.portfolio-section').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const root = scrollRootRef.current
    if (!root || !('IntersectionObserver' in window)) return

    const visibility = new Map<string, number>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visibility.set((entry.target as HTMLElement).id, entry.isIntersecting ? entry.intersectionRatio : 0))
      const current = [...visibility.entries()].filter(([, ratio]) => ratio > 0).sort((a, b) => b[1] - a[1])[0]
      if (current) setActiveSection(current[0])
    }, { threshold: [0, 0.15, 0.3, 0.5, 0.7], rootMargin: '-12% 0px -24% 0px' })

    root.querySelectorAll<HTMLElement>('#top, .portfolio-section, .section-frame').forEach((section) => {
      visibility.set(section.id, 0)
      observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!selectedProject) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('.project-image-lightbox')) setSelectedProject(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selectedProject])

  // GSAP editorial entrance animations + SVG stroke draw + portrait mask reveal
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      const prepStroke = (svg: SVGSVGElement | null, selector: string) => {
        if (!svg) return [] as SVGPathElement[]
        const paths = Array.from(svg.querySelectorAll<SVGPathElement>(selector))
        paths.forEach((p) => {
          const len = p.getTotalLength()
          gsap.set(p, {
            strokeDasharray: len + 4,
            strokeDashoffset: len + 4,
            opacity: 1,
          })
        })
        return paths
      }

      const bgStrokes = prepStroke(bgScriptRef.current, '.bg-script-stroke')
      const myStrokes = prepStroke(myScriptRef.current, '.my-script-stroke')

      // 1. Staggered letter reveal for oversized outlined PORTFOLIO
      const letters = portfolioRef.current?.querySelectorAll('.portfolio-letter') ?? []
      gsap.set(letters, { y: 40, opacity: 0 })
      tl.to(letters, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.04,
        ease: 'power4.out',
      })

      // 2. Oversized light-grey handwritten Haritha script draw
      if (bgStrokes.length) {
        tl.to(
          bgStrokes,
          {
            strokeDashoffset: 0,
            duration: 1.15,
            stagger: 0.12,
            ease: 'power2.inOut',
          },
          0.16
        )
      }

      // 3. Top-left black handwritten "My" stroke draw
      if (myStrokes.length) {
        tl.to(
          myStrokes,
          {
            strokeDashoffset: 0,
            duration: 0.8,
            stagger: 0.11,
            ease: 'power2.out',
          },
          0.38
        )
      }

      // 4. Portrait upward mask reveal in front of typography
      const portraitMask = portraitWrapRef.current?.querySelector('.portrait-reveal-mask')
      if (portraitMask) {
        gsap.set(portraitMask, {
          clipPath: 'inset(100% 0% 0% 0%)',
          scale: 1.04,
          opacity: 0.88,
        })
        tl.to(
          portraitMask,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
          },
          0.42
        )
      }

      // 5. HARITHA name, intro & CTAs entrance
      if (identityRef.current) {
        gsap.set(identityRef.current, { y: 20, opacity: 0 })
        tl.to(
          identityRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
          },
          0.62
        )
      }

      // 6. Subtle organic drift on background handwritten lettering
      if (bgScriptRef.current) {
        gsap.to(bgScriptRef.current, {
          y: -5,
          rotation: -0.3,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    }, heroRef)

    return () => ctx.revert()
  }, [])

  // Pointer-driven 3D tilt + multi-layer parallax on desktop
  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isFinePointer) return

    const bgToX = bgScriptRef.current
      ? gsap.quickTo(bgScriptRef.current, 'x', { duration: 0.9, ease: 'power3.out' })
      : null
    const bgToY = bgScriptRef.current
      ? gsap.quickTo(bgScriptRef.current, 'y', { duration: 0.9, ease: 'power3.out' })
      : null

    const portToX = portfolioRef.current
      ? gsap.quickTo(portfolioRef.current, 'x', { duration: 0.8, ease: 'power3.out' })
      : null
    const portToY = portfolioRef.current
      ? gsap.quickTo(portfolioRef.current, 'y', { duration: 0.8, ease: 'power3.out' })
      : null

    const myToX = myScriptRef.current
      ? gsap.quickTo(myScriptRef.current, 'x', { duration: 0.7, ease: 'power3.out' })
      : null
    const myToY = myScriptRef.current
      ? gsap.quickTo(myScriptRef.current, 'y', { duration: 0.7, ease: 'power3.out' })
      : null

    const portraitToX = portraitWrapRef.current
      ? gsap.quickTo(portraitWrapRef.current, 'x', { duration: 0.65, ease: 'power3.out' })
      : null
    const portraitToY = portraitWrapRef.current
      ? gsap.quickTo(portraitWrapRef.current, 'y', { duration: 0.65, ease: 'power3.out' })
      : null
    const portraitToRx = portraitWrapRef.current
      ? gsap.quickTo(portraitWrapRef.current, 'rotationX', { duration: 0.75, ease: 'power3.out' })
      : null
    const portraitToRy = portraitWrapRef.current
      ? gsap.quickTo(portraitWrapRef.current, 'rotationY', { duration: 0.75, ease: 'power3.out' })
      : null

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      mouseRef.current = { x: nx, y: ny }

      bgToX?.(-nx * 14)
      bgToY?.(-ny * 9)

      portToX?.(-nx * 8)
      portToY?.(-ny * 5)

      myToX?.(nx * 9)
      myToY?.(ny * 6)

      portraitToX?.(nx * 14)
      portraitToY?.(ny * 8)
      portraitToRx?.(-ny * 3)
      portraitToRy?.(nx * 4)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  return (
    <div ref={scrollRootRef} className="relative w-full overflow-x-clip bg-[#F5F5F2] text-[#171717]">
      <CustomCursor />
      <ScrollProgress />

      {/* Subtle Three.js spatial depth layer */}
      <DepthCanvas mouseRef={mouseRef} />

      <TopNav activeSection={activeSection} onExploreWork={() => scrollToSection('projects')} onGetInTouch={() => scrollToSection('contact')} onNavigateSection={scrollToSection} />

      {/* Editorial Hero Stage */}
      <main
        id="top"
        ref={heroRef}
        className="relative z-10 flex min-h-[100svh] w-full items-center justify-center pt-14"
        style={{ perspective: '1200px' }}
      >
        <div className="relative flex min-h-[calc(100svh-3.5rem)] w-full max-w-[1440px] flex-col justify-between px-4 py-6 sm:block sm:h-[min(90svh,780px)] sm:px-0 sm:py-0">
          {/* Layer 1 (z-10): Oversized light-grey handwritten script sweeping behind */}
          <div className="pointer-events-none absolute top-[25%] left-[2%] z-10 w-[82%] -rotate-[3deg] opacity-90 sm:top-[28%] sm:left-[5%] sm:w-[70%] lg:top-[28%] lg:left-[5%] lg:w-[58%] lg:max-w-[820px] lg:-rotate-[2.5deg]">
            <BackgroundScript ref={bgScriptRef} />
          </div>

          {/* Layer 2 (z-20): Huge thin outlined PORTFOLIO typography behind portrait */}
          <div className="pointer-events-none absolute top-[10%] left-[4%] z-20 w-[92%] sm:top-[12%] sm:left-[6.5%] sm:w-[86%] lg:top-[13%] lg:left-[9.5%] lg:w-[80%] lg:max-w-[1140px]">
            <OutlinedPortfolio ref={portfolioRef} />
          </div>

          {/* Layer 3 (z-30): Handwritten "My" personal mark near top-left overlapping PORTFOLIO */}
          <div className="pointer-events-none absolute top-[5.5%] left-[5%] z-30 w-[30%] min-w-[105px] max-w-[155px] sm:top-[6.5%] sm:left-[6.5%] sm:w-[21%] sm:max-w-[195px] lg:top-[5%] lg:left-[9.5%] lg:w-[16.5%] lg:max-w-[240px]">
            <HandwrittenMy ref={myScriptRef} />
          </div>

          {/* Layer 4 (z-[35]): Creatively positioned real B&W portrait overlapping PORTFOLIO */}
          <div
            className="
              relative z-[35] mx-auto mt-8 w-[62%] max-w-[280px]
              sm:absolute sm:bottom-[2%] sm:left-[66%] sm:mt-0 sm:w-[31%] sm:max-w-[350px] sm:mx-0
              lg:bottom-0 lg:left-[65%] lg:w-[30%] lg:max-w-[420px] lg:min-w-[280px]
            "
            style={{ transformStyle: 'preserve-3d' }}
          >
            <PortraitLayer
              ref={portraitWrapRef}
              portraitSrc={portraitSrc}
              onUploadPortrait={(dataUrl) => setPortraitSrc(dataUrl)}
            />
          </div>

          {/* Layer 5 (z-40): Balanced HARITHA identity block + short intro + 2 clear CTAs */}
          <div
            ref={identityRef}
            className="
              relative z-40 mt-2 flex flex-col items-start px-1 pb-2
              sm:absolute sm:bottom-[4%] sm:left-[6.5%] sm:mt-0 sm:max-w-[440px] sm:px-0 sm:pb-0
              lg:bottom-[4%] lg:left-[9.5%] lg:max-w-[490px]
            "
          >
            <span className="font-editorial-mono mb-2 inline-flex items-center gap-2 text-[10px] tracking-[0.16em] text-[#777777] uppercase">
              <span className="inline-block h-[1px] w-5 bg-[#878786]" aria-hidden="true" />
              Creative Developer
            </span>

            <h2 className="whitespace-nowrap text-[clamp(2.8rem,7.2vw,6.3rem)] leading-[0.94] font-extrabold tracking-[-0.055em] text-[#171717] uppercase">
              Haritha
            </h2>

            <p className="mt-2.5 text-[13.5px] leading-relaxed font-medium tracking-[-0.01em] text-[#777777] sm:text-[15px]">
              Computer Science Student &amp; Developer
            </p>

            {/* Two clear monochrome CTA buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                onClick={() => scrollToSection('projects')}
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[12px] font-medium tracking-[0.02em] text-[#F5F5F2] shadow-[0_10px_24px_rgba(23,23,23,0.14)] transition-colors hover:bg-[#2B2B2B]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToSection('contact')}
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/25 bg-[#F5F5F2]/80 px-5 py-2.5 text-[12px] font-medium tracking-[0.02em] text-[#171717] backdrop-blur-sm transition-colors hover:border-[#171717] hover:bg-white"
              >
                <><Mail className="h-3.5 w-3.5 text-[#777777]" /><span>Get In Touch</span></>
              </motion.button>
            </div>
          </div>

          {/* Subtle bottom-right supporting metadata */}
          <div className="pointer-events-none absolute right-[6%] bottom-[8%] z-30 hidden text-right lg:block">
            <p className="font-editorial-mono text-[10px] tracking-[0.14em] text-[#777777] uppercase">
              Full-Stack · Problem Solving
            </p>
            <p className="font-editorial-mono mt-1 text-[10px] tracking-[0.14em] text-[#878786] uppercase">
              Open for Internships &amp; Projects
            </p>
          </div>
        </div>
      </main>

      <SectionFrame id="about" label="02 / ABOUT" backgroundWord="ABOUT" className="z-10" contentClassName="pt-2 sm:pt-4">
        <h2 className="mb-12 text-4xl font-semibold leading-[1.02] tracking-[-.065em] text-[#171717] sm:mb-16 sm:text-6xl">
          A little about <span className="font-script font-bold tracking-normal text-[#9b9a94]">me</span>
        </h2>

        <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -38 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.22 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="text-[clamp(2.5rem,5.4vw,5.1rem)] font-semibold leading-[.99] tracking-[-.065em] text-[#171717]">
              I turn ideas into <span className="font-script font-bold tracking-normal text-[#898881]">working</span> products.
            </p>
            <p className="font-editorial-mono mt-7 text-[10px] tracking-[.16em] text-[#777] uppercase">— Computer Science Student</p>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 38 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.22 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="space-y-4 text-[15px] leading-7 text-[#686863] sm:text-base sm:leading-8">
              <p>I&apos;m Haritha, a Computer Science student who enjoys making thoughtful ideas useful and easy to understand. I like building clear, practical digital experiences.</p>
              <p>I learn by exploring, trying things hands-on, and improving step by step. I&apos;m curious about how things work and enjoy finding a simple way through a challenge.</p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                ['What I Enjoy', 'Creating meaningful solutions', 'Turning creative ideas into useful digital experiences.'],
                ['How I Work', 'Explore, build, improve', 'Learning hands-on, solving problems, and growing with every project.'],
                ['What I Value', 'Simplicity with purpose', 'Thoughtful design, practical thinking, and work that makes a difference.'],
              ].map(([label, title, description], index) => (
                <motion.article
                  key={label}
                  initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.22 }}
                  transition={{ duration: 0.55, delay: reducedMotion ? 0 : 0.18 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  className="about-focus-card min-h-[108px] rounded-2xl border border-[#D8D8D3] bg-white/85 p-4 shadow-[0_8px_28px_rgba(25,25,20,0.04)]"
                >
                  <p className="font-editorial-mono text-[9px] tracking-[.12em] text-[#777] uppercase">{label}</p>
                  <h3 className="mt-2 text-sm font-semibold leading-5 text-[#242423]">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-[#686863]">{description}</p>
                </motion.article>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <motion.a
                href="/Haritha-Resume.pdf"
                download="Haritha-Resume.pdf"
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#333]"
              >
                Download Resume <ArrowDownToLine className="h-3.5 w-3.5" />
              </motion.a>
              <motion.button
                type="button"
                onClick={() => scrollToSection('contact')}
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#D8D8D3] bg-white px-5 py-3 text-xs font-medium text-[#171717] transition-colors hover:border-[#171717]"
              >
                Get In Touch <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </SectionFrame>

      <SectionFrame id="projects" label="03 / SELECTED WORK" backgroundWord="PROJECTS" className="z-10" contentClassName="pt-2 sm:pt-4">
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="projects-title" className="max-w-3xl text-5xl font-semibold leading-[.98] tracking-[-.065em] text-[#171717] sm:text-7xl">
            Things I&apos;ve <span className="font-script font-bold tracking-normal text-[#999890]">built</span>
          </h2>
          <p className="font-editorial-mono max-w-xs text-[9px] leading-5 tracking-[.12em] text-[#777] uppercase">A selection of work shaped by curiosity and care.</p>
        </div>
        <div className="grid gap-5 sm:gap-7">
          {SELECTED_WORK.map((project, index) => (
            <ProjectShowcaseCard key={project.index} project={project} index={index} reducedMotion={reducedMotion} onOpen={setSelectedProject} />
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="skills" label="04 / SKILLS" backgroundWord="SKILLS" className="skills-section z-10" contentClassName="pt-2 sm:pt-4">
        <div className="skills-aligned-content mx-auto w-full max-w-[1160px]">
        <div className="mb-12 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="skills-title" className="text-5xl font-semibold leading-[.98] tracking-[-.065em] text-[#171717] sm:text-7xl">
            What I <span className="font-script font-bold tracking-normal text-[#999890]">work</span> with
          </h2>
          <p className="font-editorial-mono max-w-xs text-[9px] leading-5 tracking-[.12em] text-[#777] uppercase">A growing toolkit for turning ideas into useful things.</p>
        </div>

        <div className="skills-category-grid" aria-label="Skill categories">
          {SKILL_GROUPS.map((group, groupIndex) => (
            <motion.article
              key={group.title}
              className="skills-category-card"
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.22 }}
              transition={{ duration: 0.62, delay: reducedMotion ? 0 : groupIndex * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="skills-category-title font-editorial-mono">{group.title}</h3>
              <div className="skills-category-rule" aria-hidden="true" />
              <ul className="skills-category-pills">
                {group.skills.map((skill, skillIndex) => {
                  const SkillIcon = skill.icon
                  return (
                    <motion.li
                      key={skill.name}
                      className="skill-pill"
                      initial={reducedMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
                      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: false, amount: 0.22 }}
                      transition={{ duration: 0.35, delay: reducedMotion ? 0 : groupIndex * 0.09 + skillIndex * 0.045, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {SkillIcon ? <SkillIcon className="skill-pill-logo" aria-hidden="true" /> : <span className="skill-pill-fallback" aria-hidden="true">·</span>}
                      <span>{skill.name}</span>
                    </motion.li>
                  )
                })}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-20">
          <p className="focus-area-label font-editorial-mono mb-3 text-[9px] tracking-[.16em] text-[#85857f] uppercase">What I focus on</p>
          <div className="focus-area-list">
            {FOCUS_AREAS.map((area, index) => (
              <FocusAreaRow key={area.number} area={area} index={index} reducedMotion={reducedMotion} />
            ))}
          </div>
        </div>
        </div>
      </SectionFrame>

      <CertificatesSection reducedMotion={reducedMotion} />

      <SectionFrame id="contact" label="06 / CONTACT" backgroundWord="HELLO" className="contact-panel z-10" contentClassName="pt-3 sm:pt-6">
        <div className="contact-layout mx-auto w-full max-w-[1160px]">
          <motion.div
            className="contact-left-column"
            initial={reducedMotion ? false : { opacity: 0, x: -28 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.22 }}
            transition={{ duration: .68, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.h2 id="contact-title" className="contact-title font-semibold leading-[.98] tracking-[-.065em]" initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.22 }} transition={{ duration: .62, delay: reducedMotion ? 0 : .06 }}>
              <span className="contact-title-script font-script">Contact</span> Me
            </motion.h2>
            <p className="contact-copy">I&apos;m open to internships and job opportunities. Send me a message and I&apos;ll reply soon.</p>

            <div className="contact-email-row">
              <a className="contact-email-link" href={`mailto:${CONTACT_DETAILS.email}`}>{CONTACT_DETAILS.email}</a>
              <button type="button" className="contact-copy-button" aria-label={contactCopied ? 'Email copied' : 'Copy email address'} onClick={async () => {
                try { await navigator.clipboard.writeText(CONTACT_DETAILS.email); setContactCopied(true); window.setTimeout(() => setContactCopied(false), 2000) } catch { setContactCopied(false) }
              }}>{contactCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}</button>
              <span className="contact-copy-status" aria-live="polite">{contactCopied ? 'Copied!' : ''}</span>
            </div>

            <dl className="contact-facts">
              <div><dt>Phone</dt><dd><a href={`tel:${CONTACT_DETAILS.phone}`}>{CONTACT_DETAILS.phone}</a></dd></div>
            </dl>

            <div className="contact-social-row" aria-label="Social links">
              <a href={CONTACT_DETAILS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github className="h-4 w-4" /></a>
              <a href={CONTACT_DETAILS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
              <a href={`mailto:${CONTACT_DETAILS.email}`} aria-label="Email"><Mail className="h-4 w-4" /></a>
            </div>
            <a className="contact-resume-button" href={CONTACT_DETAILS.resume} download="Haritha_Resume.pdf"><ArrowDownToLine className="h-4 w-4" />Download Resume</a>
          </motion.div>

          <motion.form
            className="contact-form-card"
            onSubmit={submitContactForm}
            noValidate
            initial={reducedMotion ? false : { opacity: 0, x: 28 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.22 }}
            transition={{ duration: .68, delay: reducedMotion ? 0 : .12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-form-heading"><span className="font-editorial-mono">SEND A MESSAGE</span><p>I&apos;ll get back to you soon.</p></div>
            <label className={`contact-field ${contactErrors.name ? 'has-error' : ''}`}>
              <span>Name</span><input name="name" type="text" autoComplete="name" value={contactForm.name} onChange={(event) => { setContactForm((current) => ({ ...current, name: event.target.value })); setContactErrors((current) => ({ ...current, name: '' })) }} placeholder="Your name" aria-invalid={Boolean(contactErrors.name)} />
              {contactErrors.name && <small className="contact-field-error">{contactErrors.name}</small>}
            </label>
            <label className={`contact-field ${contactErrors.email ? 'has-error' : ''}`}>
              <span>Email</span><input name="email" type="email" autoComplete="email" value={contactForm.email} onChange={(event) => { setContactForm((current) => ({ ...current, email: event.target.value })); setContactErrors((current) => ({ ...current, email: '' })) }} placeholder="you@example.com" aria-invalid={Boolean(contactErrors.email)} />
              {contactErrors.email && <small className="contact-field-error">{contactErrors.email}</small>}
            </label>
            <label className={`contact-field contact-field-message ${contactErrors.message ? 'has-error' : ''}`}>
              <span>Message</span><textarea name="message" rows={4} value={contactForm.message} onChange={(event) => { setContactForm((current) => ({ ...current, message: event.target.value })); setContactErrors((current) => ({ ...current, message: '' })) }} placeholder="Tell me a little about what you have in mind" aria-invalid={Boolean(contactErrors.message)} />
              {contactErrors.message && <small className="contact-field-error">{contactErrors.message}</small>}
            </label>
            <div className="contact-honeypot" aria-hidden="true"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={contactHoneypot} onChange={(event) => setContactHoneypot(event.target.value)} /></label></div>
            <div className="contact-form-submit-row">
              <button type="submit" className="contact-submit-button" disabled={contactFormStatus === 'sending'}>
                {contactFormStatus === 'sending' ? <><LoaderCircle className="h-4 w-4 animate-spin" />Sending...</> : contactFormStatus === 'success' ? <><Check className="h-4 w-4" />Message sent</> : <>Send Message <Send className="h-3.5 w-3.5" /></>}
              </button>
              <span className="contact-form-message" aria-live="polite">{contactFormStatus === 'success' ? 'Thank you — your message is on its way.' : contactFormStatus === 'error' ? <>Something went wrong. Please <a href={`mailto:${CONTACT_DETAILS.email}`}>email me directly</a>.</> : ''}</span>
            </div>
          </motion.form>
        </div>
        <footer className="contact-footer mx-auto w-full max-w-[1160px]">
          <a href="#top" onClick={(event) => { event.preventDefault(); scrollToSection('top') }} className="contact-footer-logo font-script">Haritha.</a>
          <span className="font-editorial-mono">© 2026 HARITHA · COMPUTER SCIENCE STUDENT</span>
          <a href="#top" className="contact-back-top" onClick={(event) => { event.preventDefault(); scrollToSection('top') }}>Back to top ↑</a>
        </footer>
      </SectionFrame>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[80] bg-[#171717]/35 backdrop-blur-sm"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-detail-title"
              tabIndex={-1}
              className="project-detail-panel fixed inset-0 overflow-y-auto bg-[var(--bg-canvas)] text-[#171717]"
              initial={reducedMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={reducedMotion ? undefined : { x: '100%' }}
              transition={{ duration: reducedMotion ? 0 : 0.58, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-6 sm:px-10 sm:pt-10 lg:px-[10%]">
                <div className="flex items-center justify-between border-b border-[#D8D8D3] pb-5">
                  <p className="font-editorial-mono text-[10px] tracking-[.16em] text-[#777] uppercase">Project detail / {selectedProject.index}</p>
                  <button type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details" className="grid h-11 w-11 place-items-center rounded-full border border-[#D8D8D3] bg-white transition-colors hover:bg-[#e9e9e4]"><X className="h-4 w-4" /></button>
                </div>
                <div className="grid gap-10 py-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16 lg:py-16">
                  <div>
                    <p className="font-editorial-mono text-[10px] tracking-[.16em] text-[#85857f] uppercase">Selected work · {selectedProject.index}</p>
                    <h2 id="project-detail-title" className="mt-4 text-5xl font-semibold leading-[.98] tracking-[-.065em] sm:text-7xl">{selectedProject.title}</h2>
                    {('detailDescription' in selectedProject ? selectedProject.detailDescription : [selectedProject.summary]).map((paragraph, index) => <p className="mt-6 max-w-xl text-base leading-7 text-[#686863]" key={index}>{paragraph}</p>)}
                    <h3 className="font-editorial-mono mt-10 text-[10px] tracking-[.15em] text-[#777] uppercase">Features</h3>
                    <ul className="mt-4 grid gap-3">
                      {selectedProject.features.map((feature) => <li className="flex items-start gap-3 text-sm leading-6 text-[#3d3d39]" key={feature}><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#777]" />{feature}</li>)}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-2">{selectedProject.stack.map((tech) => <span className="project-detail-tag" key={tech}>{tech}</span>)}</div>
                    <div className="mt-9 flex flex-wrap gap-3">
                      <a href={selectedProject.liveDemo || '#'} onClick={(event) => { if (!selectedProject.liveDemo) event.preventDefault() }} aria-disabled={!selectedProject.liveDemo} className="project-pill project-pill-dark">Live Demo <ArrowUpRight className="h-3.5 w-3.5" /></a>
                      <a href={selectedProject.github} target="_blank" rel="noreferrer" className="project-pill project-pill-light">GitHub <ArrowUpRight className="h-3.5 w-3.5" /></a>
                    </div>
                  </div>
                  <ProjectDetailGallery key={selectedProject.index} project={selectedProject} reducedMotion={reducedMotion} />
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

export default App
