import type { PublicProfileResponse } from '@app/api'
import Image from 'next/image'
import { formatDate } from '@app/utils'

interface Props {
  profile: PublicProfileResponse
}

export const ProfileHeader = ({ profile }: Props) => {
  const name = profile.displayName ?? profile.username
  const meta = [profile.country, `Joined ${formatDate(profile.createdAt)}`]
    .filter(Boolean)
    .join(' · ')

  return (
    <header className='flex flex-wrap items-center gap-6 sm:gap-8'>
      <div className='relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white/15 bg-card text-4xl font-semibold'>
        {profile.avatarUrl ? (
          <Image
            src={profile.avatarUrl}
            alt=''
            fill
            priority
            unoptimized
            sizes='128px'
            className='object-cover'
          />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </div>
      <div className='flex min-w-0 flex-1 flex-col gap-1.5'>
        <h1 className='truncate text-3xl font-semibold text-fg'>{name}</h1>
        <p className='text-sm text-fg-muted'>@{profile.username}</p>
        <p className='text-sm text-fg-dim'>{meta}</p>
        {profile.bio && (
          <p className='mt-2 max-w-xl text-sm text-fg-muted'>{profile.bio}</p>
        )}
      </div>
    </header>
  )
}