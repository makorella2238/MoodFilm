import Link from 'next/link'

import type { PublicProfileCollectionResponse } from '@app/api'

import { TitleCover } from '@/components/explore/TitleCover'

import { ProfileSection } from './ProfileSection'

interface Props {
  username: string
  collections: PublicProfileCollectionResponse[]
}

export const PublicCollections = ({ username, collections }: Props) => {
  if (!collections.length) return null

  return (
    <ProfileSection title='Public collections'>
      <ul className='grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4'>
        {collections.map(({ slug, name, coverUrl, titlesCount }) => (
          <li key={slug}>
            <Link
              href={`/collections/${username}/${slug}`}
              className='group relative block aspect-4/3 overflow-hidden rounded-2xl border border-white/10 bg-card'
            >
              <TitleCover
                src={coverUrl}
                alt=''
                sizes='(min-width: 1280px) 15vw, 33vw'
              />
              <div className='absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-linear-to-t from-base/90 via-base/50 to-transparent p-3 pt-6'>
                <p className='truncate text-sm font-medium text-fg'>{name}</p>
                <p className='text-xs text-fg-muted'>{titlesCount} titles</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </ProfileSection>
  )
}