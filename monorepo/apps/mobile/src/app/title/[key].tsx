import { ArrangementView, Host, RNHostView } from '@expo/ui/swift-ui'
import { arrangementViewStyle, frame } from '@expo/ui/swift-ui/modifiers'
import { LinearGradient } from 'expo-linear-gradient'
import { router, useLocalSearchParams } from 'expo-router'
import { ChevronLeft } from 'lucide-react-native'
import { useState } from 'react'
import {
  Platform,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions
} from 'react-native'
import Animated from 'react-native-reanimated'
import { SafeAreaView } from 'react-native-safe-area-context'

import { colors, space } from '@app/tokens'

import { useTitle } from '@app/api'

import { FloatingButton, Screen } from '@/components/ui'

import { HeroBackdrop, SectionCarousel, TitleCard } from '@/components/elements'
import {
  ReviewsSection,
  TitleActions,
  TitleContent
} from '@/components/screens/detail'
import { AiSummary } from '@/components/screens/detail/AiSummary'
import { TitleError } from '@/components/screens/detail/TitleError'

import { useHeroParallax } from '@/hooks'

export default function TitleDetail() {
  const { key } = useLocalSearchParams<{ key: string }>()
  const { data, isPending, refetch } = useTitle(key)

  const { width, height } = useWindowDimensions()
  const [panelHeight, setPanelHeight] = useState(0)

  const isDuoLayout =
    Platform.OS === 'ios' &&
    Number(Platform.Version) >= 27.1 &&
    width >= 600 &&
    height >= 600

  const { heroHeight, heroStyle, scrollHandler } = useHeroParallax()

  if (isPending) return <Screen />

  if (!data || data.status !== 200) {
    return (
      <Screen>
        <FloatingButton
          icon={ChevronLeft}
          side='left'
          iconOffset={-2}
          onPress={router.back}
          accessibilityLabel='Go back'
        />
        <TitleError onRetry={refetch} />
      </Screen>
    )
  }

  const title = data.data

  const details = (
    <>
      <TitleContent title={title} />
      <TitleActions titleKey={title.key} />
      <AiSummary titleKey={title.key} />

      {!!title.similar.length && (
        <SectionCarousel title='You may also like'>
          {title.similar.map(item => (
            <TitleCard
              key={item.key}
              title={item}
              onPress={() => router.push(`/title/${item.key}`)}
            />
          ))}
        </SectionCarousel>
      )}

      <View style={styles.reviews}>
        <ReviewsSection titleKey={title.key} />
      </View>
    </>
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
                  onLayout={event => {
                    const nextHeight = event.nativeEvent.layout.height
                    setPanelHeight(previous =>
                      previous === nextHeight ? previous : nextHeight
                    )
                  }}
                >
                  {panelHeight > 0 && (
                    <HeroBackdrop
                      coverUrl={title.coverUrl}
                      height={panelHeight}
                    />
                  )}
                </View>
              </RNHostView>
            </ArrangementView.Primary>

            <ArrangementView.Secondary>
              <RNHostView>
                <SafeAreaView
                  style={styles.secondary}
                  edges={['top', 'bottom', 'left', 'right']}
                >
                  <ScrollView
                    style={styles.secondary}
                    bounces={false}
                    alwaysBounceVertical={false}
                    contentInsetAdjustmentBehavior='never'
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[styles.detailsContent]}
                  >
                    {details}
                  </ScrollView>
                </SafeAreaView>
              </RNHostView>
            </ArrangementView.Secondary>
          </ArrangementView>
        </Host>

        <FloatingButton
          icon={ChevronLeft}
          side='left'
          iconOffset={-2}
          onPress={router.back}
          accessibilityLabel='Go back'
        />
      </Screen>
    )
  }

  return (
    <Screen edges={[]}>
      <FloatingButton
        icon={ChevronLeft}
        side='left'
        iconOffset={-2}
        onPress={router.back}
        accessibilityLabel='Go back'
      />

      <Animated.View
        style={[styles.hero, heroStyle]}
        pointerEvents='none'
      >
        <HeroBackdrop
          coverUrl={title.coverUrl}
          height={heroHeight}
        />
      </Animated.View>

      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ height: heroHeight - space[20] }} />

        <View style={styles.body}>
          <LinearGradient
            colors={[
              'transparent',
              'rgba(2,0,3,0.35)',
              'rgba(2,0,3,0.75)',
              colors.bg.base
            ]}
            locations={[0, 0.35, 0.7, 1]}
            style={styles.bodyFade}
            pointerEvents='none'
          />

          <TitleContent title={title} />

          <TitleActions titleKey={title.key} />

          <AiSummary titleKey={title.key} />

          {!!title.similar.length && (
            <SectionCarousel title='You may also like'>
              {title.similar.map(item => (
                <TitleCard
                  key={item.key}
                  title={item}
                  onPress={() => router.push(`/title/${item.key}`)}
                />
              ))}
            </SectionCarousel>
          )}

          <View style={styles.reviews}>
            <ReviewsSection titleKey={title.key} />
          </View>
        </View>
      </Animated.ScrollView>
    </Screen>
  )
}

const styles = StyleSheet.create({
  hero: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  },
  body: {
    backgroundColor: colors.bg.base,
    paddingBottom: space[6]
  },
  bodyFade: {
    position: 'absolute',
    top: -space[20],
    left: 0,
    right: 0,
    height: space[20]
  },
  reviews: {
    marginTop: space[10],
    paddingBottom: space[5],
    paddingHorizontal: space['layout-horizontal']
  },
  secondary: {
    flex: 1
  },
  detailsContent: {
    paddingTop: space[4],
    paddingLeft: space[4],
    paddingBottom: space[10]
  }
})
