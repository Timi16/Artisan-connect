import { Hammer } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { NavLink } from '@/components/NavLink'

function Navbar() {
  return (
    <header className='border-b bg-background/95 backdrop-blur'>
      <div className='container flex h-16 items-center justify-between'>
        <Link to='/' className='flex items-center gap-2 text-sm font-semibold'>
          <Hammer className='h-4 w-4' />
          Artisan Connect
        </Link>

        <nav className='flex items-center gap-1'>
          <NavLink to='/' end>
            Home
          </NavLink>
          <NavLink to='/find'>Find Artisan</NavLink>
          <NavLink to='/become-artisan'>Become Artisan</NavLink>
        </nav>

        <Button asChild size='sm'>
          <Link to='/find'>Start Hiring</Link>
        </Button>
      </div>
    </header>
  )
}

export { Navbar }
