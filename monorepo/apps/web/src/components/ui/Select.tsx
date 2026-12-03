import { ChevronDown } from 'lucide-react'

interface Option<T extends string> {
  value: T
  label: string
}

interface Props<T extends string> {
  label: string
  value: T
  options: Option<T>[]
  disabled?: boolean
  onChange: (value: T) => void
}

export const Select = <T extends string>({
  label,
  value,
  options,
  disabled,
  onChange
}: Props<T>) => (
  <div className='relative'>
    <select
      aria-label={label}
      value={value}
      disabled={disabled}
      onChange={event => {
        const next = options.find(option => option.value === event.target.value)

        if (next) onChange(next.value)
      }}
      className='h-10 appearance-none rounded-full border border-white/10 bg-card/60 pr-10 pl-4 text-sm text-fg outline-none backdrop-blur transition-colors focus-visible:border-white/30 disabled:opacity-40'
    >
      {options.map(option => (
        <option
          key={option.value}
          value={option.value}
          className='bg-card'
        >
          {option.label}
        </option>
      ))}
    </select>
    <ChevronDown className='pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-fg-muted' />
  </div>
)
