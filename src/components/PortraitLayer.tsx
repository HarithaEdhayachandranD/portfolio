import { forwardRef, useRef } from 'react'
import { Upload } from 'lucide-react'

interface PortraitLayerProps {
  portraitSrc: string | null
  onUploadPortrait: (dataUrl: string) => void
}

export const PortraitLayer = forwardRef<HTMLDivElement, PortraitLayerProps>(
  function PortraitLayer({ portraitSrc, onUploadPortrait }, ref) {
    const inputRef = useRef<HTMLInputElement>(null)

    const handleFile = (file: File | undefined) => {
      if (!file || !file.type.startsWith('image/')) return
      const reader = new FileReader()
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          onUploadPortrait(reader.result)
        }
      }
      reader.readAsDataURL(file)
    }

    return (
      <div
        ref={ref}
        className="relative flex w-full items-end justify-center will-change-transform"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        {/* Editorial portrait frame overlapping oversized typography */}
        <div
          onClick={() => !portraitSrc && inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            handleFile(e.dataTransfer.files?.[0])
          }}
          data-cursor="interactive"
          className="portrait-reveal-mask portrait-editorial-cutout group relative flex w-full items-end justify-center overflow-hidden select-none"
        >
          {portraitSrc ? (
            <>
              <img
                src={portraitSrc}
                alt="Haritha — Computer Science Student and Developer"
                draggable={false}
                className="h-auto w-full object-contain object-bottom grayscale transition-transform duration-500 group-hover:scale-[1.015]"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  inputRef.current?.click()
                }}
                aria-label="Upload custom portrait or cutout"
                className="pointer-events-auto absolute bottom-8 grid h-8 w-8 place-items-center rounded-full border border-[#D8D8D3] bg-[#F5F5F2]/90 text-[10px] font-medium text-[#171717] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 hover:bg-white"
              >
                <Upload className="h-3 w-3" />
              </button>
            </>
          ) : (
            /* Editorial monochrome bust silhouette placeholder — never invents a face/identity */
            <div className="relative flex w-full flex-col items-center justify-end">
              <svg
                viewBox="0 0 360 440"
                fill="none"
                aria-label="Portrait placeholder"
                className="h-auto w-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.06)]"
              >
                <defs>
                  <linearGradient id="silhouetteGrad" x1="0.3" y1="0" x2="0.7" y2="1">
                    <stop offset="0%" stopColor="#3B3B3A" />
                    <stop offset="52%" stopColor="#262625" />
                    <stop offset="100%" stopColor="#1B1B1A" />
                  </linearGradient>
                  <linearGradient id="collarGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6E6E6C" />
                    <stop offset="100%" stopColor="#434342" />
                  </linearGradient>
                </defs>

                {/* Hair & Head Silhouette (slight editorial tilt matching reference posture) */}
                <path
                  d="M174 44 C140 44 114 70 112 108 C110 132 114 156 106 176 C100 190 92 204 102 214 C112 224 128 216 138 202 C146 214 162 220 178 218 C196 216 212 204 220 186 C230 198 242 206 250 198 C258 190 250 170 246 154 C240 128 240 98 232 76 C220 52 198 44 174 44 Z"
                  fill="url(#silhouetteGrad)"
                />

                {/* Neck */}
                <path
                  d="M156 204 L154 248 L206 248 L202 200 Z"
                  fill="#2C2C2B"
                />

                {/* Waist-up garment silhouette */}
                <path
                  d="M84 282 C98 252 130 238 156 236 L180 264 L204 236 C232 238 264 252 278 282 L308 352 L272 368 L266 438 L94 438 L88 368 L52 352 Z"
                  fill="url(#silhouetteGrad)"
                />

                {/* Subtle lapel / collar detail */}
                <path
                  d="M156 236 L180 288 L204 236"
                  stroke="url(#collarGrad)"
                  strokeWidth="3.5"
                  fill="none"
                />
              </svg>

              {/* Unobtrusive hover-only upload helper */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  inputRef.current?.click()
                }}
                className="pointer-events-auto absolute top-[44%] flex items-center gap-1.5 rounded-full border border-white/25 bg-[#1C1C1C]/85 px-3.5 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-md backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 hover:bg-black"
              >
                <Upload className="h-3 w-3" />
                <span>Add your portrait</span>
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }
)
