import { LayoutGrid } from 'lucide-react-native'

import { type TTitleType, TYPE_LABELS } from '@app/constants'

import { ChipFilter } from '@/components/ui'

import { CARD_CONFIG } from '@/components/elements/title-card/config'

import type { TChipOption } from '../../ui/chip-filter/chip-filter.types'

const TYPES = Object.keys(TYPE_LABELS) as TTitleType[]

interface Props {
  value: TTitleType | null
  onChange: (type: TTitleType | null) => void
}

export function TypeFilter({ value, onChange }: Props) {
  const options: TChipOption<TTitleType>[] = [
    { value: null, label: 'All', icon: LayoutGrid },
    ...TYPES.map(type => ({
      value: type,
      label: TYPE_LABELS[type],
      icon: CARD_CONFIG[type].icon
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
