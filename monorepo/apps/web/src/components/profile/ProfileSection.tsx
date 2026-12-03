import type { ReactNode } from 'react'

interface Props {
  title: string
  children: ReactNode
}

export const ProfileSection = ({ title, children }: Props) => (
  <section className='flex flex-col gap-4'>
    <h2 className='flex items-center gap-3 text-lg font-semibold text-fg'>
      <span className='h-5 w-1 rounded-full bg-accent' />
      {title}
    </h2>
    {children}
  </section>
)