'use client'

import Link from 'next/link'

import { APP_NAME } from '@app/constants'

import { Button } from '@/components/ui'

import { useAuth } from '@/hooks/useAuth'

const NAV = [
  { label: 'Features', href: '/features' },
  { label: 'Explore', href: '/explore' },
  { label: 'Community', href: '/community' }
]

export const Header = () => {
  const { isAuthorized } = useAuth()

  return (
    <header className='relative flex items-center justify-between py-6'>
      <Link
        href='/'
        className='text-xl font-semibold'
      >
        {APP_NAME}
      </Link>
      <nav className='flex items-center gap-8 text-sm'>
        {NAV.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className='hidden text-fg-muted hover:text-fg sm:block'
          >
            {label}
          </Link>
        ))}
        <Button
          href={isAuthorized ? '/explore' : '/login'}
          className='h-auto px-5 py-2.5'
        >
          Get Started
        </Button>
      </nav>
    </header>
  )
}
