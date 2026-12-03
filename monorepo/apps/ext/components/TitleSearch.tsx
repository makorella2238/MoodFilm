import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { useSearchTitles } from '@app/api'

import { useDebouncedValue } from '@app/hooks'

import { getPageTitle } from '@/lib/page-title'

import { TitleCard } from './TitleCard'
import { TitleSkeleton } from './TitleSkeleton'

const MIN_QUERY_LENGTH = 2

export const TitleSearch = () => {
  const [manualQuery, setManualQuery] = useState<string | null>(null)
  const debouncedManual = useDebouncedValue(manualQuery ?? '').trim()

  const { data: page, isPending: isPageLoading } = useQuery({
    queryKey: ['page-title'],
    queryFn: getPageTitle,
    staleTime: Infinity
  })

  const isManual = manualQuery !== null || (!!page && !page.isSupported)
  const q = isManual ? debouncedManual : (page?.title ?? '')
  const isEnabled = q.length >= MIN_QUERY_LENGTH

  const auto = !isManual && page
  const { data, isFetching, isError, refetch } = useSearchTitles(
    {
      q,
      ...(auto && {
        type: page.types,
        yearFrom: page.year && page.year - 1,
        yearTo: page.year && page.year + 1
      })
    },
    { query: { enabled: isEnabled } }
  )

  const result = data?.data
  const items = Array.isArray(result) ? result : []

  const best =
    items.find(item => item.name.toLowerCase() === q.toLowerCase()) ?? items[0]
  const visible = isManual ? items : best ? [best] : []

  const isLoading = isPageLoading || (isEnabled && isFetching)

  return (
    <section className='flex flex-col gap-3'>
      {isManual && (
        <input
          autoFocus
          value={manualQuery ?? ''}
          placeholder='Search movies, games, books...'
          className='w-full rounded-md border border-border bg-card px-3 py-2 text-fg placeholder:text-fg-dim'
          onChange={e => setManualQuery(e.target.value)}
        />
      )}
      {isLoading && <TitleSkeleton />}
      {isError && (
        <p className='text-xs text-danger'>
          Search failed.{' '}
          <button
            className='underline'
            onClick={() => refetch()}
          >
            Retry
          </button>
        </p>
      )}
      {!isLoading && !isError && isEnabled && !visible.length && (
        <p className='text-xs text-fg-dim'>Nothing found</p>
      )}
      {!isLoading &&
        visible.map(item => (
          <TitleCard
            key={item.key}
            item={item}
            source={auto ? page.source : undefined}
          />
        ))}
      {!isManual && !isPageLoading && (
        <button
          className='self-start text-xs text-fg-dim underline'
          onClick={() => setManualQuery(page?.title ?? '')}
        >
          Not it? Search manually
        </button>
      )}
    </section>
  )
}
