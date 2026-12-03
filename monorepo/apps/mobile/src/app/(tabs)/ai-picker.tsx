import { router } from 'expo-router'
import {
  Clock,
  Heart,
  Hourglass,
  Laugh,
  Leaf,
  Moon,
  Search,
  Shuffle,
  Sparkles,
  Sunset,
  Zap
} from 'lucide-react-native'
import { useState } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'

import type { TTitleType } from '@app/constants'

import { colors, fontSize, fontWeight, space } from '@app/tokens'

import {
  type PickerDtoDuration,
  getApiErrorMessage,
  useAiPickTitle
} from '@app/api'

import { AdaptiveContainer, Button, ChipFilter } from '@/components/ui'

import { PosterCard } from '@/components/elements'
import { TypeFilter } from '@/components/screens/search/TypeFilter'
import type { TChipOption } from '@/components/ui/chip-filter/chip-filter.types'

import { useGridLayout } from '@/hooks/useGridCardWidth'

import { useAuth } from '@/hooks'

const MOOD_OPTIONS: TChipOption<string>[] = [
  { value: null, label: 'Any mood', icon: Shuffle },
  { value: 'excited', label: 'Excited', icon: Zap },
  { value: 'chill', label: 'Chill', icon: Leaf },
  { value: 'emotional', label: 'Emotional', icon: Heart },
  { value: 'curious', label: 'Curious', icon: Search },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'funny', label: 'Funny', icon: Laugh }
]

const DURATION_OPTIONS: TChipOption<PickerDtoDuration>[] = [
  { value: null, label: 'Any time', icon: Clock },
  { value: 'short', label: 'Quick', icon: Zap },
  { value: 'medium', label: 'Evening', icon: Sunset },
  { value: 'long', label: 'Long', icon: Hourglass }
]

export default function AiPicker() {
  const { isAuthorized } = useAuth()
  const { cardWidth, paddingLeft, paddingRight } = useGridLayout()

  const [mood, setMood] = useState<string | null>(null)
  const [type, setType] = useState<TTitleType | null>(null)
  const [duration, setDuration] = useState<PickerDtoDuration | null>(null)

  const { mutate, data, isPending, error } = useAiPickTitle()

  const suggestions = data?.status === 200 ? data.data.items : []

  const pick = () => {
    if (!isAuthorized) {
      // TODO: With query params, redirect back after login
      router.push('/login')
      return
    }

    mutate({
      data: {
        mood: mood ?? undefined,
        type: type ? [type] : undefined,
        duration: duration ?? undefined,
        excludeLibrary: true
      }
    })
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior='never'
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: space[4],
          paddingLeft,
          paddingRight
        }
      ]}
    >
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Sparkles
            size={26}
            color={colors.text.primary}
          />
          <Text style={styles.title}>AI Picker</Text>
        </View>
        <Text style={styles.subtitle}>
          Set your mood and preferences, AI will find the perfect match
        </Text>
      </View>

      {/* FIXME: Horizontal scroll behind content */}
      <Text style={styles.section}>How do you feel?</Text>
      <ChipFilter
        options={MOOD_OPTIONS}
        value={mood}
        onChange={setMood}
      />

      <Text style={styles.section}>What do you want?</Text>
      <TypeFilter
        value={type}
        onChange={setType}
      />

      <Text style={styles.section}>Duration</Text>
      <ChipFilter
        options={DURATION_OPTIONS}
        value={duration}
        onChange={setDuration}
      />

      <View style={styles.action}>
        <AdaptiveContainer>
          <Button
            size='lg'
            icon={Sparkles}
            onPress={pick}
            isDisabled={isPending}
          >
            {isPending ? 'Picking…' : 'Surprise me'}
          </Button>
        </AdaptiveContainer>
      </View>

      {!!error && <Text style={styles.error}>{getApiErrorMessage(error)}</Text>}

      {/* TODO: Skeleton loader for AI suggestions */}
      {!!suggestions.length && (
        <>
          <Text style={styles.section}>AI picks for you</Text>

          <View style={styles.grid}>
            {suggestions.map(({ item }) => (
              <PosterCard
                key={item.key}
                title={item}
                width={cardWidth}
              />
            ))}
          </View>
        </>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: space[3],
    paddingHorizontal: space['layout-horizontal'],
    paddingBottom: space['bottom-before-tabs']
  },
  header: {
    gap: space[2],
    marginBottom: space[2]
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2]
  },
  title: {
    color: colors.text.primary,
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold
  },
  subtitle: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5
  },
  section: {
    marginTop: space[2],
    color: colors.text.primary,
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold
  },
  action: {
    marginVertical: space[4]
  },
  error: {
    color: colors.status.error,
    fontSize: fontSize.sm
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[3]
  }
})
