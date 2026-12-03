import type { TSort } from './explore.types'

export const MIN_QUERY_LENGTH = 2
export const TRENDING_TAKE = 24
export const MIN_YEAR = 1950

export const SORT_OPTIONS: { value: TSort; label: string }[] = [
  { value: 'popular', label: 'Sort by: Popular' },
  { value: 'rating', label: 'Sort by: Rating' },
  { value: 'newest', label: 'Sort by: Newest' }
]
