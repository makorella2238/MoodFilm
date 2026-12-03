import Image from 'next/image'
import { Suspense } from 'react'

import { CollectionView } from '@/components/collection/CollectionView'
import { Header } from '@/components/header/Header'

export default function CollectionPage() {
  return (
    <main className='relative isolate mx-auto flex min-h-dvh w-full max-w-400 flex-col gap-6 overflow-hidden px-6 pb-12'>
      <div className='pointer-events-none absolute inset-x-0 top-0 -z-10 h-170'>
        <Image
          src='/collection-bg.png'
          alt=''
          fill
          priority
          sizes='100vw'
          className='object-cover object-top opacity-60'
        />
        <div className='absolute inset-0 bg-linear-to-t from-base via-base/60 to-transparent' />
        <div className='absolute inset-0 bg-linear-to-r from-base via-base/40 to-transparent' />
      </div>
      <Header />
      <Suspense>
        <CollectionView />
      </Suspense>
    </main>
  )
}

