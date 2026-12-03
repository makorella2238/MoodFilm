import { useState } from 'react'

import type { GenreSlug } from '@app/api'

import type { TSort, TViewMode } from '@/components/explore/explore.types'

export const useExploreFilters = () => {
  // TODO: Objects
  const [genres, setGenres] = useState<GenreSlug[]>([])
  const [yearFrom, setYearFrom] = useState<number | null>(null)
  const [yearTo, setYearTo] = useState<number | null>(null)
  const [sort, setSort] = useState<TSort>('popular')
  const [view, setView] = useState<TViewMode>('grid')

  const toggleGenre = (genre: GenreSlug) =>
    setGenres(current =>
      current.includes(genre)
        ? current.filter(item => item !== genre)
        : [...current, genre]
    )

  const reset = () => {
    setGenres([])
    setYearFrom(null)
    setYearTo(null)
  }

  return {
    genres,
    yearFrom,
    yearTo,
    sort,
    view,
    hasFilters: genres.length > 0 || yearFrom !== null || yearTo !== null,
    toggleGenre,
    setYearFrom,
    setYearTo,
    setSort,
    setView,
    reset
  }
}

export type TExploreFilters = ReturnType<typeof useExploreFilters>
