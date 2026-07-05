import { useEffect, useState } from 'react'

/** Returns the id of the section currently closest to the top of the viewport. */
export function useScrollSpy(ids, offset = 120) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const handler = () => {
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top - offset <= 0) current = id
      }
      setActiveId(current)
    }
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [ids, offset])

  return activeId
}
