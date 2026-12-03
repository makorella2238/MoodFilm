import { cacheLife } from 'next/cache'

import { trendingTitles } from '@app/api'

import '@/lib/api'

export const fetchTrending = async () => {
  'use cache'
  cacheLife('hours')

  const { data } = await trendingTitles({ take: 6 })

  return data.filter(item => item.coverUrl)
}
