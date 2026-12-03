'use client'

import { Eye, EyeOff } from 'lucide-react'
import { type ComponentProps, useState } from 'react'

import { cn } from '@/lib/cn'

interface Props extends ComponentProps<'input'> {
  error?: string
  isPassword?: boolean
}

export const Input = ({ error, isPassword, type, ref, ...props }: Props) => {
  const [isHidden, setIsHidden] = useState(true)

  return (
    <div className='flex flex-col gap-2'>
      <div
        className={cn(
          'flex h-14 items-center rounded-full border bg-card/40 px-5 backdrop-blur transition-colors focus-within:border-white/30',
          error ? 'border-danger' : 'border-secondary'
        )}
      >
        <input
          ref={ref}
          type={isPassword && isHidden ? 'password' : (type ?? 'text')}
          aria-invalid={!!error}
          className='min-w-0 flex-1 bg-transparent text-lg text-fg outline-none placeholder:text-fg-dim'
          {...props}
        />
        {isPassword && (
          <button
            type='button'
            onClick={() => setIsHidden(value => !value)}
            aria-label={isHidden ? 'Show password' : 'Hide password'}
            className='text-fg-dim transition-colors hover:text-fg'
          >
            {isHidden ? (
              <EyeOff className='size-5' />
            ) : (
              <Eye className='size-5' />
            )}
          </button>
        )}
      </div>
      {error && (
        <p
          role='alert'
          className='px-2 text-sm text-danger'
        >
          {error}
        </p>
      )}
    </div>
  )
}
