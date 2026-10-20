import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollManager() {
  const location = useLocation()
  const scrollPositions = useRef({})

  // Continuously record scroll position for the current path
  useEffect(() => {
    const handleScroll = () => {
      scrollPositions.current[location.pathname] = window.scrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  // Restore scroll position when pathname changes
  useEffect(() => {
    // If we have a previously saved scroll position for this path, use it; otherwise start at top (0)
    const savedY = scrollPositions.current[location.pathname] ?? 0

    // Instant scroll to top or saved position
    window.scrollTo({
      top: savedY,
      left: 0,
      behavior: 'instant',
    })

    // If restoring to a scrolled position, ensure it applies after route DOM settles
    if (savedY > 0) {
      const raf = requestAnimationFrame(() => {
        window.scrollTo({
          top: savedY,
          left: 0,
          behavior: 'instant',
        })
      })
      const timer = setTimeout(() => {
        window.scrollTo({
          top: savedY,
          left: 0,
          behavior: 'instant',
        })
      }, 50)

      return () => {
        cancelAnimationFrame(raf)
        clearTimeout(timer)
      }
    }
  }, [location.pathname])

  return null
}
