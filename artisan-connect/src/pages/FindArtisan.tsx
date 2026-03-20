import { ArtisanCard } from '@/components/ArtisanCard'
import { artisans } from '@/data/artisans'

function FindArtisan() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-semibold tracking-tight'>Find an Artisan</h1>
        <p className='mt-2 text-muted-foreground'>Browse vetted professionals and match by craft, location, and budget.</p>
      </div>

      <div className='grid gap-4 md:grid-cols-2'>
        {artisans.map((artisan) => (
          <ArtisanCard key={artisan.id} artisan={artisan} />
        ))}
      </div>
    </div>
  )
}

export { FindArtisan }
