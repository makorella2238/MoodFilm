import * as Haptics from 'expo-haptics'
import { Image } from 'expo-image'
import { useEffect } from 'react'
import { StyleSheet, View } from 'react-native'

const BACKGROUND_COLOR = '#020003'
const LOGO_WIDTH = 128
const PULSE_INTERVAL_MS = 90
const CYCLE_PAUSE_MS = 700

const RAMP = [
  Haptics.ImpactFeedbackStyle.Soft,
  Haptics.ImpactFeedbackStyle.Light,
  Haptics.ImpactFeedbackStyle.Medium,
  Haptics.ImpactFeedbackStyle.Rigid,
  Haptics.ImpactFeedbackStyle.Heavy
]

export function HomeSplash() {
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    const playCycle = () => {
      // Soft -> Light -> Medium -> Rigid -> Heavy
      // 0, 90, 180, 270, 360 ms

      RAMP.forEach((style, index) => {
        timers.push(
          setTimeout(() => {
            Haptics.impactAsync(style)
          }, index * PULSE_INTERVAL_MS)
        )
      })

      // Pause before starting the next cycle
      // 5 * 90 ms = 450 ms + 700 ms pause = 1150 ms total before next cycle
      timers.push(
        setTimeout(playCycle, RAMP.length * PULSE_INTERVAL_MS + CYCLE_PAUSE_MS)
      )
    }

    playCycle()

    return () => {
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <View style={styles.container}>
      <Image
        source={require('../../../../assets/images/tastio-icon-layered.png')}
        style={styles.logo}
        contentFit='contain'
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BACKGROUND_COLOR
  },
  logo: {
    width: LOGO_WIDTH,
    aspectRatio: 1
  }
})
