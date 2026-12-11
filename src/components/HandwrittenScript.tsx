import { forwardRef } from 'react'

/**
 * Layer 2: Oversized low-contrast grey handwritten brush script ("Haritha")
 * positioned across the lower-left and middle behind PORTFOLIO and the portrait.
 */
export const BackgroundScript = forwardRef<SVGSVGElement>(function BackgroundScript(_, ref) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 1120 400"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full overflow-visible select-none will-change-transform"
    >
      <defs>
        <filter id="grey-brush-texture" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" result="noise" seed="4" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g
        filter="url(#grey-brush-texture)"
        stroke="#D4D4D2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Capital H — left expressive stem */}
        <path
          className="bg-script-stroke"
          d="M 82 78 C 70 164, 54 258, 44 342"
          strokeWidth="26"
        />
        {/* Capital H — right expressive stem */}
        <path
          className="bg-script-stroke"
          d="M 200 60 C 186 152, 172 242, 162 330"
          strokeWidth="25"
        />
        {/* Capital H — sweeping brush crossbar connecting into 'a' */}
        <path
          className="bg-script-stroke"
          d="M 28 220 C 94 194, 168 184, 236 202"
          strokeWidth="22"
        />

        {/* 'a' -> lead into 'r' */}
        <path
          className="bg-script-stroke"
          d="M 296 202 C 264 186, 226 210, 222 246 C 218 278, 254 284, 282 254 C 296 238, 304 208, 304 198 C 300 232, 298 266, 320 272 C 342 276, 364 244, 386 204"
          strokeWidth="23"
        />

        {/* Crisp cursive 'r' (angled shoulder + straight downstroke so it clearly reads 'r', not 'n') */}
        <path
          className="bg-script-stroke"
          d="M 386 204 C 392 188, 396 184, 402 192 C 414 194, 428 190, 442 188 C 430 218, 420 248, 424 268 C 428 278, 452 268, 476 236"
          strokeWidth="22"
        />

        {/* 'i' -> 't' -> 'h' -> 'a' */}
        <path
          className="bg-script-stroke"
          d="M 476 236 C 488 220, 496 202, 502 192 C 494 224, 490 258, 506 268 C 522 276, 550 248, 574 208 C 594 168, 616 108, 626 76 C 614 142, 598 228, 612 258 C 624 276, 650 260, 678 222 C 706 180, 740 108, 746 76 C 750 60, 734 66, 726 92 C 708 146, 690 222, 684 264 C 702 224, 732 190, 758 190 C 780 190, 780 226, 770 252 C 766 268, 782 274, 804 260 C 824 246, 840 220, 860 198"
          strokeWidth="23"
        />

        {/* Final 'a' with long expressive exit tail */}
        <path
          className="bg-script-stroke"
          d="M 926 198 C 898 178, 858 202, 854 240 C 850 274, 884 282, 912 252 C 928 234, 934 206, 934 196 C 930 230, 930 262, 954 266 C 982 270, 1020 240, 1064 208"
          strokeWidth="22"
        />

        {/* 'i' dot */}
        <path
          className="bg-script-stroke"
          d="M 510 138 C 516 132, 524 134, 522 144"
          strokeWidth="22"
        />

        {/* 't' crossbar */}
        <path
          className="bg-script-stroke"
          d="M 572 148 C 608 142, 648 136, 688 134"
          strokeWidth="20"
        />
      </g>
    </svg>
  )
})

/**
 * Layer 4: Large black handwritten "My" positioned in the upper-left,
 * overlapping the top of the outlined PORTFOLIO typography.
 */
export const HandwrittenMy = forwardRef<SVGSVGElement>(function HandwrittenMy(_, ref) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 320 240"
      fill="none"
      aria-label="My"
      className="h-auto w-full overflow-visible select-none will-change-transform"
    >
      <defs>
        <filter id="ink-brush-texture" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="3" result="noise" seed="7" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g
        filter="url(#ink-brush-texture)"
        stroke="#131313"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* M — tall expressive left stem */}
        <path
          className="my-script-stroke"
          d="M 46 22 C 44 68, 46 116, 50 158"
          strokeWidth="13.5"
        />
        {/* M — peak -> deep V valley -> second peak -> right leg */}
        <path
          className="my-script-stroke"
          d="M 46 28 C 66 74, 84 110, 98 134 C 114 96, 128 58, 144 26 C 148 66, 152 108, 158 150"
          strokeWidth="12.5"
        />
        {/* y — cup stroke */}
        <path
          className="my-script-stroke"
          d="M 182 76 C 180 112, 190 136, 208 136 C 224 136, 236 100, 242 68"
          strokeWidth="12.5"
        />
        {/* y — diagonal descender and bold sweeping tail across P & O */}
        <path
          className="my-script-stroke"
          d="M 242 68 C 236 124, 222 186, 204 220 C 184 194, 160 172, 140 166 C 188 166, 240 170, 294 176"
          strokeWidth="12.5"
        />
      </g>
    </svg>
  )
})
