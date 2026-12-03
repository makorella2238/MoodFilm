import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { type GenreSlug, useExternalGenres } from '@app/api'

import { Button } from '@/components/ui'

import { cn } from '@/lib/cn'

interface Props {
  selected: GenreSlug[]
  onToggle: (genre: GenreSlug) => void
}

export const GenreFilter = ({ selected, onToggle }: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { data } = useExternalGenres()

  const genres = data?.data ?? []

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !ref.current?.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div
      ref={ref}
      className='relative'
    >
      <Button
        variant='glass'
        aria-expanded={isOpen}
        onClick={() => setIsOpen(open => !open)}
        className='h-10 px-4 text-sm'
      >
        {selected.length ? `Genres (${selected.length})` : 'Genres'}
        <ChevronDown
          className={cn(
            'size-4 text-fg-muted transition-transform motion-reduce:transition-none',
            isOpen && 'rotate-180'
          )}
        />
      </Button>

      {isOpen && (
        <div className='absolute top-12 left-0 z-10 flex w-80 max-w-[90vw] flex-wrap gap-2 rounded-3xl border border-white/10 bg-card/90 p-4 backdrop-blur'>
          {genres.length === 0 && (
            <p className='text-sm text-fg-muted'>Genres unavailable</p>
          )}
          {genres.map(({ slug, label }) => (
            <Button
              key={slug}
              variant={selected.includes(slug) ? 'primary' : 'glass'}
              aria-pressed={selected.includes(slug)}
              onClick={() => onToggle(slug)}
              className='h-9 px-4 text-sm'
            >
              {label}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}
