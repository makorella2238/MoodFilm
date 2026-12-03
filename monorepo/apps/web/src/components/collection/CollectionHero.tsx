import { Globe } from 'lucide-react'

import type { PublicCollectionResponse } from '@app/api'

import { Button } from '@/components/ui'

import { APP_STORE_URL } from '@/app.constants'

import { CollectionOwner } from './CollectionOwner'
import { CollectionStats } from './CollectionStats'
import { ShareLinkButton } from './ShareLinkButton'

interface Props {
  collection: PublicCollectionResponse
}

export const CollectionHero = ({ collection }: Props) => (
  <section className='flex flex-col items-start gap-6 pt-10'>
    <span className='flex items-center gap-2 text-xs tracking-widest text-fg-muted uppercase'>
      <Globe className='size-4' />
      Public collection
    </span>
    <h1 className='max-w-3xl text-5xl leading-tight font-bold text-fg sm:text-7xl'>
      {collection.name}
    </h1>
    {collection.description && (
      <p className='max-w-xl text-lg text-fg-muted'>{collection.description}</p>
    )}
    <CollectionOwner owner={collection.owner} />
    <div className='flex flex-wrap gap-3'>
      <Button
        href={APP_STORE_URL}
        external
      >
        Get the app
      </Button>
      <ShareLinkButton />
    </div>
    <CollectionStats collection={collection} />
  </section>
)
