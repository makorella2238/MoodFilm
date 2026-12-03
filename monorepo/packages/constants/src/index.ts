import type {
  LibraryEntryResponseStatus,
  TitleListItemResponseType
} from '@app/api'

export const STATUS_LABELS: Record<LibraryEntryResponseStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  ON_HOLD: 'On Hold',
  DROPPED: 'Dropped'
}

export const TYPE_LABELS: Record<TitleListItemResponseType, string> = {
  MOVIE: 'Movie',
  TV_SHOW: 'Series',
  GAME: 'Game',
  BOOK: 'Book',
  ANIME: 'Anime'
}

export type TTitleType = keyof typeof TYPE_LABELS

export const ACCESS_TOKEN = 'accessToken'
export const REFRESH_TOKEN = 'refreshToken'

export const LIBRARY_STATUSES = Object.keys(
  STATUS_LABELS
) as LibraryEntryResponseStatus[]

export * from './app.constants'
export * from './auth-form.constants'
export * from './library.constants'
export * from './rating-sources.constants'
export * from './reviews.constants'
export * from './role.constants'
export * from './title.constants'
