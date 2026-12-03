import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { AUTH_FORM_CONTENT } from '@app/constants'

import { type TAuthForm, authSchema } from '@app/schemas'

import { getApiErrorMessage, useMobileLogin } from '@app/api'

import { saveTokens } from '@/lib/tokens'

interface Props {
  onSuccess: () => void
}

const inputClass =
  'w-full rounded-md border border-border bg-card px-3 py-2 text-fg placeholder:text-fg-dim'

export const LoginForm = ({ onSuccess }: Props) => {
  const content = AUTH_FORM_CONTENT.login
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<TAuthForm>({ resolver: zodResolver(authSchema) })

  const { mutate, isPending, error, isError } = useMobileLogin({
    mutation: {
      onSuccess: async ({ data }) => {
        await saveTokens(data.accessToken, data.refreshToken)
        onSuccess()
      }
    }
  })

  return (
    <form
      className='flex flex-col gap-2'
      onSubmit={handleSubmit(data => mutate({ data }))}
    >
      <input
        type='email'
        placeholder='Email'
        autoComplete='email'
        className={inputClass}
        {...register('email')}
      />
      {errors.email && (
        <p className='text-xs text-danger'>{errors.email.message}</p>
      )}
      <input
        type='password'
        placeholder='Password'
        autoComplete='current-password'
        className={inputClass}
        {...register('password')}
      />
      {errors.password && (
        <p className='text-xs text-danger'>{errors.password.message}</p>
      )}
      {isError && (
        <p className='text-xs text-danger'>
          {getApiErrorMessage(error) ?? 'Login failed'}
        </p>
      )}
      <button
        type='submit'
        disabled={isPending}
        className='rounded-md bg-primary px-3 py-2 font-medium text-secondary disabled:opacity-50'
      >
        {isPending ? content.pending : content.submit}
      </button>
    </form>
  )
}
