'use client'

import { type TTitleType, TYPE_LABELS } from '@app/constants'

import { useReveal } from '@/hooks/useReveal'

const SIZE = 260
const CENTER = SIZE / 2
const RADIUS = 90
const LABEL_RADIUS = RADIUS + 22
const RINGS = [1 / 3, 2 / 3, 1]
const TYPES = Object.keys(TYPE_LABELS) as TTitleType[]

const getPoint = (index: number, ratio: number, radius = RADIUS) => {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / TYPES.length

  return [
    CENTER + Math.cos(angle) * radius * ratio,
    CENTER + Math.sin(angle) * radius * ratio,
  ]
}

const toPoints = (ratios: number[]) =>
  ratios.map((ratio, index) => getPoint(index, ratio).join(',')).join(' ')

interface Props {
  byType: Record<string, number>
}

export const TypeRadar = ({ byType }: Props) => {
  const isRevealed = useReveal()
  const max = Math.max(...TYPES.map((type) => byType[type] ?? 0), 1)
  const ratios = TYPES.map((type) => (byType[type] ?? 0) / max)

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role='img'
      aria-label='Library by category'
      className='w-full max-w-56'
    >
      {RINGS.map((ring) => (
        <polygon
          key={ring}
          points={toPoints(TYPES.map(() => ring))}
          fill='none'
          stroke='rgba(255,255,255,0.1)'
        />
      ))}
      {TYPES.map((type, index) => {
        const [x, y] = getPoint(index, 1)
        const [labelX, labelY] = getPoint(index, 1, LABEL_RADIUS)

        return (
          <g key={type}>
            <line
              x1={CENTER}
              y1={CENTER}
              x2={x}
              y2={y}
              stroke='rgba(255,255,255,0.1)'
            />
            <text
              x={labelX}
              y={labelY}
              textAnchor='middle'
              dominantBaseline='middle'
              className='fill-fg-muted text-[11px]'
            >
              {TYPE_LABELS[type]}
            </text>
          </g>
        )
      })}
      <polygon
        points={toPoints(ratios)}
        fill='rgba(129,65,248,0.35)'
        stroke='#8141f8'
        strokeWidth={2}
        strokeLinejoin='round'
        className='transition-transform duration-1000 ease-out motion-reduce:transition-none'
        style={{
          transformOrigin: `${CENTER}px ${CENTER}px`,
          transform: `scale(${isRevealed ? 1 : 0})`,
        }}
      />
    </svg>
  )
}