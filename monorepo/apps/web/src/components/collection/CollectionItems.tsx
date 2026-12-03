import { useState } from 'react'

import type { TTitleType } from '@app/constants'

import type { PublicCollectionResponse } from '@app/api'

import { TypeFilter } from '@/components/explore/TypeFilter'
import { TitleCard } from '@/components/explore/grid/TitleCard'
import { TITLE_GRID_CLASS } from '@/components/explore/grid/TitleGrid'

interface Props {
  titles: PublicCollectionResponse['titles']
}

export const CollectionItems = ({ titles }: Props) => {
  const [type, setType] = useState<TTitleType | null>(null)

  const items = type ? titles.filter(title => title.type === type) : titles

  return (
    <section className='flex flex-col gap-6 rounded-3xl border border-white/10 bg-card/40 p-6 backdrop-blur'>
      <div className='flex flex-wrap items-center justify-between gap-4'>
        <h2 className='text-lg font-semibold text-fg'>Collection Items</h2>
        <TypeFilter
          value={type}
          onChange={setType}
        />
      </div>
      {items.length > 0 ? (
        <div className={TITLE_GRID_CLASS}>
          {items.map(title => (
            <TitleCard
              key={title.id}
              item={{
                name: title.name,
                coverUrl: title.coverUrl,
                type: title.type,
                releaseDate: title.releaseDate,
                rating: title.ratingCount > 0 ? title.rating : null
              }}
            />
          ))}
        </div>
      ) : (
        <p className='py-16 text-center text-sm text-fg-muted'>
          No titles in this category
        </p>
      )}
    </section>
  )
}
