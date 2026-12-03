import { keepPreviousData } from '@tanstack/react-query'
import { Stack, router } from 'expo-router'
import { SlidersHorizontal } from 'lucide-react-native'
import { useState } from 'react'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'

import type { TTitleType } from '@app/constants'

import { colors, fontSize, fontWeight, space } from '@app/tokens'

import { useSearchTitles } from '@app/api'

import { useDebouncedValue } from '@app/hooks'

import { GlassBadge } from '@/components/ui'

import { PosterCard } from '@/components/elements'
import { TypeFilter } from '@/components/screens/search/TypeFilter'

import { useGridLayout } from '@/hooks/useGridCardWidth'

import { useSearchFiltersStore } from '@/stores/search-filters.store'

const MIN_QUERY_LENGTH = 2

export default function Search() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState<TTitleType | null>(null)

  const { genres, yearFrom, yearTo } = useSearchFiltersStore()

  const debouncedQuery = useDebouncedValue(query.trim())
  const { columns, cardWidth, paddingLeft, paddingRight } = useGridLayout()

  const isQueryValid = debouncedQuery.length >= MIN_QUERY_LENGTH
  const hasFilters = !!genres.length || !!yearFrom || !!yearTo

  const { data, isFetching } = useSearchTitles(
    {
      q: debouncedQuery,
      type: type ? [type] : undefined,
      genre: genres.length ? genres : undefined,
      yearFrom: yearFrom ?? undefined,
      yearTo: yearTo ?? undefined
    },
    { query: { enabled: isQueryValid, placeholderData: keepPreviousData } }
  )

  const results = isQueryValid && data?.status === 200 ? data.data : []

  const emptyText = !isQueryValid
    ? 'Find movies, series, anime, books and games'
    : isFetching
      ? 'Searching…'
      : 'Nothing found'

  return (
    <>
      <Stack.Title
        style={{
          fontSize: fontSize['xl'],
          fontWeight: fontWeight.bold,
          textAlign: 'left'
        }}
      >
        Search
      </Stack.Title>
      <Stack.SearchBar
        placement='automatic'
        placeholder='Search titles'
        onChangeText={event => setQuery(event.nativeEvent.text)}
      />

      {/* TODO: Skeleton, also in library page */}
      {/* FIXME: Back-end не ищет ведьмака книгу, хотя в all книга есть */}

      <FlatList
        data={results}
        keyExtractor={item => item.key}
        columnWrapperStyle={styles.row}
        contentInsetAdjustmentBehavior='automatic'
        keyboardDismissMode='on-drag'
        stickyHeaderIndices={[0]}
        key={columns}
        numColumns={columns}
        contentContainerStyle={[styles.list, { paddingLeft, paddingRight }]}
        ListHeaderComponent={
          <View style={styles.filter}>
            <Pressable
              onPress={() => router.push('/search-filters')}
              accessibilityRole='button'
              accessibilityLabel='Filters'
              accessibilityState={{ selected: hasFilters }}
              style={styles.filterButton}
            >
              <GlassBadge
                size='md'
                tintColor={hasFilters ? colors.secondary : undefined}
              >
                <SlidersHorizontal
                  size={16}
                  color={colors.text.primary}
                />
              </GlassBadge>
            </Pressable>

            <View style={styles.types}>
              <TypeFilter
                value={type}
                onChange={setType}
              />
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <PosterCard
            title={item}
            width={cardWidth}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>{emptyText}</Text>}
      />
    </>
  )
}

const styles = StyleSheet.create({
  list: {
    gap: space[3],
    paddingHorizontal: space['layout-horizontal'],
    paddingBottom: space['bottom-before-tabs']
  },
  filter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2],
    paddingTop: space[2]
  },
  types: { flex: 1 },
  row: { gap: space[3] },
  empty: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center',
    marginTop: space[10]
  },
  filterButton: {
    paddingTop: space[1.5],
    paddingBottom: space[3]
  }
})
