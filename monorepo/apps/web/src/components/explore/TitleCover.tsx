import Image from 'next/image'

interface Props {
  src: string | null
  alt: string
  sizes: string
  eager?: boolean
}

export const TitleCover = ({ src, alt, sizes, eager }: Props) => {
  if (!src) return null

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      sizes={sizes}
      className='object-cover'
      loading={eager ? 'eager' : 'lazy'}
    />
  )
}
