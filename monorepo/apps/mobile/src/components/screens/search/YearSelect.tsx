import { Button, Host, Menu, Toggle } from '@expo/ui/swift-ui'
import { buttonStyle } from '@expo/ui/swift-ui/modifiers'

const MIN_YEAR = 1950
const CURRENT_YEAR = new Date().getFullYear()

const YEARS = Array.from(
  { length: CURRENT_YEAR - MIN_YEAR + 1 },
  (_, index) => CURRENT_YEAR - index
)

interface Props {
  label: string
  value: number | null
  minYear?: number | null
  maxYear?: number | null
  onChange: (year: number | null) => void
}

export function YearSelect({
  label,
  value,
  minYear,
  maxYear,
  onChange
}: Props) {
  const years = YEARS.filter(
    year => (!minYear || year >= minYear) && (!maxYear || year <= maxYear)
  )

  return (
    <Host matchContents>
      <Menu
        label={value ? `${label} ${value}` : label}
        systemImage='calendar'
        modifiers={[buttonStyle('glass')]}
      >
        <Button
          label='Any'
          onPress={() => onChange(null)}
        />
        {years.map(year => (
          <Toggle
            key={year}
            label={String(year)}
            isOn={year === value}
            onIsOnChange={() => onChange(year)}
          />
        ))}
      </Menu>
    </Host>
  )
}
