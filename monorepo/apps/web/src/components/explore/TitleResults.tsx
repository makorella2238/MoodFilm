import { Button } from '@/components/ui'

import type { TTitleCardItem, TViewMode } from './explore.types'
import { TitleGrid, TitleGridSkeleton } from './grid/TitleGrid'
import { TitleTable } from './table/TitleTable'

interface Props {
  items: TTitleCardItem[]
  view: TViewMode
  isLoading: boolean
  isError: boolean
  emptyText: string
  onRetry: () => void
}

export const TitleResults = ({
  items,
  view,
  isLoading,
  isError,
  emptyText,
  onRetry
}: Props) => {
  if (items.length > 0) {
    return view === 'list' ? (
      <TitleTable items={items} />
    ) : (
      <TitleGrid items={items} />
    )
  }

  if (isLoading) return <TitleGridSkeleton />

  if (isError) {
    return (
      <div
        role='alert'
        className='flex flex-col items-center gap-4 py-16'
      >
        <p className='text-sm text-fg-muted'>Failed to load titles</p>
        <Button
          variant='glass'
          onClick={onRetry}
          className='h-10 px-5 text-sm'
        >
          Try again
        </Button>
      </div>
    )
  }

  return <p className='py-16 text-center text-sm text-fg-muted'>{emptyText}</p>
}
