import Image from 'next/image'

import type { CollectionOwnerResponse } from '@app/api'

interface Props {
  owner: CollectionOwnerResponse
}

export const CollectionOwner = ({ owner }: Props) => {
  const name = owner.displayName ?? owner.username

  return (
    <div className='flex items-center gap-3'>
      <div className='relative flex size-11 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-card text-sm font-medium text-fg'>
        {owner.avatarUrl ? (
          <Image
            src={owner.avatarUrl}
            alt=''
            fill
            unoptimized
            sizes='44px'
            className='object-cover'
          />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </div>
      <div className='flex flex-col'>
        <span className='text-sm font-medium text-fg'>{name}</span>
        <span className='text-xs text-fg-muted'>Shared publicly</span>
      </div>
    </div>
  )
}
