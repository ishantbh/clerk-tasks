import Link from 'next/link'

import { ArrowLeftIcon, CircleXIcon } from 'lucide-react'

import { fetchProjectById } from '@/lib/data'

import { Button } from '@/components/ui/button'

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>
}) {
  const { projectId } = await params

  const project = await fetchProjectById(projectId)

  // Project NOT FOUND
  if (!project) {
    return (
      <div className='flex-1 flex flex-col items-center justify-center text-center text-muted-foreground space-y-4'>
        <CircleXIcon className='size-12' />
        <h1 className='text-xl sm:text-2xl font-semibold'>Project not found</h1>
        <p>The project you are looking for does not exist.</p>
        <Button className='mt-4' asChild>
          <Link
            href='/dashboard'
            className='flex items-center justify-center gap-2'
          >
            <ArrowLeftIcon />
            <span>Go to dashboard</span>
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div>
      <h1 className='text-lg sm:text-xl font-semibold'>{project.name}</h1>
    </div>
  )
}
