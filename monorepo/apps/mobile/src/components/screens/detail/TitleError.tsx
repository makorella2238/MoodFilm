import { StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, space } from '@app/tokens'

import { Button } from '@/components/ui'

export function TitleError({ onRetry }: { onRetry: () => void }) {
  return (
    <View style={styles.root}>
      <Text style={styles.text}>Could not load this title</Text>
      <Button
        variant='secondary'
        onPress={onRetry}
      >
        Try again
      </Button>
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[4]
  },
  text: {
    color: colors.text.muted,
    fontSize: fontSize.sm
  }
})
