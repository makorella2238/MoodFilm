import { useEffect, useState } from 'react'

import { APP_NAME } from '@app/constants'

import { LoginForm } from '@/components/LoginForm'
import { TitleSearch } from '@/components/TitleSearch'

import { configureExtensionApi } from '@/lib/api'
import { clearTokens, getAccessToken } from '@/lib/tokens'

export const App = () => {
  const [isAuth, setIsAuth] = useState<boolean | null>(null)

  useEffect(() => {
    configureExtensionApi(() => setIsAuth(false))
    getAccessToken().then(token => setIsAuth(!!token))
  }, [])

  if (isAuth === null) return null

  return (
    <main className='flex flex-col gap-3 p-3'>
      <header className='flex items-center gap-2'>
        <img
          src='/icon/48.png'
          alt=''
          className='size-7 rounded-sm'
        />
        <h1 className='flex-1 text-lg font-semibold'>{APP_NAME}</h1>
        {isAuth && (
          <button
            aria-label='Log out'
            className='rounded-sm p-1 text-fg-dim hover:text-fg'
            onClick={async () => {
              await clearTokens()
              setIsAuth(false)
            }}
          >
            <svg
              viewBox='0 0 24 24'
              className='size-5'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' />
              <path d='m16 17 5-5-5-5' />
              <path d='M21 12H9' />
            </svg>
          </button>
        )}
      </header>
      {isAuth ? (
        <TitleSearch />
      ) : (
        <LoginForm onSuccess={() => setIsAuth(true)} />
      )}
    </main>
  )
}
