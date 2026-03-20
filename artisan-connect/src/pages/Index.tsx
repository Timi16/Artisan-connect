import { Link } from 'react-router-dom'

import { ArtisanCard } from '@/components/ArtisanCard'
import { Button } from '@/components/ui/button'
import { artisans } from '@/data/artisans'

function Index() {
  return (
    <div className='space-y-12'>
      <section className='rounded-2xl border bg-gradient-to-br from-background to-secondary/20 p-8 md:p-12'>
        <div className='max-w-2xl space-y-4'>
          <p className='text-sm font-medium text-primary'>Find trusted makers fast</p>
          <h1 className='text-4xl font-semibold tracking-tight md:text-5xl'>Book skilled artisans for real-world projects.</h1>
          <p className='text-muted-foreground'>
            Artisan Connect helps homeowners and product teams discover local experts in ceramics, wood, textile,
            and leather crafts.
          </p>
          <div className='flex flex-wrap gap-3'>
            <Button asChild>
              <Link to='/find'>Browse artisans</Link>
            </Button>
            <Button asChild variant='outline'>
              <Link to='/become-artisan'>Join as artisan</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className='space-y-4'>
        <h2 className='text-2xl font-semibold tracking-tight'>Featured artisans</h2>
        <div className='grid gap-4 md:grid-cols-2'>
          {artisans.slice(0, 2).map((artisan) => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
      </section>
    </div>
  )
}

export { Index }
