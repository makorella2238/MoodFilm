import type { DiscoverItemResponse, SearchSort } from '@app/api'

export type TSort = SearchSort

export type TViewMode = 'grid' | 'list'

export type TTitleCardItem = Pick<
  DiscoverItemResponse,
  'key' | 'name' | 'coverUrl' | 'type' | 'releaseDate' | 'rating' | 'genres'
>
