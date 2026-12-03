'use client'

import { useReveal } from '@/hooks/useReveal'

const STEP_PERCENT = 14
const STAGGER_MS = 100

interface Props {
  genres: string[]
}

export const TopGenres = ({ genres }: Props) => {
  const isRevealed = useReveal()

  if (!genres.length) return null

  return (
    <section className='flex flex-col gap-5 rounded-3xl border border-white/10 bg-card/40 p-5 backdrop-blur'>
      <h2 className='text-lg font-semibold text-fg'>Top genres</h2>
      <ol className='flex flex-col gap-4'>
        {genres.map((genre, index) => (
          <li
            key={genre}
            className='grid grid-cols-[1.5rem_minmax(0,9rem)_1fr] items-center gap-3'
          >
            <span className='text-sm text-fg-dim'>{index + 1}</span>
            <span className='truncate text-sm text-fg'>{genre}</span>
            <div className='h-1.5 overflow-hidden rounded-full bg-white/10'>
              <div
                className='h-full rounded-full bg-accent transition-[width] duration-1000 ease-out motion-reduce:transition-none'
                style={{
                  width: `${isRevealed ? 100 - index * STEP_PERCENT : 0}%`,
                  transitionDelay: `${index * STAGGER_MS}ms`,
                }}
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}