'use client'

import { useEffect } from 'react'

import { FrownIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className='flex-1 flex h-full flex-col gap-4 items-center justify-center'>
      <FrownIcon className='size-12 text-muted-foreground' />
      <div className='text-center text-muted-foreground space-y-2'>
        <h2 className='text-xl sm:text-2xl font-semibold'>
          Something went wrong!
        </h2>
        <p className='text-sm text-destructive'>{error.message}</p>
      </div>
      <Button onClick={() => reset()}>Try again</Button>
    </div>
  )
}
