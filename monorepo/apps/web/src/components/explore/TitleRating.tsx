import { Star } from 'lucide-react'

interface Props {
  rating: number | null
}

export const TitleRating = ({ rating }: Props) => {
  if (rating === null) return null

  return (
    <span className='flex shrink-0 items-center gap-1'>
      <Star className='size-3 fill-current' />
      {rating.toFixed(1)}
    </span>
  )
}
