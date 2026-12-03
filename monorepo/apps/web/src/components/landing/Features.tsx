import { Globe, Lock, type LucideIcon, Sparkles } from 'lucide-react'

interface Feature {
  icon: LucideIcon
  title: string
  text: string
}

const MAIN: Feature = {
  icon: Sparkles,
  title: 'AI recommendations',
  text: 'Smart picks that understand your taste.'
}

const SECONDARY: Feature[] = [
  { icon: Lock, title: 'Private profile', text: 'Only for you' },
  { icon: Globe, title: 'Public profile', text: 'Share with the world' }
]

export const Features = () => (
  <section className='relative flex flex-col gap-4 rounded-lg border border-white/10 bg-card/60 px-5 py-3 backdrop-blur lg:flex-row lg:items-center lg:justify-between'>
    <div className='flex items-center gap-4'>
      <div className='flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-fg'>
        <MAIN.icon className='size-5' />
      </div>
      <div className='flex flex-col'>
        <h2 className='text-lg font-semibold'>{MAIN.title}</h2>
        <p className='text-sm text-fg-muted'>{MAIN.text}</p>
      </div>
    </div>
    <ul className='flex gap-8'>
      {SECONDARY.map(({ icon: Icon, title, text }) => (
        <li
          key={title}
          className='flex items-center gap-3'
        >
          <div className='flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-fg'>
            <Icon className='size-4' />
          </div>
          <div>
            <h3 className='text-sm font-semibold'>{title}</h3>
            <p className='text-xs text-fg-dim'>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
)
