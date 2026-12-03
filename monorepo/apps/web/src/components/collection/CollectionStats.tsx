import { type TTitleType, TYPE_LABELS } from '@app/constants'

import type { PublicCollectionResponse } from '@app/api'

import { formatDate } from '@app/utils'

const getTopType = (titles: PublicCollectionResponse['titles']) => {
  const counts = new Map<TTitleType, number>()

  titles.forEach(({ type }) => counts.set(type, (counts.get(type) ?? 0) + 1))

  const [top] = [...counts].sort((a, b) => b[1] - a[1])

  if (!top) return null

  return `${Math.round((top[1] / titles.length) * 100)}% ${TYPE_LABELS[top[0]]}`
}

interface Props {
  collection: PublicCollectionResponse
}

export const CollectionStats = ({ collection }: Props) => {
  const topType = getTopType(collection.titles)

  const stats = [
    { label: 'Items', value: String(collection.titlesCount) },
    { label: 'Created', value: formatDate(collection.createdAt) },
    ...(topType ? [{ label: 'Top type', value: topType }] : [])
  ]

  return (
    <dl className='flex divide-x divide-white/10 rounded-2xl border border-white/10 bg-card/40 backdrop-blur'>
      {stats.map(({ label, value }) => (
        <div
          key={label}
          className='flex flex-col items-center gap-1 px-6 py-4'
        >
          <dd className='text-xl font-semibold text-fg'>{value}</dd>
          <dt className='text-xs text-fg-muted'>{label}</dt>
        </div>
      ))}
    </dl>
  )
}
