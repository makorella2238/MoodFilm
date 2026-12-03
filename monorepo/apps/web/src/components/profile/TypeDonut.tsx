'use client'

import { type TTitleType, TYPE_LABELS } from '@app/constants'

import { useReveal } from '@/hooks/useReveal'

import { TYPE_COLORS } from './constants'

const SIZE = 160
const STROKE = 18
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const TYPES = Object.keys(TYPE_LABELS) as TTitleType[]

interface Props {
  byType: Record<string, number>
  total: number
}

export const TypeDonut = ({ byType, total }: Props) => {
  const isRevealed = useReveal()

  const segments = TYPES.reduce<
    { type: TTitleType; share: number; start: number }[]
  >((acc, type) => {
    const share = (byType[type] ?? 0) / total
    const start = acc.reduce((sum, segment) => sum + segment.share, 0)

    return share > 0 ? [...acc, { type, share, start }] : acc
  }, [])

  return (
    <div className='flex flex-wrap items-center gap-6'>
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role='img'
        aria-label='Library by content type'
        className='size-32 -rotate-90'
      >
        {segments.map(({ type, share, start }) => (
          <circle
            key={type}
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill='none'
            stroke={TYPE_COLORS[type]}
            strokeWidth={STROKE}
            strokeDasharray={`${isRevealed ? share * CIRCUMFERENCE : 0} ${CIRCUMFERENCE}`}
            strokeDashoffset={-start * CIRCUMFERENCE}
            className='transition-[stroke-dasharray] duration-1000 ease-out motion-reduce:transition-none'
          />
        ))}
      </svg>
      <ul className='flex flex-col gap-2'>
        {segments.map(({ type, share }) => (
          <li
            key={type}
            className='flex items-center gap-2 text-sm text-fg-muted'
          >
            <span
              className='size-2.5 rounded-full'
              style={{ backgroundColor: TYPE_COLORS[type] }}
            />
            <span>{TYPE_LABELS[type]}</span>
            <span className='ml-auto pl-4 text-fg'>
              {Math.round(share * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}