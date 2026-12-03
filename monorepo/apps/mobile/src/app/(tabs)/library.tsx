import { router } from 'expo-router'
import { Layers } from 'lucide-react-native'
import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import type { TLibraryStatus } from '@app/types'

import { colors, fontSize, space } from '@app/tokens'

import {
  useCurrentUser,
  useLibraryTitlesInfinite,
  useMyTasteStats
} from '@app/api'

import { useDebouncedValue } from '@app/hooks'

import { ScrollBlurBackground, SearchField } from '@/components/ui'

import { LoginRedirect } from '@/components/navigation/LoginRedirect'
import { LibraryCard } from '@/components/screens/library/LibraryCard'
import { StatusFilter } from '@/components/screens/library/StatusFilter'
import { GlassIconButton } from '@/components/ui/GlassIconButton'
import { Screen } from '@/components/ui/Screen'
import { ScreenTitle } from '@/components/ui/ScreenTitle'

import { useGridLayout } from '@/hooks'

export default function Library() {
  const [status, setStatus] = useState<TLibraryStatus | null>(null)
  const [search, setSearch] = useState('')

  const [headerHeight, setHeaderHeight] = useState(0)

  const { top } = useSafeAreaInsets()
  const { columns, cardWidth, paddingLeft, paddingRight } = useGridLayout()
  const scrollY = useSharedValue(0)

  const searchTerm = useDebouncedValue(search.trim())

  const { data: me, isLoading, isError } = useCurrentUser()

  const { data: tasteStats } = useMyTasteStats({
    query: { enabled: !!me }
  })

  const { data, isPending, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useLibraryTitlesInfinite(
      {
        status: status ? [status] : undefined,
        searchTerm: searchTerm || undefined,
        take: 30
      },
      {
        query: {
          enabled: !!me,
          initialPageParam: 0,
          getNextPageParam: (lastPage, allPages) =>
            lastPage.data.isHasMore ? allPages.length * 30 : undefined
        }
      }
    )

  const scrollHandler = useAnimatedScrollHandler(event => {
    scrollY.set(event.contentOffset.y)
  })

  const entries = data?.pages.flatMap(page => page.data.items) ?? []

  const onEndReached = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }

  if (isLoading) return <Screen />

  if (isError || !me) return <LoginRedirect />

  return (
    <View style={styles.root}>
      <Animated.FlatList
        data={entries}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <LibraryCard
            entry={item}
            width={cardWidth}
          />
        )}
        key={columns}
        numColumns={columns}
        contentContainerStyle={[
          styles.list,
          {
            paddingTop: headerHeight,
            paddingLeft,
            paddingRight
          }
        ]}
        columnWrapperStyle={styles.row}
        ListEmptyComponent={
          isPending ? undefined : (
            <Text style={styles.empty}>
              {searchTerm ? 'Nothing found' : 'Nothing here yet'}
            </Text>
          )
        }
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        contentInsetAdjustmentBehavior='never'
        keyboardDismissMode='on-drag'
      />

      <View
        style={styles.header}
        pointerEvents='box-none'
        onLayout={event => setHeaderHeight(event.nativeEvent.layout.height)}
      >
        <View
          style={[
            styles.title,
            {
              paddingTop: Math.max(top, space[6]),
              paddingLeft,
              paddingRight
            }
          ]}
        >
          <ScrollBlurBackground scrollY={scrollY} />
          <ScreenTitle
            action={
              <GlassIconButton
                icon={Layers}
                accessibilityLabel='Collections'
                onPress={() => {
                  router.push('/collections')
                }}
              />
            }
          >
            Library
          </ScreenTitle>
          <SearchField
            value={search}
            onChangeText={setSearch}
            placeholder='Search your library'
          />
        </View>

        <View style={{ paddingLeft, paddingRight }}>
          <StatusFilter
            value={status}
            onChange={setStatus}
            counts={tasteStats?.data.byStatus ?? {}}
            total={tasteStats?.data.totalEntries ?? 0}
          />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg.base
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  },
  title: {
    overflow: 'hidden',
    gap: space[2],
    paddingBottom: space[2]
  },
  list: {
    gap: space[3],
    paddingHorizontal: space['layout-horizontal'],
    paddingBottom: space['bottom-before-tabs']
  },
  row: { gap: space[3] },
  empty: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center'
  }
})
