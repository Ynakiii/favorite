import { useId } from 'react'

export function Bow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 61" fill="none" aria-hidden="true">
      <path d="M39 28C30 32 21 39 20 57l9-7 6 4c-1-10 2-17 6-24m2-2c9 5 17 11 19 26l-9-5-5 5c1-10-1-16-7-23" fill="currentColor" opacity=".75"/>
      <path d="M36 23C20 8 7 3 5 17c-3 19 15 20 32 13m7-7C60 8 73 3 75 17c3 19-15 20-32 13" fill="currentColor"/>
      <path d="M36 26C22 19 14 17 11 23c5 7 16 5 25 5m8-2c14-7 22-9 25-3-5 7-16 5-25 5" stroke="#fff3f7" strokeOpacity=".65" strokeWidth="1.4" strokeLinecap="round"/>
      <rect x="35" y="20" width="11" height="13" rx="5" fill="currentColor" stroke="#fff3f7" strokeOpacity=".65"/>
    </svg>
  )
}

export function Flourish({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 130" fill="none" aria-hidden="true">
      <path d="M4 116c43-12 73-35 106-80M51 93c4-23 0-39-6-52m21 41c17-4 39-3 56 3M86 65c4-17 1-33-4-48M28 106c18 1 36 8 49 15" stroke="currentColor" strokeWidth="1"/>
      <path d="M55 77c-10-3-16-8-19-17 10 1 17 6 19 17Zm30-12c-6-8-6-16-3-23 6 8 7 15 3 23Zm15 15c8-7 17-7 25-4-8 6-17 8-25 4ZM37 107c8 1 14 6 17 12-9 0-15-5-17-12Z" fill="currentColor" opacity=".38"/>
      <g fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth=".9">
        <path d="M110 32c-18 1-16-13-7-12-6-8 6-14 10-5 5-9 17-3 10 5 11 1 9 14-3 13 4 11-10 15-10-1Z"/>
        <path d="M46 42c-13 2-15-9-7-10-5-6 3-13 8-6 4-7 13-2 8 5 8 1 8 10 0 10 3 8-7 11-9 1Z"/>
        <path d="M80 22c-10 1-13-8-6-9-5-6 3-10 7-4 3-6 10-3 7 3 7 0 8 8 1 9 1 6-7 8-9 1Z"/>
        <path d="M123 89c-11 1-13-9-6-10-4-6 4-10 7-4 3-6 11-3 8 4 8-1 8 8 1 9 0 7-8 8-10 1Z"/>
        <path d="M77 121c-10 1-12-7-6-8-4-6 3-9 6-4 3-5 10-2 7 3 6 1 6 7 0 7 1 6-6 7-7 2Z"/>
      </g>
      <g fill="currentColor"><circle cx="113" cy="25" r="2"/><circle cx="48" cy="35" r="1.6"/><circle cx="82" cy="16" r="1.5"/><circle cx="126" cy="83" r="1.5"/><circle cx="79" cy="116" r="1.2"/></g>
    </svg>
  )
}

