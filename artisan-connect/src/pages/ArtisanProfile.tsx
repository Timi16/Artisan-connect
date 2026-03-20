import { Link, useParams } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { artisans } from '@/data/artisans'

function ArtisanProfile() {
  const { artisanId } = useParams()
  const artisan = artisans.find((candidate) => candidate.id === artisanId)

  if (!artisan) {
    return (
      <div className='space-y-4'>
        <h1 className='text-3xl font-semibold tracking-tight'>Artisan not found</h1>
        <Button asChild variant='outline'>
          <Link to='/find'>Back to directory</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className='mx-auto max-w-3xl'>
      <Card>
        <CardHeader>
          <CardTitle className='text-3xl'>{artisan.name}</CardTitle>
          <p className='text-muted-foreground'>
            {artisan.craft} • {artisan.location} • {artisan.rating.toFixed(1)} rating
          </p>
        </CardHeader>

        <CardContent className='space-y-6'>
          <p className='text-sm leading-6 text-muted-foreground'>{artisan.about}</p>

          <div className='flex flex-wrap gap-2'>
            {artisan.skills.map((skill) => (
              <Badge key={skill}>{skill}</Badge>
            ))}
          </div>

          <div className='flex items-center justify-between'>
            <p className='font-medium'>Typical rate: ${artisan.hourlyRate}/hr</p>
            <Button asChild>
              <Link to='/find'>Hire artisan</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export { ArtisanProfile }
