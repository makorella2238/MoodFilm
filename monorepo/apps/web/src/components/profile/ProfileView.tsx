
import { usePublicProfileByUsername } from '@app/api'

import { Button } from '@/components/ui'

import { ShareLinkButton } from '@/components/collection/ShareLinkButton'

import { ProfileHeader } from './ProfileHeader'
import { ProfileSkeleton } from './ProfileSkeleton'
import { ProfileStats } from './ProfileStats'
import { PublicCollections } from './PublicCollections'
import { RecentTitles } from './RecentTitles'
import { TasteDna } from './TasteDna'
import { TopGenres } from './TopGenres'
import { useParams } from 'next/navigation'

export const ProfileView = () => {
  const { username } = useParams<{ username: string }>()
  const { data, isPending, isError, refetch } =
    usePublicProfileByUsername(username)

  if (isPending) {
    return <ProfileSkeleton />
  }

  if (isError || data.status !== 200) {
    return (
      <div
        role='alert'
        className='flex flex-col items-center gap-4 py-24'
      >
        <p className='text-sm text-fg-muted'>
          Profile not found or it is private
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

  const profile = data.data

  return (
    <div className='grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]'>
      <div className='flex min-w-0 flex-col gap-8 lg:pt-10'>
        <ProfileHeader profile={profile} />
        <ProfileStats byType={profile.taste.byType} />
        <RecentTitles titles={profile.recentTitles ?? []} />
        <PublicCollections
          username={profile.username}
          collections={profile.publicCollections ?? []}
        />
      </div>
      <div className='flex min-w-0 flex-col gap-6'>
        <div className='flex justify-end'>
          <ShareLinkButton label='Share profile' />
        </div>
        {profile.taste.totalEntries > 0 && (
          <>
            <TasteDna taste={profile.taste} />
            <TopGenres genres={profile.taste.favoriteGenres} />
          </>
        )}
      </div>
    </div>
  )
}