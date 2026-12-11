import { forwardRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, Check } from 'lucide-react'

interface AvailabilityToastProps {
  portraitSrc: string | null
}

export const AvailabilityToast = forwardRef<HTMLDivElement, AvailabilityToastProps>(
  function AvailabilityToast({ portraitSrc }, ref) {
    const [dismissed, setDismissed] = useState(false)
    const [copied, setCopied] = useState(false)

    const handleAction = () => {
      navigator.clipboard?.writeText('haritha.e2024cse@sece.ac.in').catch(() => {})
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
      window.location.href =
        'mailto:haritha.e2024cse@sece.ac.in?subject=Available%20for%20Hire%20%E2%80%94%20Portfolio'
    }

    return (
      <AnimatePresence>
        {!dismissed && (
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.75, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -2 }}
            className="relative flex w-full max-w-[356px] sm:max-w-[380px] items-center justify-between gap-2.5 rounded-xl bg-[#242424] py-2.5 pr-7 pl-3.5 text-white shadow-[0_16px_36px_rgba(0,0,0,0.22)] ring-1 ring-white/10"
          >
            {/* Tiny close button top-right with reserved padding so it never overlaps CTA */}
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss notification"
              className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full text-[#9A9A99] transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-2.5 w-2.5" />
            </button>

            {/* Left: Avatar + copy */}
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#3A3A39] text-[11px] font-medium text-white ring-1 ring-white/15">
                {portraitSrc ? (
                  <img
                    src={portraitSrc}
                    alt="Haritha"
                    className="h-full w-full object-cover object-top grayscale"
                  />
                ) : (
                  <span>H</span>
                )}
              </div>

              <div className="min-w-0">
                <p className="truncate text-[11.5px] sm:text-[12px] font-medium tracking-[-0.01em] text-white">
                  Haritha is available for hire
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[10px] sm:text-[10.5px] text-[#A4A4A3]">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D4D4D3]" />
                  <span>Availability: Now</span>
                </p>
              </div>
            </div>

            {/* Right: Light pill CTA */}
            <motion.button
              type="button"
              onClick={handleAction}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="flex shrink-0 items-center gap-1 rounded-full bg-[#EBEBEA] px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-[10.5px] font-medium text-[#181818] whitespace-nowrap transition-colors hover:bg-white"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <span>Get in touch</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </>
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    )
  }
)
