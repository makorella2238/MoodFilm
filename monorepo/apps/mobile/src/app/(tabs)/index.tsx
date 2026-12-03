import { ArrangementView, Host, RNHostView } from '@expo/ui/swift-ui'
import { arrangementViewStyle, frame } from '@expo/ui/swift-ui/modifiers'
import { router } from 'expo-router'
import { useState } from 'react'
import {
  type LayoutChangeEvent,
  Platform,
  View,
  useWindowDimensions
} from 'react-native'
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue
} from 'react-native-reanimated'
import { SafeAreaView } from 'react-native-safe-area-context'

import { space } from '@app/tokens'

import { useTrendingTitles } from '@app/api'

import { SectionCarousel, TitleCard } from '@/components/elements'
import { HomeHeader } from '@/components/screens/home/HomeHeader'
import { HomeHeroSlider } from '@/components/screens/home/HomeHeroSlider'
import { Screen } from '@/components/ui/Screen'

import { useAiTopPicks } from '@/hooks/useAiTopPicks'

export default function Index() {
  const { width, height } = useWindowDimensions()
  const scrollY = useSharedValue(0)
  const { data } = useTrendingTitles({ take: 20 })

  const [heroSize, setHeroSize] = useState({ width: 0, height: 0 })

  const isDuoLayout =
    Platform.OS === 'ios' &&
    Number(Platform.Version) >= 27.1 &&
    width >= 600 &&
    height >= 600

  const items = data?.data ?? []
  const heroItems = items.slice(0, 5)
  const topPicksForYouItems = useAiTopPicks(items.slice(5, 12))
  const trendingItems = items.slice(12, 20)

  const scrollHandler = useAnimatedScrollHandler(event => {
    scrollY.set(event.contentOffset.y)
  })

  const onHeroLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout
    setHeroSize(previous =>
      previous.width === width && previous.height === height
        ? previous
        : { width, height }
    )
  }

  const sections = (
    <SafeAreaView edges={['left', 'right']}>
      <SectionCarousel
        title='Top picks for you'
        onPressArrow={() => router.push('/ai-picker')}
      >
        {topPicksForYouItems.map(title => (
          <TitleCard
            key={title.key}
            title={title}
            onPress={() => router.push(`/title/${title.key}`)}
          />
        ))}
      </SectionCarousel>

      <SectionCarousel
        title='Popular now'
        onPressArrow={() => {}}
      >
        {trendingItems.map(title => (
          <TitleCard
            key={title.key}
            title={title}
            onPress={() => router.push(`/title/${title.key}`)}
          />
        ))}
      </SectionCarousel>
    </SafeAreaView>
  )

  if (isDuoLayout) {
    return (
      <Screen edges={[]}>
        <Host
          style={{ flex: 1 }}
          ignoreSafeArea='all'
        >
          <ArrangementView
            modifiers={[
              arrangementViewStyle('split'),
              frame({ maxWidth: Infinity, maxHeight: Infinity })
            ]}
          >
            <ArrangementView.Primary>
              <RNHostView>
                <View
                  style={{ flex: 1 }}
                  onLayout={onHeroLayout}
                >
                  {heroSize.width > 0 &&
                    heroSize.height > 0 &&
                    !!heroItems.length && (
                      <HomeHeroSlider
                        items={heroItems}
                        viewportWidth={heroSize.width}
                        viewportHeight={heroSize.height}
                      />
                    )}

                  <HomeHeader scrollY={scrollY} />
                </View>
              </RNHostView>
            </ArrangementView.Primary>

            <ArrangementView.Secondary>
              <RNHostView>
                <Animated.ScrollView
                  style={{ flex: 1 }}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{
                    paddingBottom: space['bottom-before-tabs']
                  }}
                >
                  {sections}
                </Animated.ScrollView>
              </RNHostView>
            </ArrangementView.Secondary>
          </ArrangementView>
        </Host>
      </Screen>
    )
  }

  return (
    <Screen edges={[]}>
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingBottom: space['bottom-before-tabs']
        }}
      >
        {!!heroItems.length && <HomeHeroSlider items={heroItems} />}
        {sections}
      </Animated.ScrollView>

      <HomeHeader scrollY={scrollY} />
    </Screen>
  )
}
