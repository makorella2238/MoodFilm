import Image from 'next/image'
import { Header } from '@/components/header/Header'
import { Suspense } from 'react'
import { ProfileView } from '@/components/profile/ProfileView'

export default function ProfilePage() {
  return (
    <main className="relative isolate min-h-dvh overflow-hidden pb-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-215">
        <Image
          src='/public-profile-bg.png'
          alt=''
          fill
          priority
          sizes='100vw'
          className='object-cover object-[center_20%]'
        />
        <div className='absolute inset-0 bg-linear-to-t from-base via-base/30 to-transparent' />
      </div>
      <div className='mx-auto flex w-full max-w-400 flex-col gap-8 px-6'>
        <Header />
        <Suspense>
          <ProfileView />
        </Suspense>
      </div>
    </main>
  )
}