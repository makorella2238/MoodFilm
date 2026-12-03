import { router } from 'expo-router'
import { ScrollView, StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, fontWeight, space } from '@app/tokens'

import { useExternalGenres } from '@app/api'

import { Button, ScreenTitle } from '@/components/ui'

import { GenreChips } from '@/components/screens/search/GenreChips'
import { YearSelect } from '@/components/screens/search/YearSelect'

import { useSearchFiltersStore } from '@/stores/search-filters.store'

export default function SearchFilters() {
  const { data } = useExternalGenres()
  const {
    genres,
    yearFrom,
    yearTo,
    toggleGenre,
    setYearFrom,
    setYearTo,
    reset
  } = useSearchFiltersStore()

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenTitle>Filters</ScreenTitle>

        <Text style={styles.section}>Genre</Text>
        <GenreChips
          genres={data?.data ?? []}
          selected={genres}
          onToggle={toggleGenre}
        />

        <Text style={styles.section}>Year</Text>
        <View style={styles.years}>
          <YearSelect
            label='From'
            value={yearFrom}
            maxYear={yearTo}
            onChange={setYearFrom}
          />
          <YearSelect
            label='To'
            value={yearTo}
            minYear={yearFrom}
            onChange={setYearTo}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerButton}>
          <Button
            variant='secondary'
            size='lg'
            onPress={reset}
          >
            Reset
          </Button>
        </View>
        <View style={styles.footerButton}>
          <Button
            size='lg'
            onPress={router.back}
          >
            Done
          </Button>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: space['layout-horizontal'],
    paddingBottom: space[8]
  },
  content: {
    gap: space[3],
    paddingTop: space[6]
  },
  section: {
    marginTop: space[3],
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold
  },
  years: {
    flexDirection: 'row',
    gap: space[3]
  },
  footer: {
    flexDirection: 'row',
    gap: space[3]
  },
  footerButton: { flex: 1 }
})
