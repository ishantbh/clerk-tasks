'use server'

import { revalidatePath } from 'next/cache'

import { auth } from '@clerk/nextjs/server'

import prisma from '@/lib/prisma'

export type ActionResult = { success: true } | { success: false; error: string }

export async function createProjectAction({
  projectName,
}: {
  projectName: string
}): Promise<ActionResult> {
  try {
    const { isAuthenticated, orgId, has } = await auth()

    // Check if the user is authenticated
    if (!isAuthenticated) return { success: false, error: 'Not authenticated' }

    // Check if there is an Active Organization
    if (!orgId) return { success: false, error: 'No active organization found' }

    // Check if the user has the `org:admin` Role
    if (!has({ role: 'org:admin' }))
      return { success: false, error: 'Not authorized' }

    // Create project in db
    await prisma.project.create({
      data: {
        name: projectName,
        orgId: orgId,
      },
    })

    revalidatePath('/dashboard')

    return { success: true }
  } catch (err) {
    console.log(err)
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Error creating project',
    }
  }
}
