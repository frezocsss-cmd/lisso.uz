import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

export default function CountUp({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const numeric = parseInt(String(value).replace(/\D/g, ''), 10) || 0
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    let frame
    const duration = 1200
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(eased * numeric))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, numeric, reduce])

  const shown = reduce && inView ? numeric : display
  return <span ref={ref}>{shown}{suffix}</span>
}