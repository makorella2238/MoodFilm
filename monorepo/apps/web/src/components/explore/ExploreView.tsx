'use client'

import { Input } from '@/components/ui/Input'

import { useExplore } from '@/hooks/useExplore'

import { FilterBar } from './FilterBar'
import { TitleResults } from './TitleResults'
import { TypeFilter } from './TypeFilter'

export const ExploreView = () => {
  const {
    query,
    setQuery,
    type,
    setType,
    filters,
    isSearching,
    items,
    isLoading,
    isError,
    refetch
  } = useExplore()

  return (
    <section className='flex flex-col gap-6'>
      <div className='flex flex-col gap-2'>
        <h1 className='text-4xl font-bold text-fg sm:text-5xl'>
          Discover Content
        </h1>
        <p className='max-w-md text-lg text-fg-muted'>
          Search and explore movies, TV shows, books, anime, and games across
          the entire catalog.
        </p>
      </div>

      <Input
        type='search'
        value={query}
        onChange={event => setQuery(event.target.value)}
        placeholder='Search for movies, shows, books, anime, games and more…'
        aria-label='Search titles'
        autoComplete='off'
      />

      <TypeFilter
        value={type}
        onChange={setType}
      />

      <FilterBar filters={filters} />

      <h2 className='text-lg font-semibold text-fg'>
        {isSearching ? 'Results' : 'Trending Now'}
      </h2>

      <TitleResults
        items={items}
        view={filters.view}
        isLoading={isLoading}
        isError={isError}
        emptyText={isSearching ? 'Nothing found' : 'No titles yet'}
        onRetry={refetch}
      />
    </section>
  )
}
