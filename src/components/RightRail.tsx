import { motion } from 'framer-motion'
import { Briefcase, FolderOpen, Share2, Bookmark, Plus } from 'lucide-react'

interface RightRailProps {
  portraitSrc: string | null
  onQuickContact: () => void
}

const RAIL_ITEMS = [
  { id: 'work', label: 'Work', icon: Briefcase },
  { id: 'tools', label: 'Tools', icon: FolderOpen },
  { id: 'share', label: 'Share', icon: Share2 },
  { id: 'save', label: 'Save', icon: Bookmark },
] as const

export function RightRail({ portraitSrc, onQuickContact }: RightRailProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Quick navigation"
      className="fixed right-2.5 sm:right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-4 sm:flex"
    >
      {/* Top tiny circular profile avatar */}
      <motion.button
        type="button"
        onClick={onQuickContact}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Haritha profile"
        className="group relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#D4D4D3] bg-[#242424] text-[11px] font-medium text-white shadow-sm"
      >
        {portraitSrc ? (
          <img
            src={portraitSrc}
            alt="Haritha"
            className="h-full w-full object-cover object-top grayscale contrast-110"
          />
        ) : (
          <span>H</span>
        )}
      </motion.button>

      {/* Understated vertical icon items */}
      <div className="flex flex-col items-center gap-3.5">
        {RAIL_ITEMS.map(({ id, label, icon: Icon }) => (
          <motion.button
            key={id}
            type="button"
            whileHover={{ y: -1.5, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex flex-col items-center gap-1 text-[#4A4A49] transition-colors hover:text-[#141414]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-transparent transition-colors group-hover:border-[#DCDCD9] group-hover:bg-white/80">
              <Icon className="h-3.5 w-3.5 stroke-[1.7]" />
            </span>
            <span className="text-[9px] font-medium tracking-[0.01em] text-[#666665] group-hover:text-[#141414]">
              {label}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Bottom dark circular + button */}
      <motion.button
        type="button"
        onClick={onQuickContact}
        whileHover={{ scale: 1.08, rotate: 90 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        aria-label="Connect"
        className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#1C1C1C] text-white shadow-[0_4px_12px_rgba(0,0,0,0.18)] hover:bg-black"
      >
        <Plus className="h-4 w-4 stroke-[2]" />
      </motion.button>
    </motion.aside>
  )
}
