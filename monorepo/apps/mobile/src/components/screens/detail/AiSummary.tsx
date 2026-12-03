import { useAiTitleSummary } from '@app/api'

import { AiTextCard } from '@/components/elements'

import { useAuth } from '@/hooks'

interface Props {
  titleKey: string
}

export function AiSummary({ titleKey }: Props) {
  const { isAuthorized } = useAuth()

  const { data, isPending, isError } = useAiTitleSummary(titleKey, {
    query: { enabled: isAuthorized, staleTime: Infinity }
  })

  const summary = data?.status === 200 ? data.data.summary : null

  if (!isAuthorized || isError || (!isPending && !summary)) return null

  return (
    <AiTextCard
      title='AI summary'
      text={summary}
      isLoading={isPending}
    />
  )
}
