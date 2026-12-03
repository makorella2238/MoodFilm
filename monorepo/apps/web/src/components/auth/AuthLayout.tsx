import { ChevronLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export const AuthLayout = ({ children }: { children: React.ReactNode }) => (
  <main className='relative isolate flex min-h-dvh items-center justify-center overflow-hidden px-6'>
    <div className='absolute inset-y-0 left-[30%] right-[30%] -z-10 opacity-50'>
      <Image
        src='/girl.png'
        alt=''
        fill
        priority
        sizes='40vw'
        className='object-cover object-top'
      />
    </div>
    <div className='absolute inset-0 -z-10 bg-linear-to-t from-base via-base/60 to-base/80' />
    <div className='absolute inset-y-0 left-0 -z-10 w-[35%] bg-linear-to-r from-base to-transparent' />
    <div className='absolute inset-y-0 right-0 -z-10 w-[35%] bg-linear-to-l from-base to-transparent' />
    <Link
      href='/'
      aria-label='Back'
      className='absolute left-6 top-6 flex size-11 items-center justify-center rounded-full border border-white/10 bg-card/60 text-fg backdrop-blur transition-transform active:scale-95'
    >
      <ChevronLeft className='size-5' />
    </Link>
    {children}
  </main>
)
