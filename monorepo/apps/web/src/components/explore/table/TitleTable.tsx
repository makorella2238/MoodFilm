import { TITLE_META_GENRES_LIMIT, TYPE_LABELS } from '@app/constants'

import { getReleaseYear } from '@app/utils'

import { TitleCover } from '../TitleCover'
import { TitleRating } from '../TitleRating'
import { TTitleCardItem } from '../explore.types'

const COLUMNS = [
  { label: 'Title', className: '' },
  { label: 'Type', className: '' },
  { label: 'Genre', className: 'hidden md:table-cell' },
  { label: 'Rating', className: '' },
  { label: 'Year', className: 'hidden sm:table-cell' }
]

interface Props {
  items: TTitleCardItem[]
}

export const TitleTable = ({ items }: Props) => (
  <div className='overflow-hidden rounded-2xl border border-white/10 bg-card/40 backdrop-blur'>
    <table className='w-full text-left text-sm'>
      <thead className='text-fg-muted'>
        <tr>
          {COLUMNS.map(({ label, className }) => (
            <th
              key={label}
              scope='col'
              className={`p-3 font-normal ${className}`}
            >
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.map(item => (
          <tr
            key={item.key}
            className='border-t border-white/10'
          >
            <td className='p-3'>
              <div className='flex items-center gap-4'>
                <div className='relative h-14 w-10 shrink-0 overflow-hidden rounded-md bg-card'>
                  <TitleCover
                    src={item.coverUrl}
                    alt=''
                    sizes='40px'
                  />
                </div>
                <span className='min-w-0 truncate font-medium text-fg'>
                  {item.name}
                </span>
              </div>
            </td>
            <td className='p-3 text-fg-muted'>{TYPE_LABELS[item.type]}</td>
            <td className='hidden p-3 text-fg-muted md:table-cell'>
              {item.genres.slice(0, TITLE_META_GENRES_LIMIT).join(', ')}
            </td>
            <td className='p-3 text-fg-muted'>
              <TitleRating rating={item.rating} />
            </td>
            <td className='hidden p-3 text-fg-muted sm:table-cell'>
              {getReleaseYear(item.releaseDate)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
