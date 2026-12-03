import { StyleSheet, View } from 'react-native'

import { CREATOR_ROLE_LABEL } from '@app/constants'

import { space } from '@app/tokens'

import { formatDuration, formatTitleMeta, joinNames } from '@app/utils'

import type { DiscoverDetailsResponse } from '@app/api'

import { TitleInfo } from '@/components/elements'

import { CreditLine } from './CreditLine'
import { RatingBadge } from './RatingBadge'
import { LibraryStatusButton } from './library-status/LibraryStatusButton'

interface Props {
  title: Pick<
    DiscoverDetailsResponse,
    | 'key'
    | 'creators'
    | 'cast'
    | 'name'
    | 'description'
    | 'releaseDate'
    | 'genres'
    | 'ageRating'
    | 'metadata'
    | 'externalSource'
    | 'rating'
  >
}

export function TitleContent({ title }: Props) {
  const [firstCreator] = title.creators

  return (
    <View style={styles.content}>
      <TitleInfo
        name={title.name}
        meta={formatTitleMeta({
          releaseDate: title.releaseDate,
          genres: title.genres,
          ageRating: title.ageRating,
          duration: formatDuration(title.metadata)
        })}
        description={title.description}
        descriptionLines={4}
      />

      <RatingBadge
        source={title.externalSource}
        rating={title.rating}
        metacritic={title.metadata.metacritic || null}
      />

      <LibraryStatusButton titleKey={title.key} />

      {!!title.cast.length && (
        <CreditLine
          label='Cast'
          names={joinNames(title.cast)}
        />
      )}

      {!!firstCreator && (
        <CreditLine
          label={CREATOR_ROLE_LABEL[firstCreator.role]}
          names={joinNames(title.creators)}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: space['layout-horizontal'],
    gap: space[4]
  }
})
