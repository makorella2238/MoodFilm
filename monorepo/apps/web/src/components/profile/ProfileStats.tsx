import { type TTitleType, TYPE_LABELS } from '@app/constants'

import { CountUp } from './CountUp'

interface Props {
  byType: Record<string, number>
}

export const ProfileStats = ({ byType }: Props) => (
  <dl className='flex w-fit max-w-full divide-x divide-white/10 overflow-x-auto rounded-2xl border border-white/10 bg-card/40 backdrop-blur'>
    {(Object.keys(TYPE_LABELS) as TTitleType[]).map((type) => (
      <div
        key={type}
        className='flex min-w-20 flex-col items-center gap-1 px-4 py-3'
      >
        <dd className='text-xl font-semibold text-fg'>
          <CountUp value={byType[type] ?? 0} />
        </dd>
        <dt className='text-xs text-fg-muted'>{TYPE_LABELS[type]}</dt>
      </div>
    ))}
  </dl>
)