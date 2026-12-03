import { useEffect, useState } from 'react'

export const useReveal = () => {
  const [isRevealed, setIsRevealed] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsRevealed(true))

    return () => cancelAnimationFrame(frame)
  }, [])

  return isRevealed
}