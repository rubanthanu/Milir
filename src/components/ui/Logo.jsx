export function Logo({ light = false, href = '#home' }) {
  return (
    <a href={href} className="brand flex shrink-0 items-center justify-between" aria-label="Milir Design home">
      <img src="/milir.svg" alt="" width="56" height="56" />
      <svg viewBox="0 0 146 48" overflow="visible" fill={light ? 'white' : 'currentColor'} aria-hidden="true">
        <path d="M0 3h10l11 12L32 3h10v27H32V16L21 28 10 16v14H0zM48 3h10v27H48zM64 3h10v19h23v8H64zM101 11h9v19h-9z" />
        <circle cx="105.5" cy="5" r="5" fill="#2BC6DD"/>
        <path fillRule="evenodd" d="M116 3h19q11 0 11 10 0 6-6 9l6 8h-11l-6-7h-4v7h-9zm9 7v6h9q3 0 3-3t-3-3z"/>
        <text x=".2" y="47" fontSize="15" fontWeight="740" textRendering="geometricPrecision" textLength="145" lengthAdjust="spacingAndGlyphs">D E S I G N</text>
      </svg>
    </a>
  )
}
