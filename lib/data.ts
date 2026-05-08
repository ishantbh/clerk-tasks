import { auth } from '@clerk/nextjs/server'

import prisma from '@/lib/prisma'

export async function fetchProjects() {
  const { isAuthenticated, orgId } = await auth()

  if (!isAuthenticated) {
    throw new Error('Not authenticated')
  }

  if (!orgId) {
    throw new Error('No active organization found')
  }

  const projects = await prisma.project.findMany({
    where: {
      orgId,
    },
  })

  return projects
}

export async function fetchProjectById(projectId: string) {
  const { isAuthenticated, orgId } = await auth()

  if (!isAuthenticated) {
    throw new Error('Not authenticated')
  }

  if (!orgId) {
    throw new Error('No active organization found')
  }

  const project = await prisma.project.findUnique({
    where: {
      id: projectId,
      orgId,
    },
  })

  return project
}
