import { Suspense } from 'react'

import { ExploreView } from '@/components/explore/ExploreView'
import { Header } from '@/components/header/Header'

export default function ExplorePage() {
  return (
    <main className='mx-auto flex min-h-dvh w-full max-w-400 flex-col gap-6 px-6 pb-12'>
      <Header />
      <Suspense>
        <ExploreView />
      </Suspense>
    </main>
  )
}
