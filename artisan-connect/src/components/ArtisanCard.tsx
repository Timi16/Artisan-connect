import { Link } from 'react-router-dom'

import type { Artisan } from '@/types/artisan'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

type ArtisanCardProps = {
  artisan: Artisan
}

function ArtisanCard({ artisan }: ArtisanCardProps) {
  return (
    <Card className='h-full'>
      <CardHeader>
        <CardTitle className='flex items-center justify-between gap-3'>
          <span>{artisan.name}</span>
          <span className='text-sm font-medium text-muted-foreground'>{artisan.rating.toFixed(1)} / 5</span>
        </CardTitle>
        <p className='text-sm text-muted-foreground'>
          {artisan.craft} • {artisan.location}
        </p>
      </CardHeader>

      <CardContent className='space-y-4'>
        <p className='text-sm text-muted-foreground'>{artisan.about}</p>
        <div className='flex flex-wrap gap-2'>
          {artisan.skills.map((skill) => (
            <Badge key={skill} variant='secondary'>
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className='flex items-center justify-between'>
        <p className='text-sm font-medium'>${artisan.hourlyRate}/hr</p>
        <Button asChild variant='outline' size='sm'>
          <Link to={`/artisans/${artisan.id}`}>View profile</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

export { ArtisanCard }
