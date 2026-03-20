import { Outlet } from 'react-router-dom'

import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'

function AppLayout() {
  return (
    <div className='flex min-h-screen flex-col'>
      <Navbar />
      <main className='container flex-1 py-8'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export { AppLayout }
