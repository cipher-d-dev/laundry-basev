/* Shared line-art drawings, gradients and care symbols, referenced across pages with <use href="#id">. */
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{position: "absolute"}} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="film" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2B3D8" /><stop offset=".35" stopColor="#F4D88E" /><stop offset=".68" stopColor="#A6E0EF" /><stop offset="1" stopColor="#BCB3F2" /></linearGradient>
        <linearGradient id="film2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FE3F2" /><stop offset=".4" stopColor="#F7B7DA" /><stop offset=".7" stopColor="#F6DA8C" /><stop offset="1" stopColor="#B7B0F4" /></linearGradient>
        <radialGradient id="bub-body" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#DCE6F2" stopOpacity=".12" /><stop offset=".6" stopColor="#DCE6F2" stopOpacity=".18" />
          <stop offset=".85" stopColor="#BFD7EE" stopOpacity=".38" /><stop offset="1" stopColor="#C9B8F0" stopOpacity=".62" />
        </radialGradient>
        <symbol id="bub" viewBox="-50 -50 100 100" overflow="visible">
          <circle r="48" fill="url(#bub-body)" />
          <circle r="43.5" fill="none" stroke="url(#film2)" strokeWidth="7" opacity=".38" />
          <circle r="47" fill="none" stroke="url(#film)" strokeWidth="2.4" opacity=".95" />
          <circle r="48.6" fill="none" stroke="#5A6E8C" strokeWidth=".8" opacity=".38" />
          <path d="M-36 -10 A38 38 0 0 1 -10 -36 L-8 -28 A30 30 0 0 0 -28 -8 Z" fill="#fff" opacity=".95" stroke="#9FB3CC" strokeWidth=".6" strokeOpacity=".55" />
          <circle cx="-4" cy="-37" r="2.8" fill="#fff" stroke="#9FB3CC" strokeWidth=".4" strokeOpacity=".6" />
          <path d="M34 14 A37 37 0 0 1 14 34" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" opacity=".9" />
        </symbol>
        <symbol id="g-polo" viewBox="0 0 400 420">
          <path className="c-fill c-line" d="M122 66 L60 92 L18 168 L76 198 L96 166 L98 382 Q200 398 302 382 L304 166 L324 198 L382 168 L340 92 L278 66 Q252 96 200 100 Q148 96 122 66 Z" />
          <path className="c-soft" d="M30 156 L80 181 M370 156 L320 181 M112 214 Q164 262 150 362 M290 210 Q244 264 256 358 M106 366 Q200 380 294 366" />
          <path className="c-fill c-line" d="M150 58 Q200 44 250 58 L202 104 L198 104 Z" />
          <path className="c-fill c-line" d="M150 58 L198 104 L172 124 L128 72 Z" />
          <path className="c-fill c-line" d="M250 58 L202 104 L228 124 L272 72 Z" />
          <path className="c-line" fill="none" d="M200 106 V178" />
          <circle className="c-fill c-line" cx="200" cy="128" r="4" /><circle className="c-fill c-line" cx="200" cy="154" r="4" />
        </symbol>
        <symbol id="g-khaki" viewBox="0 0 400 420">
          <path className="k-fill c-line" d="M122 66 L60 92 L18 168 L76 198 L96 166 L98 382 Q200 398 302 382 L304 166 L324 198 L382 168 L340 92 L278 66 Q252 96 200 100 Q148 96 122 66 Z" />
          <path className="c-soft-k" d="M30 156 L80 181 M370 156 L320 181 M112 250 Q150 300 140 362 M290 250 Q252 300 262 360" />
          <path className="k-fill c-line" d="M150 58 L200 112 L176 132 L126 76 Z" />
          <path className="k-fill c-line" d="M250 58 L200 112 L224 132 L274 76 Z" />
          <rect className="k-fill c-line" x="126" y="170" width="56" height="62" rx="4" /><path className="c-line" fill="none" d="M126 186 H182" />
          <rect className="k-fill c-line" x="218" y="170" width="56" height="62" rx="4" /><path className="c-line" fill="none" d="M218 186 H274" />
          <path className="c-line" fill="none" d="M200 112 V384" />
          <circle className="k-fill c-line" cx="200" cy="200" r="4" /><circle className="k-fill c-line" cx="200" cy="260" r="4" /><circle className="k-fill c-line" cx="200" cy="320" r="4" />
        </symbol>
        <symbol id="g-shorts" viewBox="0 0 220 200">
          <path className="c-fill c-line" d="M34 18 H186 L198 182 L122 190 L110 72 L98 190 L22 182 Z" />
          <path className="c-line" fill="none" d="M34 44 H186" />
          <path className="c-soft" d="M104 46 q-6 14 -16 20 M116 46 q6 14 16 20 M28 160 L100 167 M192 160 L120 167" />
        </symbol>
        <symbol id="g-sock" viewBox="0 0 100 170">
          <path className="c-fill c-line" d="M26 10 H66 V96 Q66 108 76 116 L84 124 Q96 140 80 152 Q68 160 54 150 L24 126 Q14 116 18 102 L26 88 Z" />
          <path className="c-soft" d="M26 30 H66" />
        </symbol>
        <symbol id="g-towel" viewBox="0 0 160 220">
          <rect className="c-fill c-line" x="12" y="10" width="136" height="200" rx="8" />
          <path className="c-soft" d="M12 166 H148 M12 178 H148" />
        </symbol>
        <symbol id="g-sheet" viewBox="0 0 220 120">
          <rect className="c-fill c-line" x="10" y="44" width="200" height="66" rx="8" />
          <rect className="c-fill c-line" x="22" y="14" width="176" height="40" rx="8" />
          <path className="c-soft" d="M10 78 H210 M36 34 H120" />
        </symbol>
        <symbol id="g-peg" viewBox="0 0 24 64">
          <rect className="w-fill c-line" x="4" y="0" width="7.5" height="60" rx="3.5" />
          <rect className="w-fill c-line" x="12.5" y="0" width="7.5" height="60" rx="3.5" />
          <rect fill="#B8BDC4" className="c-line" x="2" y="22" width="20" height="7" rx="2" />
        </symbol>
        <symbol id="g-hanger" viewBox="0 0 200 104">
          <path className="c-line" fill="none" d="M100 36 V28 C100 20 112 20 112 11 C112 3 103 0 97 3 C93 5 92 8 92 10" />
          <path className="c-fill c-line" d="M100 36 L12 92 Q6 98 15 98 H185 Q194 98 188 92 Z" />
        </symbol>
        <symbol id="i-tub" viewBox="0 0 28 28"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M3 9 L6 23 H22 L25 9 M3 9 q2.75 -2.5 5.5 0 t5.5 0 t5.5 0 t5.5 0" /></symbol>
        <symbol id="i-dry" viewBox="0 0 28 28"><rect x="4" y="4" width="20" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="14" cy="14" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" /></symbol>
        <symbol id="i-iron" viewBox="0 0 28 28"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" d="M3 21 H25 L23 13 Q22 9 17 9 H9 M9 9 V6 H19" /><circle cx="14" cy="16.5" r="1.3" fill="currentColor" /></symbol>
        <symbol id="i-sort" viewBox="0 0 28 28"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M5 8 H23 M5 14 H17 M5 20 H11" /></symbol>
        <symbol id="i-check" viewBox="0 0 28 28"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" d="M5 10 L14 5 L23 10 V20 L14 25 L5 20 Z M5 10 L14 15 L23 10 M14 15 V25" /></symbol>
        <symbol id="i-nobleach" viewBox="0 0 28 28"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" d="M14 4 L25 23 H3 Z M6 8 L22 24 M22 8 L6 24" /></symbol>
      </defs>
    </svg>
  );
}
