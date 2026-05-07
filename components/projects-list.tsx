import Link from 'next/link'

import { ExternalLinkIcon } from 'lucide-react'

import { fetchProjects } from '@/lib/data'

import { Card, CardAction, CardHeader, CardTitle } from '@/components/ui/card'

export default async function ProjectsList() {
  const projects = await fetchProjects()

  if (projects.length === 0) {
    return null
  }

  return projects.map((project) => (
    <Card key={project.id}>
      <CardHeader>
        <CardTitle>{project.name}</CardTitle>
        <CardAction>
          <Link href={`/projects/${project.id}`}>
            <ExternalLinkIcon className='text-muted-foreground size-4' />
          </Link>
        </CardAction>
      </CardHeader>
    </Card>
  ))
}
