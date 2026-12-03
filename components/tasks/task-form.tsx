'use client'

import { useRef, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/ui/native-select'
import { Textarea } from '@/components/ui/textarea'
import { createTask, updateTask } from '@/lib/tasks/api'
import { imageAccept, priorities, taskImagesSchema, taskInputSchema, type Task, type TaskInput } from '@/lib/tasks/schema'
import type { User } from '@/lib/users/schema'

type TaskFormProps = {
  task?: Task
  ownerId?: number
  owners: User[]
  onCancel: () => void
  onSaved: () => void
}

export function TaskForm({ task, ownerId, owners, onCancel, onSaved }: TaskFormProps) {
  const imageInput = useRef<HTMLInputElement>(null)
  const { register, handleSubmit, formState: { errors } } = useForm<TaskInput>({
    resolver: zodResolver(taskInputSchema),
    defaultValues: {
      name: task?.name ?? '',
      description: task?.description ?? '',
      priority: task?.priority ?? 'medium',
      dueDate: task?.dueDate ?? '',
      userId: (task ? task.userId : ownerId) ?? 0,
    },
  })

  async function saveTask({ values, images }: { values: TaskInput; images: File[] }) {
    if (task) {
      await updateTask(task.id, values)
      return
    }

    const imageCheck = taskImagesSchema.safeParse(images)
    if (!imageCheck.success) throw new Error(imageCheck.error.issues[0].message)

    await createTask(values, imageCheck.data)
  }

  const saveTaskRequest = useMutation({ mutationFn: saveTask, onSuccess: onSaved })

  function submitTaskForm(event: FormEvent<HTMLFormElement>) {
    const images = Array.from(imageInput.current?.files ?? [])
    const submitValidTask = handleSubmit((values) => {
      saveTaskRequest.mutate({ values, images })
    })
    void submitValidTask(event)
  }

  return (
    <form onSubmit={submitTaskForm} noValidate>
      <fieldset disabled={saveTaskRequest.isPending}>
        <label htmlFor="task-name">Name</label>
        <Input id="task-name" maxLength={100} {...register('name')} aria-invalid={Boolean(errors.name)} />
        {errors.name && <p className="error" role="alert">{errors.name.message}</p>}

        <label htmlFor="task-description">Description</label>
        <Textarea id="task-description" maxLength={1000} {...register('description')} aria-invalid={Boolean(errors.description)} />
        {errors.description && <p className="error" role="alert">{errors.description.message}</p>}

        <label htmlFor="task-owner">Owner</label>
        <NativeSelect id="task-owner" className="w-full" {...register('userId', { valueAsNumber: true })} aria-invalid={Boolean(errors.userId)}>
          <option value={0}>Choose a user</option>
          {owners.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
        </NativeSelect>
        {errors.userId && <p className="error" role="alert">{errors.userId.message}</p>}
        {owners.length === 0 && <p className="text-sm text-muted-foreground">No users are available to assign.</p>}

        <label htmlFor="task-priority">Priority</label>
        <NativeSelect id="task-priority" className="w-full" {...register('priority')}>
          {priorities.map((value) => <option key={value} value={value}>{value[0].toUpperCase() + value.slice(1)}</option>)}
        </NativeSelect>

        <label htmlFor="task-due-date">Due date (optional)</label>
        <Input id="task-due-date" type="date" {...register('dueDate')} aria-invalid={Boolean(errors.dueDate)} />
        {errors.dueDate && <p className="error" role="alert">Enter a valid date.</p>}

        {!task && (
          <>
            <label htmlFor="task-images">Images (1 to 5)</label>
            <Input
              id="task-images"
              type="file"
              accept={imageAccept}
              multiple
              ref={imageInput}
              onChange={() => saveTaskRequest.reset()}
            />
          </>
        )}

        {saveTaskRequest.isError && <p className="error" role="alert">{saveTaskRequest.error.message}</p>}
        <div className="dialog-actions">
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
          <Button type="submit" disabled={owners.length === 0}>{saveTaskRequest.isPending ? 'Saving…' : 'Save task'}</Button>
        </div>
      </fieldset>
    </form>
  )
}
