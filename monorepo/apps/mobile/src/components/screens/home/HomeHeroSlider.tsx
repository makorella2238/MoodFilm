import { LinearGradient } from 'expo-linear-gradient'
import { router } from 'expo-router'
import { Play } from 'lucide-react-native'
import { useState } from 'react'
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native'
import { StyleSheet, View, useWindowDimensions } from 'react-native'
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedScrollHandler,
  useSharedValue
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { space } from '@app/tokens'

import type { DiscoverItemResponse } from '@app/api'

import { Button } from '@/components/ui'

import { HERO_GRADIENT, TitleInfo } from '@/components/elements'

import { HomeHeroLibraryButton } from './HomeHeroLibraryButton'
import { HomeHeroSlide } from './HomeHeroSlide'
import { PaginationDot } from './PaginationDot'

interface Props {
  items: DiscoverItemResponse[]
  viewportWidth?: number
  viewportHeight?: number
}

export function HomeHeroSlider({
  items,
  viewportWidth,
  viewportHeight
}: Props) {
  const window = useWindowDimensions()
  const [index, setIndex] = useState(0)

  const width = viewportWidth ?? window.width
  const isWide = window.width >= 700 && window.width > window.height

  const { left, right } = useSafeAreaInsets()

  const height =
    viewportHeight ?? (isWide ? window.height * 0.6 : window.width * 1.4)

  const current = items[index]
  const scrollX = useSharedValue(0)

  const scrollHandler = useAnimatedScrollHandler(event => {
    scrollX.set(event.contentOffset.x)
  })

  const onMomentumScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    setIndex(Math.round(event.nativeEvent.contentOffset.x / width))
  }

  return (
    <View style={{ height }}>
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        onMomentumScrollEnd={onMomentumScrollEnd}
        scrollEventThrottle={16}
      >
        {items.map((item, i) => (
          <HomeHeroSlide
            key={item.key}
            item={item}
            index={i}
            width={width}
            height={height}
            scrollX={scrollX}
          />
        ))}
      </Animated.ScrollView>

      <LinearGradient
        colors={HERO_GRADIENT.colors}
        locations={HERO_GRADIENT.locations}
        style={StyleSheet.absoluteFill}
        pointerEvents='none'
      />

      <View
        style={[
          styles.content,
          {
            paddingLeft: left + space['layout-horizontal'],
            paddingRight: right + space['layout-horizontal']
          }
        ]}
        pointerEvents='box-none'
      >
        <Animated.View
          key={current?.key}
          entering={FadeIn.duration(400)}
          exiting={FadeOut.duration(200)}
          style={{ gap: space[2] }}
          pointerEvents='none'
        >
          <TitleInfo
            name={current?.name || ''}
            meta={current?.genres?.slice(0, 3).join(' · ')}
            description='When an overachieving college senior makes a wrong turn...'
          />
        </Animated.View>

        <View
          style={styles.bottom}
          pointerEvents='box-none'
        >
          <View style={styles.actions}>
            <Button
              icon={Play}
              onPress={() => {
                router.push(`/title/${current?.key}`)
              }}
            >
              Watch Movie
            </Button>

            {current?.key && <HomeHeroLibraryButton titleKey={current.key} />}
          </View>

          <View style={styles.dots}>
            {items.map((item, index) => (
              <PaginationDot
                key={item.key}
                index={index}
                width={width}
                scrollX={scrollX}
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  content: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingBottom: space[4],
    gap: space[2]
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: space[3]
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3]
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2]
  }
})
