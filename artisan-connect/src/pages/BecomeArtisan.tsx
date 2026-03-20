import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

function BecomeArtisan() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className='mx-auto max-w-2xl space-y-6'>
      <div>
        <h1 className='text-3xl font-semibold tracking-tight'>Become an Artisan</h1>
        <p className='mt-2 text-muted-foreground'>Share your craft profile and we will get you listed.</p>
      </div>

      <form
        className='space-y-4 rounded-xl border bg-card p-6'
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(true)
        }}
      >
        <div className='grid gap-2'>
          <Label htmlFor='name'>Full name</Label>
          <Input id='name' placeholder='Jane Doe' required />
        </div>

        <div className='grid gap-2'>
          <Label htmlFor='craft'>Primary craft</Label>
          <Input id='craft' placeholder='Woodworking, Ceramics, Textile...' required />
        </div>

        <div className='grid gap-2'>
          <Label htmlFor='city'>City</Label>
          <Input id='city' placeholder='Austin, TX' required />
        </div>

        <div className='grid gap-2'>
          <Label htmlFor='about'>About your work</Label>
          <Textarea id='about' placeholder='Describe your process, strengths, and sample work.' required />
        </div>

        <Button type='submit'>Submit profile</Button>

        {submitted ? <p className='text-sm text-primary'>Profile submitted successfully.</p> : null}
      </form>
    </div>
  )
}

export { BecomeArtisan }
