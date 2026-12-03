import { STATUS_LABELS, TYPE_LABELS } from '@app/constants'

import {
  type ExternalTitleResponse,
  SetLibraryStatusDtoStatus,
  useSetTitleStatus,
  useUserTitle
} from '@app/api'

interface Props {
  item: ExternalTitleResponse
  source?: { label: string; color: string }
}

export const TitleCard = ({ item, source }: Props) => {
  const { data: saved, refetch } = useUserTitle(item.key)
  const { mutate, isPending, isError } = useSetTitleStatus({
    mutation: { onSuccess: () => refetch() }
  })

  const savedStatus = saved?.data.libraryEntry?.status
  const isAdded = !!savedStatus

  const year = item.releaseDate?.slice(0, 4)
  const meta = [year, TYPE_LABELS[item.type]].filter(Boolean).join(' · ')

  const label = isAdded
    ? STATUS_LABELS[savedStatus]
    : isError
      ? 'Retry'
      : isPending
        ? 'Adding...'
        : '+ Add'

  return (
    <article className='flex gap-3 rounded-lg border border-border bg-card/40 p-3'>
      {item.coverUrl && (
        <img
          src={item.coverUrl}
          alt=''
          className='h-28 w-20 shrink-0 rounded-md object-cover'
        />
      )}
      <div className='flex min-w-0 flex-1 flex-col gap-1'>
        <h2 className='text-base-lg font-semibold'>{item.name}</h2>
        <p className='text-fg-muted'>{meta}</p>
        {source && (
          <p className={`font-semibold ${source.color}`}>{source.label}</p>
        )}
        <button
          disabled={isPending}
          className='mt-auto self-end rounded-md bg-accent px-4 py-1.5 font-medium text-fg disabled:opacity-60'
          onClick={() =>
            mutate({
              key: item.key,
              data: { status: SetLibraryStatusDtoStatus.PLANNED }
            })
          }
        >
          {label}
        </button>
      </div>
    </article>
  )
}
