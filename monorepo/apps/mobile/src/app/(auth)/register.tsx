import { useQueryClient } from '@tanstack/react-query'
import { type Href, router, useLocalSearchParams } from 'expo-router'

import { useMobileRegister } from '@app/api'

import { AuthForm } from '@/components/screens/auth/AuthForm'

import { saveTokens } from '@/lib/tokens'

export default function Register() {
  const queryClient = useQueryClient()
  const { redirect } = useLocalSearchParams<{
    redirect?: Extract<Href, string>
  }>()

  const { mutate, isPending, error } = useMobileRegister({
    mutation: {
      onSuccess: async ({ data: { accessToken, refreshToken } }) => {
        await saveTokens(accessToken, refreshToken)

        queryClient.clear()
        await queryClient.resetQueries()

        if (redirect) {
          router.back()
          router.push(redirect)
          return
        }

        router.replace('/')
      }
    }
  })

  return (
    <AuthForm
      type='register'
      error={error}
      isPending={isPending}
      onSubmit={data => mutate({ data })}
    />
  )
}
