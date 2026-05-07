'use client'

import React, { useState } from 'react'

import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import { createProjectAction } from '@/lib/actions'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldError, FieldGroup } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function CreateProject() {
  const [open, setOpen] = useState(false)

  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    setIsSubmitting(true)

    try {
      const projectName = name.trim()

      if (!projectName) {
        setError('Project name is required')
        return
      }

      if (projectName.length < 3) {
        setError('Project name must be at least 3 characters')
        return
      }

      if (projectName.length > 50) {
        setError('Project name must be at most 50 characters')
        return
      }

      // Create project in db
      const result = await createProjectAction({ projectName })

      if (!result.success) {
        toast.error(result.error)
        return
      }

      toast.success('Project created successfully')

      setOpen(false)
      setName('')
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleNameChange(
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) {
    setName(e.target.value)
    setError(null)
  }

  function handleClose() {
    setOpen(false)
    resetForm()
  }

  function resetForm() {
    setName('')
    setError(null)
    setIsSubmitting(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className='h-full min-h-19 rounded-xl'>
          Create New Project
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-sm'>
        <DialogHeader>
          <DialogTitle>Create Project</DialogTitle>
          <DialogDescription>
            Create a project to manage your tasks.
          </DialogDescription>
        </DialogHeader>
        <form id='create-project-form' onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <Label htmlFor='name'>Name</Label>
              <Input
                id='name'
                name='name'
                value={name}
                onChange={handleNameChange}
                aria-invalid={error !== null}
                placeholder='My Awesome Project'
                required
              />
              {error && (
                <FieldError>
                  <span className='text-destructive'>{error}</span>
                </FieldError>
              )}
            </Field>
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button variant='outline' onClick={handleClose}>
            Cancel
          </Button>
          <Button
            type='submit'
            form='create-project-form'
            disabled={isSubmitting}
          >
            {isSubmitting && <Loader2 className='size-4 animate-spin' />}
            <span>Create</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
