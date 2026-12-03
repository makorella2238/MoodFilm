import { Stack, router } from 'expo-router'
import { Plus } from 'lucide-react-native'
import { FlatList, Pressable, StyleSheet, Text } from 'react-native'

import { colors, fontSize, space } from '@app/tokens'

import { useMyCollections } from '@app/api'

import { CollectionCard } from '@/components/screens/collections/CollectionCard'

import { useGridLayout } from '@/hooks/useGridCardWidth'

export default function Collections() {
  const { columns, cardWidth, paddingLeft, paddingRight } = useGridLayout(3)

  const { data, isPending } = useMyCollections()

  const collections = data?.status === 200 ? data.data.items : []

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerBackButtonDisplayMode: 'minimal',
          title: 'Collections',
          headerRight: () => (
            <Pressable
              hitSlop={12}
              onPress={() => router.push('/collection-create')}
              accessibilityRole='button'
              accessibilityLabel='New collection'
            >
              <Plus color={colors.text.primary} />
            </Pressable>
          )
        }}
      />

      <FlatList
        data={collections}
        keyExtractor={item => item.id}
        key={columns}
        numColumns={columns}
        contentContainerStyle={[styles.list, { paddingLeft, paddingRight }]}
        columnWrapperStyle={styles.row}
        contentInsetAdjustmentBehavior='automatic'
        renderItem={({ item }) => (
          <CollectionCard
            collection={item}
            width={cardWidth}
          />
        )}
        ListEmptyComponent={
          isPending ? undefined : (
            <Text style={styles.empty}>No collections yet</Text>
          )
        }
      />
    </>
  )
}

const styles = StyleSheet.create({
  list: {
    gap: space[5],
    padding: space['layout-horizontal']
  },
  row: { gap: space[3] },
  empty: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center',
    marginTop: space[10]
  }
})
