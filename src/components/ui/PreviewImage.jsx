'use client'

import { useEffect, useRef } from 'react'

// The server can render stock photos. Uploaded files get a short-lived URL in the browser.
export function PreviewImage({ source, alt = '', ...props }) {
  const image = useRef(null)
  useEffect(() => {
    if (!(source instanceof Blob)) return
    const url = URL.createObjectURL(source)
    image.current.src = url
    return () => URL.revokeObjectURL(url)
  }, [source])

  return <img ref={image} src={typeof source === 'string' ? source : undefined} alt={alt} {...props} />
}
