import type { TitleListItemResponse } from '@app/api'

import { TitleCard } from '@/components/explore/grid/TitleCard'

import { ProfileSection } from './ProfileSection'

interface Props {
  titles: TitleListItemResponse[]
}

export const RecentTitles = ({ titles }: Props) => {
  if (!titles.length) return null

  return (
    <ProfileSection title='Recently added'>
      <ul className='flex gap-3 overflow-x-auto pb-2'>
        {titles.map((title) => (
          <li
            key={title.id}
            className='w-36 shrink-0'
          >
            <TitleCard item={title} />
          </li>
        ))}
      </ul>
    </ProfileSection>
  )
}