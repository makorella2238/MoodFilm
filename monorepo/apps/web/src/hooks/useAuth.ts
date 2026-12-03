import { useCurrentUser } from '@app/api'

export const useAuth = () => {
  const { data: me, isPending } = useCurrentUser()
  const isAuthorized = me?.status === 200

  return {
    isAuthorized,
    isPending,
    user: isAuthorized ? me.data : null
  }
}
