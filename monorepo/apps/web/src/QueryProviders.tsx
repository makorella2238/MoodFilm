'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'

import '@/lib/api'

export const QueryProvider = ({ children }: { children: React.ReactNode }) => {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            staleTime: 60_000 // 1 minute
          }
        }
      })
  )

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
