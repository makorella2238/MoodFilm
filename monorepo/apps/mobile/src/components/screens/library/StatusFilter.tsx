import {
  Bookmark,
  Check,
  LayoutGrid,
  type LucideIcon,
  Pause,
  Play,
  X
} from 'lucide-react-native'

import type { TLibraryStatus } from '@app/types'

import { LIBRARY_STATUSES, STATUS_LABELS } from '@app/constants'

import { ChipFilter } from '@/components/ui'

import type { TChipOption } from '@/components/ui/chip-filter/chip-filter.types'

const STATUS_ICONS: Record<TLibraryStatus, LucideIcon> = {
  PLANNED: Bookmark,
  IN_PROGRESS: Play,
  COMPLETED: Check,
  ON_HOLD: Pause,
  DROPPED: X
}

interface Props {
  counts: Partial<Record<TLibraryStatus, number>>
  total: number
  value: TLibraryStatus | null
  onChange: (status: TLibraryStatus | null) => void
}

export function StatusFilter({ value, onChange, counts, total }: Props) {
  const options: TChipOption<TLibraryStatus>[] = [
    { value: null, label: 'All', icon: LayoutGrid, count: total },
    ...LIBRARY_STATUSES.map(status => ({
      value: status,
      label: STATUS_LABELS[status],
      icon: STATUS_ICONS[status],
      count: counts[status] ?? 0
    }))
  ]

  return (
    <ChipFilter
      options={options}
      value={value}
      onChange={onChange}
    />
  )
}
