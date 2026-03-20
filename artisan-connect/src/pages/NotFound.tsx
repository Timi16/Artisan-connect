import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'

function NotFound() {
  return (
    <div className='space-y-4 text-center'>
      <h1 className='text-4xl font-semibold tracking-tight'>404</h1>
      <p className='text-muted-foreground'>The page you requested does not exist.</p>
      <Button asChild variant='outline'>
        <Link to='/'>Back home</Link>
      </Button>
    </div>
  )
}

export { NotFound }
