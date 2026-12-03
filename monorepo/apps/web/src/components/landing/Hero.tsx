import {
  BookOpen,
  Cat,
  Clapperboard,
  Gamepad2,
  type LucideIcon,
  Play,
  Tv
} from 'lucide-react'

import type { DiscoverItemResponse } from '@app/api'

import { PosterGrid } from './PosterGrid'
import { APP_STORE_URL } from '@/app.constants'
import { Button } from '@/components/ui/Button'

const CATEGORIES: { label: string; icon: LucideIcon }[] = [
  { label: 'Movies', icon: Clapperboard },
  { label: 'Series', icon: Tv },
  { label: 'Anime', icon: Cat },
  { label: 'Books', icon: BookOpen },
  { label: 'Games', icon: Gamepad2 }
]

interface Props {
  items: DiscoverItemResponse[]
}

export const Hero = ({ items }: Props) => (
  <section className='relative flex min-h-0 flex-1 items-center justify-between gap-12'>
    <div className='flex max-w-2xl flex-col items-start gap-6'>
      <span className='rounded-full border border-white/10 bg-card/60 px-4 py-1.5 text-xs text-fg-muted backdrop-blur'>
        All your worlds in one place
      </span>
      <h1 className='text-5xl font-bold leading-tight text-fg sm:text-7xl'>
        Watch. Read.
        <br />
        Play.{' '}
        <span className='bg-linear-to-r from-fg to-fg-dim bg-clip-text text-transparent'>
          Connect.
        </span>
      </h1>
      <p className='max-w-md text-lg text-fg-muted'>
        Your social network for movies, series, anime, books and games. Rate,
        track progress, build collections and share them with friends.
      </p>
      <ul className='flex gap-2'>
        {CATEGORIES.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className='flex h-11 items-center gap-2 rounded-full border border-white/10 bg-card/60 px-4 text-sm font-medium text-fg backdrop-blur'
          >
            <Icon className='size-4 text-fg-muted' />
            {label}
          </li>
        ))}
      </ul>
      <div className='flex flex-wrap gap-3'>
        <Button
          href={APP_STORE_URL}
          external
        >
          Get the app
        </Button>
        <Button
          href='/explore'
          variant='glass'
        >
          <Play className='size-4' />
          Explore
        </Button>
      </div>
    </div>
    <PosterGrid items={items} />
  </section>
)
