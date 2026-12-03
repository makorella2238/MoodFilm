import type { TasteStatsResponse } from '@app/api'

import { TypeDonut } from './TypeDonut'
import { TypeRadar } from './TypeRadar'

interface Props {
  taste: TasteStatsResponse
}

export const TasteDna = ({ taste }: Props) => (
  <section className='flex flex-col gap-4 rounded-3xl border border-white/10 bg-card/40 p-5 backdrop-blur'>
    <h2 className='text-lg font-semibold text-fg'>Taste DNA</h2>
    <div className='grid gap-8 md:grid-cols-2'>
      <div className='flex flex-col items-center gap-4'>
        <h3 className='text-sm text-fg-muted'>By categories</h3>
        <TypeRadar byType={taste.byType} />
      </div>
      <div className='flex flex-col items-center gap-4'>
        <h3 className='text-sm text-fg-muted'>By content type</h3>
        <TypeDonut
          byType={taste.byType}
          total={taste.totalEntries}
        />
      </div>
    </div>
  </section>
)