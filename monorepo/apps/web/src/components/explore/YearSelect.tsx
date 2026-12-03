import { Select } from '@/components/ui/Select'

import { MIN_YEAR } from './explore.constants'

interface Props {
  label: string
  value: number | null
  minYear?: number | null
  maxYear?: number | null
  disabled?: boolean
  onChange: (year: number | null) => void
}

export const YearSelect = ({
  label,
  value,
  minYear,
  maxYear,
  disabled,
  onChange
}: Props) => {
  const currentYear = new Date().getFullYear()

  const years = Array.from(
    { length: currentYear - MIN_YEAR + 1 },
    (_, index) => currentYear - index
  ).filter(
    year => (!minYear || year >= minYear) && (!maxYear || year <= maxYear)
  )

  const options = [
    { value: '', label },
    ...years.map(year => ({ value: String(year), label: `${label} ${year}` }))
  ]

  return (
    <Select
      label={`Year ${label.toLowerCase()}`}
      value={value ? String(value) : ''}
      options={options}
      disabled={disabled}
      onChange={next => onChange(next ? Number(next) : null)}
    />
  )
}
