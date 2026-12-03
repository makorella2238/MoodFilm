import { useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { space } from '@app/tokens'

export const GRID_COLUMNS = 3

export function useGridLayout(minColumns = GRID_COLUMNS) {
  const { width } = useWindowDimensions()
  const { left, right } = useSafeAreaInsets()

  const padding = space['layout-horizontal']
  const gap = space[3]

  const availableWidth = width - left - right - padding * 2

  const columns =
    width >= 700
      ? Math.max(minColumns, Math.floor((availableWidth + gap) / (130 + gap)))
      : minColumns

  const cardWidth = (availableWidth - gap * (columns - 1)) / columns

  return {
    columns,
    cardWidth,
    paddingLeft: left + padding,
    paddingRight: right + padding
  }
}

export function useGridCardWidth(columns = GRID_COLUMNS) {
  return useGridLayout(columns).cardWidth
}
