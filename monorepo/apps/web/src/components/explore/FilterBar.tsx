import { Button } from '@/components/ui'

import { Select } from '@/components/ui/Select'

import type { TExploreFilters } from '@/hooks/useExploreFilters'

import { GenreFilter } from './GenreFilter'
import { ViewToggle } from './ViewToggle'
import { YearSelect } from './YearSelect'
import { SORT_OPTIONS } from './explore.constants'

interface Props {
  filters: TExploreFilters
}

export const FilterBar = ({ filters }: Props) => (
  <div className='flex flex-wrap items-center gap-2'>
    <GenreFilter
      selected={filters.genres}
      onToggle={filters.toggleGenre}
    />
    <YearSelect
      label='From'
      value={filters.yearFrom}
      maxYear={filters.yearTo}
      onChange={filters.setYearFrom}
    />
    <YearSelect
      label='To'
      value={filters.yearTo}
      minYear={filters.yearFrom}
      onChange={filters.setYearTo}
    />
    <Select
      label='Sort'
      value={filters.sort}
      options={SORT_OPTIONS}
      onChange={filters.setSort}
    />
    {filters.hasFilters && (
      <Button
        variant='glass'
        onClick={filters.reset}
        className='h-10 px-5 text-sm'
      >
        Reset
      </Button>
    )}
    <div className='ml-auto'>
      <ViewToggle
        value={filters.view}
        onChange={filters.setView}
      />
    </div>
  </div>
)
