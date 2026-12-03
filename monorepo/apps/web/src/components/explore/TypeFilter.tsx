import { type TTitleType, TYPE_LABELS } from '@app/constants'

import { Button } from '@/components/ui'

const OPTIONS = [null, ...(Object.keys(TYPE_LABELS) as TTitleType[])]

interface Props {
  value: TTitleType | null
  onChange: (type: TTitleType | null) => void
}

export const TypeFilter = ({ value, onChange }: Props) => (
  <div className='flex gap-2 overflow-x-auto'>
    {OPTIONS.map(type => (
      <Button
        key={type ?? 'all'}
        variant={value === type ? 'primary' : 'glass'}
        aria-pressed={value === type}
        onClick={() => onChange(type)}
        className='h-10 shrink-0 px-5 text-sm'
      >
        {type ? TYPE_LABELS[type] : 'All'}
      </Button>
    ))}
  </div>
)
