'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'

import { AUTH_FORM_CONTENT } from '@app/constants'

import { type TAuthForm, authSchema } from '@app/schemas'

import { getApiErrorMessage, useLogin, useRegister } from '@app/api'

import { Button } from '@/components/ui'

import { Input } from '@/components/ui/Input'

import { getSafeRedirect, setAccessToken } from '@/lib/auth'

interface Props {
  mode: keyof typeof AUTH_FORM_CONTENT
}

export const AuthForm = ({ mode }: Props) => {
  const router = useRouter()
  const queryClient = useQueryClient()
  const redirect = getSafeRedirect(useSearchParams().get('redirect'))
  const content = AUTH_FORM_CONTENT[mode]

  const handleSuccess = ({ data }: { data: { accessToken: string } }) => {
    setAccessToken(data.accessToken)
    queryClient.clear()
    router.replace(redirect)
  }

  const login = useLogin({ mutation: { onSuccess: handleSuccess } })
  const register = useRegister({ mutation: { onSuccess: handleSuccess } })
  const { mutate, isPending, isError, error } =
    mode === 'login' ? login : register

  const {
    register: field,
    handleSubmit,
    formState: { errors }
  } = useForm<TAuthForm>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: '', password: '' }
  })

  return (
    <form
      onSubmit={handleSubmit(data => mutate({ data }))}
      noValidate
      className='flex w-full max-w-md flex-col gap-4 rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur'
    >
      <h1 className='mb-2 text-center text-3xl font-bold text-fg'>
        {content.title}
      </h1>

      <Input
        type='email'
        placeholder='Email'
        autoComplete='email'
        autoFocus
        error={errors.email?.message}
        {...field('email')}
      />

      <Input
        isPassword
        placeholder='Password'
        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
        error={errors.password?.message}
        {...field('password')}
      />

      {isError && (
        <p
          role='alert'
          className='px-2 text-center text-sm text-danger'
        >
          {getApiErrorMessage(error) ?? 'Something went wrong'}
        </p>
      )}

      <Button
        type='submit'
        disabled={isPending}
        className='w-full justify-center disabled:opacity-60'
      >
        {isPending ? content.pending : content.submit}
      </Button>

      <p className='text-center text-sm text-fg-muted'>
        {content.footerText}{' '}
        <Link
          href={{
            pathname: content.footerHref,
            query: redirect === '/' ? undefined : { redirect }
          }}
          className='font-semibold text-fg hover:underline'
        >
          {content.footerAction}
        </Link>
      </p>
    </form>
  )
}
