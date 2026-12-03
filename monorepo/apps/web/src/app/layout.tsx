import type { Metadata } from 'next'

import { APP_NAME } from '@app/constants'

import './globals.css'
import { QueryProvider } from '@/QueryProviders'

export const metadata: Metadata = {
  title: `${APP_NAME} — Watch. Read. Play. Connect.`,
  description: 'Your social network for movies, series, anime, books and games.'
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      className='h-full antialiased'
    >
      <body className='flex min-h-full flex-col'>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  )
}
