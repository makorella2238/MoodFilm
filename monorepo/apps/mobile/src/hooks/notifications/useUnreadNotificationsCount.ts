import { useMyNotifications } from '@app/api'

import { useAuth } from '../useAuth'

export function useUnreadNotificationsCount() {
  const { isAuthorized } = useAuth()

  const { data } = useMyNotifications(
    { take: 1, isUnread: 'true' },
    { query: { enabled: isAuthorized } }
  )

  return data?.status === 200 ? data.data.unreadCount : 0
}
