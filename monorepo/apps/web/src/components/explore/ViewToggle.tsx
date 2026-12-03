import { LayoutGrid, List, type LucideIcon } from 'lucide-react'

import { Button } from '@/components/ui'

import type { TViewMode } from './explore.types'

const OPTIONS: { value: TViewMode; label: string; icon: LucideIcon }[] = [
  { value: 'grid', label: 'Grid', icon: LayoutGrid },
  { value: 'list', label: 'List', icon: List }
]

interface Props {
  value: TViewMode
  onChange: (view: TViewMode) => void
}

export const ViewToggle = ({ value, onChange }: Props) => (
  <div
    role='group'
    aria-label='View mode'
    className='flex gap-2'
  >
    {OPTIONS.map(({ value: mode, label, icon: Icon }) => (
      <Button
        key={mode}
        variant={value === mode ? 'primary' : 'glass'}
        aria-pressed={value === mode}
        onClick={() => onChange(mode)}
        className='h-10 px-4 text-sm'
      >
        <Icon className='size-4' />
        {label}
      </Button>
    ))}
  </div>
)
