import { auth } from '@clerk/nextjs/server'

import { Suspense } from 'react'

import CreateProject from '@/components/create-project'
import ProjectsList from '@/components/projects-list'
import ProjectListSkeleton from '@/components/skeletons/project-list-skeleton'

export default async function Dashboard() {
  const { has } = await auth()

  const isAdmin = has({ role: 'org:admin' })

  return (
    <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
      <Suspense fallback={<ProjectListSkeleton />}>
        <ProjectsList />
      </Suspense>
      {isAdmin && <CreateProject />}
    </div>
  )
}
