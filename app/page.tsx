import Link from 'next/link'

import { Show } from '@clerk/nextjs'

import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className='w-full flex-1 flex flex-col'>
      <div className='container mx-auto p-4 flex flex-col items-center justify-center gap-8 flex-1'>
        <h1 className='text-xl sm:text-2xl flex flex-col items-center justify-center gap-2'>
          <span>Landing Page</span>
          <span>(Coming Soon)</span>
        </h1>
        <div>
          <Show when='signed-out'>
            <div className='flex flex-row gap-2 flex-wrap items-center justify-center'>
              <Button asChild>
                <Link href='/sign-in'>Sign In</Link>
              </Button>
              <Button variant='secondary' asChild>
                <Link href='/sign-up'>Sign Up</Link>
              </Button>
            </div>
          </Show>
          <Show when='signed-in'>
            <Button asChild>
              <Link href='/dashboard'>Dashboard</Link>
            </Button>
          </Show>
        </div>
      </div>
    </main>
  )
}
