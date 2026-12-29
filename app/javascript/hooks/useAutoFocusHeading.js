import { useEffect, useRef } from 'react'

// Moves keyboard/screen-reader focus to the page heading after an Inertia
// navigation, so SPA-style transitions announce the new page like a full
// page load would (WCAG 2.4.3 Focus Order).
export default function useAutoFocusHeading() {
  const ref = useRef(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  return ref
}
