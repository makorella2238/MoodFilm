import { ArrangementView, Host, RNHostView } from '@expo/ui/swift-ui'
import { arrangementViewStyle, frame } from '@expo/ui/swift-ui/modifiers'
import { useQueryClient } from '@tanstack/react-query'
import { router } from 'expo-router'
import { LogOut } from 'lucide-react-native'
import {
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions
} from 'react-native'

import { space } from '@app/tokens'

import { useCurrentUser, useMobileLogout } from '@app/api'

import { LoginRedirect } from '@/components/navigation/LoginRedirect'
import { DeleteAccount } from '@/components/screens/profile/DeleteAccount'
import { ProfileHeader } from '@/components/screens/profile/ProfileHeader'
import { ProfileMenuItem } from '@/components/screens/profile/ProfileMenuItem'
import { TasteInsight } from '@/components/screens/profile/TasteInsight'
import { PROFILE_MENU } from '@/components/screens/profile/profile-menu.data'
import { Screen } from '@/components/ui/Screen'

import { clearTokens, getRefreshToken } from '@/lib/tokens'

export default function Profile() {
  const queryClient = useQueryClient()
  const { data, isPending: isLoading, isError } = useCurrentUser()

  const { width } = useWindowDimensions()

  const isDuoLayout =
    Platform.OS === 'ios' && Number(Platform.Version) >= 27.1 && width >= 700

  const { mutate: logout, isPending } = useMobileLogout({
    mutation: {
      onSettled: async () => {
        await clearTokens()
        queryClient.clear()
        router.replace('/login')
      }
    }
  })

  const handleLogout = async () => {
    const refreshToken = await getRefreshToken()
    if (!refreshToken) return
    logout({ data: { refreshToken } })
  }

  if (isLoading) return <Screen />

  if (isError || !data) return <LoginRedirect />

  const profileContent = (
    <>
      <ProfileHeader
        name={data.data.username}
        avatarUrl={data.data.profile?.avatarUrl || ''}
      />
      <TasteInsight />
    </>
  )

  const menuContent = (
    <>
      {PROFILE_MENU.map(item => (
        <ProfileMenuItem
          {...item}
          key={item.label}
        />
      ))}

      <ProfileMenuItem
        icon={LogOut}
        label={isPending ? 'Logging out...' : 'Logout'}
        onPress={handleLogout}
        isLast
        isHideArrow
      />

      <DeleteAccount />
    </>
  )

  return (
    <Screen edges={['left', 'right']}>
      {isDuoLayout ? (
        <Host style={{ flex: 1 }}>
          <ArrangementView
            modifiers={[
              arrangementViewStyle('split'),
              frame({ maxWidth: Infinity, maxHeight: Infinity })
            ]}
          >
            <ArrangementView.Primary>
              <RNHostView>
                <ScrollView
                  style={{ flex: 1 }}
                  contentContainerStyle={styles.profileContent}
                  showsVerticalScrollIndicator={false}
                >
                  {profileContent}
                </ScrollView>
              </RNHostView>
            </ArrangementView.Primary>

            <ArrangementView.Secondary>
              <RNHostView>
                <ScrollView
                  style={{ flex: 1 }}
                  contentContainerStyle={styles.menuContent}
                  showsVerticalScrollIndicator={false}
                >
                  {menuContent}
                </ScrollView>
              </RNHostView>
            </ArrangementView.Secondary>
          </ArrangementView>
        </Host>
      ) : (
        <>
          {profileContent}

          <ScrollView
            style={styles.menu}
            contentContainerStyle={styles.menuContent}
            showsVerticalScrollIndicator={false}
          >
            {menuContent}
          </ScrollView>
        </>
      )}
    </Screen>
  )
}

const styles = StyleSheet.create({
  menu: {
    flex: 1
  },
  profileContent: {
    paddingBottom: space[4]
  },
  menuContent: {
    paddingHorizontal: space['layout-horizontal'],
    paddingTop: space[4],
    paddingBottom: space['bottom-before-tabs']
  }
})
