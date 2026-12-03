import type { TTitleCardItem } from '../explore.types'

import { TitleCard } from './TitleCard'

export const TITLE_GRID_CLASS =
  'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8'
const SKELETON_KEYS = Array.from({ length: 3 }, (_, index) => index)

const EAGER_COUNT = 8

interface Props {
  items: TTitleCardItem[]
}

export const TitleGrid = ({ items }: Props) => (
  <div className={TITLE_GRID_CLASS}>
    {items.map((item, index) => (
      <TitleCard
        key={item.key}
        item={item}
        eager={index < EAGER_COUNT}
      />
    ))}
  </div>
)

export const TitleGridSkeleton = () => (
  <div
    role='status'
    aria-label='Loading'
    className={TITLE_GRID_CLASS}
  >
    {SKELETON_KEYS.map(key => (
      <div
        key={key}
        className='aspect-2/3 animate-pulse rounded-2xl bg-card/60 motion-reduce:animate-none'
      />
    ))}
  </div>
)
