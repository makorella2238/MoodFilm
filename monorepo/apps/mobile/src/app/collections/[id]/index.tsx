import { useQueryClient } from '@tanstack/react-query'
import { Stack, router, useLocalSearchParams } from 'expo-router'
import { Trash2 } from 'lucide-react-native'
import { Alert, FlatList, Pressable, StyleSheet, Text } from 'react-native'

import { colors, fontSize, space } from '@app/tokens'

import {
  getMyCollectionsQueryKey,
  useCollectionById,
  useDeleteCollection
} from '@app/api'

import { PosterCard } from '@/components/elements'

import { useGridLayout } from '@/hooks/useGridCardWidth'

export default function CollectionDetailPage() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const queryClient = useQueryClient()
  const { columns, cardWidth, paddingLeft, paddingRight } = useGridLayout(2)

  const { data, isPending } = useCollectionById(id)
  const collection = data?.status === 200 ? data.data : null

  const { mutate: deleteCollection } = useDeleteCollection({
    mutation: {
      onSuccess: () => {
        void queryClient.invalidateQueries({
          queryKey: getMyCollectionsQueryKey()
        })
        router.back()
      }
    }
  })

  const onDelete = () => {
    Alert.alert('Delete collection?', 'Titles stay in your library.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteCollection({ id })
      }
    ])
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerBackButtonDisplayMode: 'minimal',
          title: collection?.name ?? '',
          headerRight: () => (
            <Pressable
              hitSlop={12}
              onPress={onDelete}
              accessibilityRole='button'
              accessibilityLabel='Delete collection'
            >
              <Trash2 color={colors.status.error} />
            </Pressable>
          )
        }}
      />

      <FlatList
        data={collection?.titles ?? []}
        keyExtractor={item => item.id}
        key={columns}
        numColumns={columns}
        columnWrapperStyle={styles.row}
        contentInsetAdjustmentBehavior='automatic'
        contentContainerStyle={[styles.list, { paddingLeft, paddingRight }]}
        renderItem={({ item }) => (
          <PosterCard
            title={item}
            width={cardWidth}
          />
        )}
        ListEmptyComponent={
          isPending ? undefined : (
            <Text style={styles.empty}>Add titles from a title page</Text>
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
