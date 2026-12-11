import { forwardRef } from 'react'

const LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O']

export const OutlinedPortfolio = forwardRef<HTMLDivElement>(function OutlinedPortfolio(_, ref) {
  return (
    <div
      ref={ref}
      aria-label="PORTFOLIO"
      className="pointer-events-none select-none will-change-transform"
    >
      <h1
        className="font-portfolio flex w-full items-baseline justify-between leading-[0.82] tracking-[-0.025em] uppercase"
        style={{
          fontSize: 'clamp(4.4rem, 18.8vw, 16.8rem)',
          transform: 'scaleX(0.95) scaleY(1.18)',
          transformOrigin: 'left center',
        }}
      >
        {LETTERS.map((char, index) => (
          <span
            key={`${char}-${index}`}
            className="portfolio-letter inline-block will-change-transform"
            style={{
              WebkitTextFillColor: 'transparent',
              WebkitTextStroke: '1.25px #C8C8C2',
              color: 'transparent',
            }}
          >
            {char}
          </span>
        ))}
      </h1>
    </div>
  )
})
