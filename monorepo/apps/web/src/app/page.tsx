import Image from 'next/image'

import { Header } from '@/components/header/Header'
import { Features } from '@/components/landing/Features'
import { Hero } from '@/components/landing/Hero'

import { fetchTrending } from '@/lib/trending'

const HERO_ITEMS = 6

export default async function Home() {
  const items = await fetchTrending().catch(error => {
    console.error(error)
    return []
  })

  return (
    <main className='relative isolate mx-auto flex h-dvh w-full max-w-[1600px] flex-col gap-6 overflow-hidden px-6 pb-6'>
      <div className='pointer-events-none absolute inset-y-0 left-[32%] right-[29%] -z-10 hidden lg:block'>
        <Image
          src='/girl.png'
          alt=''
          fill
          priority
          sizes='40vw'
          className='object-cover object-top'
        />
        <div className='absolute inset-0 bg-linear-to-t from-base via-transparent to-base/40' />
        <div className='absolute inset-0 bg-linear-to-r from-base via-transparent to-base' />
      </div>
      <Header />
      <Hero items={items.slice(0, HERO_ITEMS)} />
      <Features />
    </main>
  )
}
