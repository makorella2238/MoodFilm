'use client'

import { useParams } from 'next/navigation'

import { usePublicCollection } from '@app/api'

import { Button } from '@/components/ui'

import { TitleGridSkeleton } from '@/components/explore/grid/TitleGrid'

import { CollectionHero } from './CollectionHero'
import { CollectionItems } from './CollectionItems'

export const CollectionView = () => {
  const { username, slug } = useParams<{ username: string; slug: string }>()
  const { data, isPending, isError, refetch } = usePublicCollection(
    username,
    slug
  )

  if (isPending) return <TitleGridSkeleton />

  if (isError) {
    return (
      <div
        role='alert'
        className='flex flex-col items-center gap-4 py-24'
      >
        <p className='text-sm text-fg-muted'>
          Collection not found or it is private
        </p>
        <div className='flex gap-3'>
          <Button
            variant='glass'
            onClick={() => refetch()}
            className='h-10 px-5 text-sm'
          >
            Try again
          </Button>
          <Button
            href='/explore'
            className='h-10 px-5 text-sm'
          >
            Explore
          </Button>
        </div>
      </div>
    )
  }

  const collection = data.data

  return (
    <div className='flex flex-col gap-10'>
      <CollectionHero collection={collection} />
      <CollectionItems titles={collection.titles} />
    </div>
  )
}
