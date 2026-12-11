import { forwardRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

interface TopNavProps {
  onExploreWork?: () => void
  onGetInTouch?: () => void
  onNavigateSection?: (id: string) => void
  activeSection?: string
}

export const TopNav = forwardRef<HTMLElement, TopNavProps>(function TopNav(
  { onExploreWork, onGetInTouch, onNavigateSection, activeSection = 'top' },
  ref
) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleWorkClick = () => {
    setMenuOpen(false)
    onExploreWork?.()
  }

  const handleContactClick = () => {
    setMenuOpen(false)
    if (onNavigateSection) onNavigateSection('contact')
    else onGetInTouch?.()
  }

  const activeDot = (id: string) => (
    <span
      aria-hidden="true"
      className={`absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#171717] transition-all duration-300 ${activeSection === id ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
    />
  )

  return (
    <motion.header
      ref={ref}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 right-0 left-0 z-50 h-14 border-b border-[#D8D8D3]/75 bg-[#F5F5F2]/85 backdrop-blur-md"
      data-contact-mode={activeSection === 'contact'}
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-4 sm:px-7 lg:px-10">
        {/* Left: Handwritten personal signature mark + subtle role tag */}
        <a href="#top" className="group flex items-baseline gap-2.5 text-[#171717]">
          <span className="font-script text-[26px] leading-none font-bold tracking-[-0.02em] text-[#171717] transition-opacity group-hover:opacity-75">
            Haritha.
          </span>
          <span className="font-editorial-mono hidden text-[10px] tracking-[0.14em] text-[#777777] uppercase sm:inline-block">
            Portfolio &rsquo;26
          </span>
        </a>

        {/* Center/Right: Minimal editorial links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          <a aria-current={activeSection === 'about' ? 'page' : undefined} href="#about" onClick={(e) => { e.preventDefault(); onNavigateSection?.('about') }} className={`relative font-editorial-mono text-[11px] tracking-[0.1em] uppercase transition-colors hover:text-[#171717] ${activeSection === 'about' ? 'text-[#171717]' : 'text-[#777777]'}`}>About{activeDot('about')}</a>
          <button
            type="button"
            onClick={handleWorkClick}
            aria-current={activeSection === 'projects' ? 'page' : undefined}
            className={`relative font-editorial-mono text-[11px] tracking-[0.1em] uppercase transition-colors hover:text-[#171717] ${activeSection === 'projects' ? 'text-[#171717]' : 'text-[#777777]'}`}
          >
            Projects{activeDot('projects')}
          </button>
          <a aria-current={activeSection === 'skills' ? 'page' : undefined} href="#skills" onClick={(e) => { e.preventDefault(); onNavigateSection?.('skills') }} className={`relative font-editorial-mono text-[11px] tracking-[0.1em] uppercase transition-colors hover:text-[#171717] ${activeSection === 'skills' ? 'text-[#171717]' : 'text-[#777777]'}`}>Skills{activeDot('skills')}</a>
          <a aria-current={activeSection === 'certificates' ? 'page' : undefined} href="#certificates" onClick={(e) => { e.preventDefault(); onNavigateSection?.('certificates') }} className={`relative font-editorial-mono text-[11px] tracking-[0.1em] uppercase transition-colors hover:text-[#171717] ${activeSection === 'certificates' ? 'text-[#171717]' : 'text-[#777777]'}`}>Certificates{activeDot('certificates')}</a>
          <button
            type="button"
            onClick={handleContactClick}
            aria-current={activeSection === 'contact' ? 'page' : undefined}
            className={`relative font-editorial-mono text-[11px] tracking-[0.1em] uppercase transition-colors hover:text-[#171717] ${activeSection === 'contact' ? 'text-[#171717]' : 'text-[#777777]'}`}
          >
            Contact{activeDot('contact')}
          </button>
          <span className="h-3.5 w-[1px] bg-[#D8D8D3]" aria-hidden="true" />
          <span className="font-editorial-mono flex items-center gap-1.5 text-[10.5px] tracking-[0.08em] text-[#171717] uppercase">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#171717]" />
            Available
          </span>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D8D3] text-[#171717] transition-colors hover:bg-[#E9E9E4] lg:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[#D8D8D3] bg-[#F5F5F2]/95 px-5 py-4 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-3">
              <a aria-current={activeSection === 'about' ? 'page' : undefined} href="#about" onClick={(e) => { e.preventDefault(); setMenuOpen(false); onNavigateSection?.('about') }} className={`font-editorial-mono text-[11.5px] tracking-[0.1em] uppercase ${activeSection === 'about' ? 'font-bold text-[#171717]' : 'text-[#777777]'}`}>About</a>
              <button
                type="button"
                onClick={handleWorkClick}
                aria-current={activeSection === 'projects' ? 'page' : undefined}
                className={`font-editorial-mono text-left text-[11.5px] tracking-[0.1em] uppercase ${activeSection === 'projects' ? 'font-bold text-[#171717]' : 'text-[#777777]'}`}
              >
                Projects
              </button>
              <a aria-current={activeSection === 'skills' ? 'page' : undefined} href="#skills" onClick={(e) => { e.preventDefault(); setMenuOpen(false); onNavigateSection?.('skills') }} className={`font-editorial-mono text-[11.5px] tracking-[0.1em] uppercase ${activeSection === 'skills' ? 'font-bold text-[#171717]' : 'text-[#777777]'}`}>Skills</a>
              <a aria-current={activeSection === 'certificates' ? 'page' : undefined} href="#certificates" onClick={(e) => { e.preventDefault(); setMenuOpen(false); onNavigateSection?.('certificates') }} className={`font-editorial-mono text-[11.5px] tracking-[0.1em] uppercase ${activeSection === 'certificates' ? 'font-bold text-[#171717]' : 'text-[#777777]'}`}>Certificates</a>
              <button
                type="button"
                onClick={handleContactClick}
                aria-current={activeSection === 'contact' ? 'page' : undefined}
                className={`font-editorial-mono text-left text-[11.5px] tracking-[0.1em] uppercase ${activeSection === 'contact' ? 'font-bold text-[#171717]' : 'text-[#777777]'}`}
              >
                Contact
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
})
