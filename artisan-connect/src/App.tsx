import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { AppLayout } from '@/components/PageTransition'
import { ArtisanProfile } from '@/pages/ArtisanProfile'
import { BecomeArtisan } from '@/pages/BecomeArtisan'
import { FindArtisan } from '@/pages/FindArtisan'
import { Index } from '@/pages/Index'
import { NotFound } from '@/pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Index />} />
          <Route path='/find' element={<FindArtisan />} />
          <Route path='/become-artisan' element={<BecomeArtisan />} />
          <Route path='/artisans/:artisanId' element={<ArtisanProfile />} />
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
