import Image from 'next/image'

import type { DiscoverItemResponse } from '@app/api'

interface Props {
  items: DiscoverItemResponse[]
}

export const PosterGrid = ({ items }: Props) => (
  <div className='hidden w-120 shrink-0 grid-cols-3 gap-x-4 gap-y-5 lg:grid'>
    {items.map(item => (
      <article
        key={item.key}
        className='flex flex-col gap-2 nth-[3n+2]:translate-y-8'
      >
        <div className='relative aspect-2/3 overflow-hidden rounded-lg bg-card'>
          <Image
            src={item.coverUrl!}
            alt={item.name}
            fill
            unoptimized
            sizes='160px'
            className='object-cover'
          />
        </div>
        <p className='trun  cate text-sm font-medium text-fg'>{item.name}</p>
      </article>
    ))}
  </div>
)