export function GiftIllustration({ opening }: { opening: boolean }) {
  return (
    <svg className={`gift-svg ${opening ? 'gift-opening' : ''}`} viewBox="0 0 520 460" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="gift-halo">
          <stop stopColor="#ffeff4"/><stop offset=".72" stopColor="#f9d8e4" stopOpacity=".73"/><stop offset="1" stopColor="#f5d2e2" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="gift-shadow"><stop stopColor="#9c4264" stopOpacity=".26"/><stop offset="1" stopColor="#a84e74" stopOpacity="0"/></radialGradient>
        <radialGradient id="gift-light"><stop stopColor="#fff"/><stop offset=".32" stopColor="#fff0bd" stopOpacity=".95"/><stop offset="1" stopColor="#ffe6ed" stopOpacity="0"/></radialGradient>
        <linearGradient id="gift-front" x1="116" y1="215" x2="268" y2="403" gradientUnits="userSpaceOnUse"><stop stopColor="#ffe6ee"/><stop offset=".48" stopColor="#f5bfd2"/><stop offset="1" stopColor="#e69bb7"/></linearGradient>
        <linearGradient id="gift-side" x1="412" y1="233" x2="262" y2="352" gradientUnits="userSpaceOnUse"><stop stopColor="#e9a8c0"/><stop offset="1" stopColor="#cd7398"/></linearGradient>
        <linearGradient id="gift-top" x1="236" y1="119" x2="287" y2="263" gradientUnits="userSpaceOnUse"><stop stopColor="#fff0f5"/><stop offset=".7" stopColor="#f8c9da"/><stop offset="1" stopColor="#ebb0c9"/></linearGradient>
        <linearGradient id="gift-lid" x1="106" y1="192" x2="276" y2="287" gradientUnits="userSpaceOnUse"><stop stopColor="#ffdcea"/><stop offset="1" stopColor="#ecabc8"/></linearGradient>
        <linearGradient id="gift-satin" x1="0" x2="1" y1="0" y2=".72" gradientUnits="objectBoundingBox"><stop stopColor="#a73866"/><stop offset=".27" stopColor="#d65d91"/><stop offset=".47" stopColor="#f9b5cf"/><stop offset=".6" stopColor="#ec84ae"/><stop offset="1" stopColor="#b14775"/></linearGradient>
        <linearGradient id="gift-ribbon" x1="0" x2="1" y1="0" y2=".24" gradientUnits="objectBoundingBox"><stop stopColor="#b34773"/><stop offset=".32" stopColor="#eb82ac"/><stop offset=".52" stopColor="#ffd4e3"/><stop offset=".61" stopColor="#eb89af"/><stop offset="1" stopColor="#b84c7a"/></linearGradient>
        <pattern id="gift-paper" width="21" height="21" patternUnits="userSpaceOnUse">
          <path d="m10.5 5 .9 4.6 4.6.9-4.6.9-.9 4.6-.9-4.6-4.6-.9 4.6-.9Z" fill="#fff4f8" opacity=".5"/>
        </pattern>
      </defs>
      <circle cx="260" cy="225" r="217" fill="url(#gift-halo)"/>
      <circle cx="260" cy="225" r="193" stroke="#cf88a4" strokeOpacity=".36" strokeDasharray="2 6"/>
      <path d="M260 44a181 181 0 1 1 0 362 181 181 0 0 1 0-362Z" stroke="#fdf6f8" strokeOpacity=".85"/>
      <g className="gift-twinkles" fill="#bf658d">
        <path d="M81 171q1-13 13-14-12-1-13-14-1 13-13 14 12 1 13 14Zm351 15q2-15 15-16-13-1-15-16-1 15-15 16 14 1 15 16ZM357 96q1-10 9-11-8-1-9-11-1 10-9 11 8 1 9 11ZM114 328q1-10 10-11-9-1-10-11-1 10-10 11 9 1 10 11Z"/>
        <path d="M123 116c-8-6-15-1-10 5l10 9 10-9c5-6-2-11-10-5Zm316 154c-7-5-14 0-9 5l9 9 9-9c5-5-2-10-9-5Z" fill="#dc8da9"/>
        <circle cx="161" cy="75" r="2"/><circle cx="389" cy="121" r="2"/><circle cx="452" cy="223" r="2"/><circle cx="70" cy="243" r="2"/>
      </g>
      <ellipse cx="271" cy="393" rx="173" ry="34" fill="url(#gift-shadow)"/>
      <g className="gift-floating">
        <path d="M122 220 282 269 282 392 128 344Q122 342 122 334Z" fill="url(#gift-front)" stroke="#d992ae"/>
        <path d="M282 269 399 220 399 337Q399 341 394 343L282 392Z" fill="url(#gift-side)" stroke="#ce81a1"/>
        <path d="M126 234 280 280 395 232v15L282 298l-155-48Z" fill="#a74570" opacity=".14"/>
        <path d="M132 255 272 297v82L133 337Zm161 42 97-43v80l-97 43Z" fill="url(#gift-paper)" opacity=".85"/>
        <path d="M181 240 218 251v121l-37-12Z" fill="url(#gift-ribbon)"/>
        <path d="m328 254 31-13v117l-31 14Z" fill="url(#gift-ribbon)" opacity=".76"/>
        <path d="m126 220 111-45 160 45-115 52Z" fill="#b85e82" stroke="#ce80a0"/>
        <ellipse className="gift-glow" cx="260" cy="210" rx="151" ry="125" fill="url(#gift-light)"/>
        <g className="gift-lid">
          <path d="m109 208 174 55 128-56v25l-128 55-174-54Z" fill="url(#gift-lid)" stroke="#df99b5" strokeLinejoin="round"/>
          <path d="m283 263 128-56v25l-128 55Z" fill="#df90b0" stroke="#d58cab" strokeLinejoin="round"/>
          <path d="m109 208 128-54 174 53-128 56Z" fill="url(#gift-top)" stroke="#df99b5" strokeLinejoin="round"/>
          <path d="m121 207 116-46 162 46-116 50Z" stroke="#fff0f6" strokeOpacity=".78"/>
          <path d="m164 185 34-14 164 52-34 14Z" fill="url(#gift-satin)"/>
          <path d="m171 228 120-57 36 11-118 57-1 25-37-11Z" fill="url(#gift-ribbon)"/>
          <path d="m328 243 34-15v25l-34 15Z" fill="url(#gift-ribbon)" opacity=".85"/>
          <g className="gift-bow">
            <path d="M253 196c-23 5-39 27-76 30l12-10-10-6c32-4 48-22 68-24m10 6c16 3 25 23 70 34l-13 4 6 12c-42-11-56-34-68-43" fill="url(#gift-satin)" stroke="#c85e88" strokeWidth="1.2" strokeLinejoin="round"/>
            <path d="M249 187c-27-36-67-66-81-47-11 14 3 44 23 51 14 5 34 4 56 2" fill="url(#gift-satin)" stroke="#bf537d" strokeWidth="1.5"/>
            <path d="M249 190c-33-20-68-33-69-20 0 9 35 23 69 20Z" fill="#a63763" opacity=".54"/>
            <path d="M256 187c25-38 69-71 83-51 13 18-1 39-20 51-12 7-37 9-61 7" fill="url(#gift-satin)" stroke="#be527c" strokeWidth="1.5"/>
            <path d="M256 190c36-22 71-37 72-23 0 10-36 24-72 23Z" fill="#a63763" opacity=".5"/>
            <path d="M175 143c13-10 47 14 64 33m92-37c-13-9-48 15-65 36" stroke="#ffe0ee" strokeOpacity=".8" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M243 181q9-7 19 0l3 13q-3 10-21 4-6-7-1-17Z" fill="url(#gift-ribbon)" stroke="#c45c87"/>
          </g>
        </g>
        <path className="gift-open-stars" d="m151 179 4 13 13 4-13 4-4 13-4-13-13-4 13-4Zm166-45 4 16 16 4-16 4-4 16-4-16-16-4 16-4Zm-49 27 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#fffaf0"/>
        <g transform="rotate(-12 239 252)">
          <path d="m221 247 7-9h30v29h-37Z" fill="#fff6f7" stroke="#d998b0"/>
          <circle cx="229" cy="244" r="2" fill="#d890aa"/>
          <path d="M241 251c-5-4-9 1-4 5l4 4 4-4c5-4 1-9-4-5Z" fill="#cd7598"/>
          <path d="M230 243c-5-19 10-28 17-39" stroke="#b75f83" strokeWidth="1"/>
        </g>
      </g>
    </svg>
  )
}

export function Bunny({ className, flower = false, giggling = false }: {
  className?: string; flower?: boolean; giggling?: boolean
}) {
  const id = useId()
  return (
    <svg className={className} viewBox="0 0 200 210" fill="none" aria-hidden="true">
      <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor="#fffdf9"/><stop offset="1" stopColor="#f8dce7"/></linearGradient></defs>
      <ellipse cx="99" cy="193" rx="58" ry="9" fill="#bd6b8b" opacity=".13"/>
      <g fill={`url(#${id})`} stroke="#b5788e" strokeWidth="1.9">
        <path className="bunny-ears" d="M69 89C43 54 47 15 61 12c18-5 34 34 32 65m18 1c2-32 23-68 40-61 14 7 8 48-19 76" />
        <path d="M77 138c-17 8-22 29-17 42-9 4-8 16 4 16h14c6 0 10-3 10-8h25c0 5 4 8 10 8h14c12 0 13-12 4-16 5-13 0-34-17-42Z"/>
        <path d="M49 114c0-25 22-43 51-43s51 18 51 43c0 24-21 42-51 42s-51-18-51-42Z"/>
      </g>
      <path className="bunny-ears" d="M73 77C60 61 55 31 62 27c8-3 20 25 21 46m39 2c6-21 19-45 26-42 6 3-3 31-18 48" fill="#f3b7cd"/>
      <path d="M77 166q23 13 46 0l8 16q-30 9-61 0Z" fill="#e8a2bc" stroke="#b5788e" strokeWidth="1.3"/>
      <path d="M72 182q4 8 9 2 5 8 10 2 5 8 10 1 5 7 10-1 5 6 10-2 5 6 9-2" stroke="#fff8fa" strokeWidth="2"/>
      <g className="bunny-cheeks" fill="#f2b2c9">
        <ellipse cx="70" cy="124" rx="8" ry="3.9"/><ellipse cx="130" cy="124" rx="8" ry="3.9"/>
      </g>
      {giggling ? (
        <g stroke="#75475e" strokeWidth="1.7" strokeLinecap="round">
          <path d="M77 115q5-6 10 0m26 0q5-6 10 0"/>
          <path d="M95 123q5 3 10 0-1 11-5 11t-5-11Z" fill="#da8da9"/>
        </g>
      ) : (
        <>
          <ellipse cx="82" cy="114" rx="3.3" ry="4.5" fill="#623d50"/><ellipse cx="118" cy="114" rx="3.3" ry="4.5" fill="#623d50"/>
          <path d="M96 121q4-4 8 0l-4 4Z" fill="#ac6080"/>
          <path d="M100 125q-1 7-6 3m6-3q1 7 6 3" stroke="#8d556b" strokeWidth="1.1" strokeLinecap="round"/>
        </>
      )}
      <path d="M98 152q-23-21-24-2c-1 12 13 13 26 5 13 8 27 7 26-5q-1-19-24 2l-2 2Z" fill="#dc85a6" stroke="#b46a87" strokeWidth="1.4"/>
      <circle cx="100" cy="154" r="5" fill="#f3b6ce" stroke="#b46a87"/>
      {flower && <g transform="rotate(21 141 175)"><path d="M147 181v-37m0 27q11-13 14-5-5 7-14 5" stroke="#74845f" strokeWidth="2"/><path d="M147 146c-13 1-14-8-6-9-5-8 5-11 7-4 5-6 12-1 7 5 8 3 4 11-3 8-1 8-9 6-5 0Z" fill="#efadca" stroke="#b67590"/><circle cx="148" cy="141" r="2.5" fill="#f9deae"/></g>}
    </svg>
  )
}
