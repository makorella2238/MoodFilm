'use client'

import { useEffect, useState } from 'react'

const DURATION_MS = 900

interface Props {
  value: number
}

export const CountUp = ({ value }: Props) => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches
      ? 0
      : DURATION_MS
    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const progress = duration ? Math.min((now - start) / duration, 1) : 1

      setCurrent(Math.round(value * (1 - (1 - progress) ** 3)))

      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [value])

  return <>{current}</>
}