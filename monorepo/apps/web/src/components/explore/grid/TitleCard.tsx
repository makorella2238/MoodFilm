import { TYPE_LABELS } from '@app/constants'

import { getReleaseYear } from '@app/utils'

import { TitleCover } from '../TitleCover'
import { TitleRating } from '../TitleRating'
import type { TTitleCardItem } from '../explore.types'

interface Props {
  item: Pick<
    TTitleCardItem,
    'name' | 'coverUrl' | 'type' | 'releaseDate' | 'rating'
  >
  eager?: boolean
}

export const TitleCard = ({ item, eager }: Props) => (
  <article className='relative aspect-2/3 overflow-hidden rounded-2xl border border-white/10 bg-card'>
    <TitleCover
      src={item.coverUrl}
      alt={item.name}
      sizes='(min-width: 1280px) 12vw, (min-width: 768px) 25vw, 50vw'
      eager={eager}
    />
    <div className='absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-t from-base/90 via-base/60 to-transparent p-3 pt-12'>
      <p className='truncate text-sm font-medium text-fg'>{item.name}</p>
      <div className='flex items-center justify-between gap-2 text-xs text-fg-muted'>
        <span className='truncate'>
          {[TYPE_LABELS[item.type], getReleaseYear(item.releaseDate)]
            .filter(Boolean)
            .join(' · ')}
        </span>
        <TitleRating rating={item.rating} />
      </div>
    </div>
  </article>
)
