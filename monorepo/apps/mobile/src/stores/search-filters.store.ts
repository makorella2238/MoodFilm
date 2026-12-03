import { create } from 'zustand'

import type { GenreSlug } from '@app/api'

interface ISearchFilters {
  genres: GenreSlug[]
  yearFrom: number | null
  yearTo: number | null
}

interface ISearchFiltersStore extends ISearchFilters {
  toggleGenre: (genre: GenreSlug) => void
  setYearFrom: (year: number | null) => void
  setYearTo: (year: number | null) => void
  reset: () => void
}

const INITIAL_FILTERS: ISearchFilters = {
  genres: [],
  yearFrom: null,
  yearTo: null
}

export const useSearchFiltersStore = create<ISearchFiltersStore>()(set => ({
  ...INITIAL_FILTERS,
  toggleGenre: genre =>
    set(({ genres }) => ({
      genres: genres.includes(genre)
        ? genres.filter(item => item !== genre)
        : [...genres, genre]
    })),
  setYearFrom: yearFrom => set({ yearFrom }),
  setYearTo: yearTo => set({ yearTo }),
  reset: () => set(INITIAL_FILTERS)
}))
