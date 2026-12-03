import { keepPreviousData } from '@tanstack/react-query'
import { useState } from 'react'

import type { TTitleType } from '@app/constants'

import { useSearchTitles, useTrendingTitles } from '@app/api'

import { useDebouncedValue } from '@app/hooks'

import {
  MIN_QUERY_LENGTH,
  TRENDING_TAKE
} from '@/components/explore/explore.constants'
import type { TTitleCardItem } from '@/components/explore/explore.types'

import { useExploreFilters } from './useExploreFilters'

export const useExplore = () => {
  const [query, setQuery] = useState('')
  const [type, setType] = useState<TTitleType | null>(null)

  const filters = useExploreFilters()
  const { genres, yearFrom, yearTo, sort } = filters

  const debouncedQuery = useDebouncedValue(query.trim())
  const isSearching = debouncedQuery.length >= MIN_QUERY_LENGTH

  const params = {
    type: type ? [type] : undefined,
    genre: genres.length ? genres : undefined,
    yearFrom: yearFrom ?? undefined,
    yearTo: yearTo ?? undefined,
    sort
  }

  const search = useSearchTitles(
    { q: debouncedQuery, ...params },
    { query: { enabled: isSearching, placeholderData: keepPreviousData } }
  )
  const trending = useTrendingTitles(
    { take: TRENDING_TAKE, ...params },
    { query: { placeholderData: keepPreviousData } }
  )

  const searchItems = search.data?.status === 200 ? search.data.data : []
  const items: TTitleCardItem[] = isSearching
    ? searchItems
    : (trending.data?.data ?? [])

  const isRateLimited =
    isSearching && search.data !== undefined && search.data.status !== 200

  return {
    query,
    setQuery,
    type,
    setType,
    filters,
    isSearching,
    items,
    isLoading: isSearching ? search.isFetching : trending.isFetching,
    isError: isRateLimited || (isSearching ? search.isError : trending.isError),
    refetch: () => (isSearching ? search.refetch() : trending.refetch())
  }
}
