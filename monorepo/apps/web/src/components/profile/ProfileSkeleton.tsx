const PULSE = 'animate-pulse bg-card/40 motion-reduce:animate-none'

export const ProfileSkeleton = () => (
  <div
    aria-busy
    className='grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]'
  >
    <div className='flex min-w-0 flex-col gap-8 lg:pt-10'>
      <div className='flex flex-wrap items-center gap-6 sm:gap-8'>
        <div className={`size-28 shrink-0 rounded-full sm:size-32 ${PULSE}`} />
        <div className='flex flex-1 flex-col gap-3'>
          <div className={`h-8 w-56 rounded-lg ${PULSE}`} />
          <div className={`h-4 w-32 rounded-lg ${PULSE}`} />
          <div className={`h-4 w-44 rounded-lg ${PULSE}`} />
        </div>
      </div>
      <div className={`h-20 rounded-2xl ${PULSE}`} />
      <div className='flex flex-col gap-4'>
        <div className={`h-6 w-40 rounded-lg ${PULSE}`} />
        <div className='flex gap-4 overflow-hidden'>
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className={`aspect-2/3 w-36 shrink-0 rounded-2xl ${PULSE}`}
            />
          ))}
        </div>
      </div>
      <div className='flex flex-col gap-4'>
        <div className={`h-6 w-48 rounded-lg ${PULSE}`} />
        <div className='grid gap-4 sm:grid-cols-2'>
          <div className={`h-28 rounded-2xl ${PULSE}`} />
          <div className={`h-28 rounded-2xl ${PULSE}`} />
        </div>
      </div>
    </div>
    <div className='flex min-w-0 flex-col gap-6'>
      <div className='flex justify-end'>
        <div className={`h-10 w-36 rounded-full ${PULSE}`} />
      </div>
      <div className={`h-96 rounded-3xl ${PULSE}`} />
      <div className={`h-64 rounded-3xl ${PULSE}`} />
    </div>
  </div>
)