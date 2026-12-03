import { type VariantProps, cva } from 'class-variance-authority'
import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'

import { cn } from '@/lib/cn'

const buttonVariants = cva(
  'flex h-14 items-center gap-2 rounded-full px-8 font-semibold',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-secondary',
        glass: 'border border-white/10 bg-card/60 text-fg backdrop-blur'
      }
    },
    defaultVariants: {
      variant: 'primary'
    }
  }
)

type Props = VariantProps<typeof buttonVariants> &
  (
    | (ComponentPropsWithoutRef<'button'> & {
        href?: never
        external?: never
      })
    | (ComponentPropsWithoutRef<'a'> & {
        href: string
        external?: boolean
      })
  )

export const Button = ({ variant, className, ...props }: Props) => {
  const classes = cn(buttonVariants({ variant }), className)

  if (props.href === undefined) {
    return (
      <button
        type='button'
        {...props}
        className={classes}
      />
    )
  }

  const { external, ...linkProps } = props
  const Component = external ? 'a' : Link

  return (
    <Component
      {...linkProps}
      className={classes}
    />
  )
}
