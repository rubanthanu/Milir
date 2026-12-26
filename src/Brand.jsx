// The two-line wordmark follows the lettering on Milir’s printed posts.
export function Logo({ light = false }) {
  return (
    <a href="#home" className="brand block shrink-0" aria-label="Milir Design home">
      <svg viewBox="0 0 146 48" fill={light ? 'white' : 'currentColor'} aria-hidden="true">
        <path d="M0 3h10l11 12L32 3h10v27H32V16L21 28 10 16v14H0zM48 3h10v27H48zM64 3h10v19h23v8H64zM101 11h9v19h-9z" />
        <circle cx="105.5" cy="5" r="5" fill="#2BC6DD"/>
        <path fillRule="evenodd" d="M116 3h19q11 0 11 10 0 6-6 9l6 8h-11l-6-7h-4v7h-9zm9 7v6h9q3 0 3-3t-3-3z"/>
        <text x=".2" y="47" fontSize="13" fontWeight="740" textLength="145" lengthAdjust="spacingAndGlyphs">D E S I G N</text>
      </svg>
    </a>
  )
}

export function WhatsApp({size=22}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M12.1 1.1A10.8 10.8 0 0 0 2.7 17.2L1.2 23l5.9-1.5a10.9 10.9 0 1 0 5-20.4Zm0 1.9a9 9 0 1 1-4.3 16.9l-.5-.3-3.5.9.9-3.6-.2-.4A9 9 0 0 1 12.1 3Zm-4 4c.3-.2.6-.2 1-.2.3 0 .5.1.6.5l1 2.3c.1.3.1.5-.1.8l-.8 1c-.2.2-.2.4 0 .7a7.4 7.4 0 0 0 3.6 3.1c.4.2.5.2.8-.1l1.1-1.4c.2-.3.4-.3.8-.2l2.3 1.1c.3.2.5.3.5.6 0 .3-.1 1.5-.8 2.1-.6.6-1.8 1.1-2.8.9C10.6 17.3 6.6 12.8 6.5 10c0-1.4.9-2.5 1.6-3Z"/>
    </svg>
  )
}
