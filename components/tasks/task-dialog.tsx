'use client'

import { useMutation, useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { deleteTask, fetchTask } from '@/lib/tasks/api'
import type { Task } from '@/lib/tasks/schema'
import { fetchTaskOwners } from '@/lib/users/api'
import type { User } from '@/lib/users/schema'
import { TaskForm } from './task-form'
import { TaskImages } from './task-images'

export type TaskDialogState =
  | { mode: 'add' }
  | { mode: 'edit'; task: Task }
  | { mode: 'delete'; task: Task }

const titles = { add: 'Add task', edit: 'Edit task', delete: 'Delete task' }

function EditTaskForm({ task, owners, onClose, onTaskSaved }: {
  task: Task
  owners: User[]
  onClose: () => void
  onTaskSaved: () => void
}) {
  const { data: latestTask } = useQuery({
    queryKey: ['tasks', 'detail', task.id],
    queryFn: ({ signal }) => fetchTask(task.id, signal),
    retry: false,
  })

  return (
    <>
      <TaskForm task={task} owners={owners} onCancel={onClose} onSaved={onTaskSaved} />
      <TaskImages task={latestTask ?? task} />
    </>
  )
}

export function TaskDialog({ dialog, ownerId, onClose, onTaskChanged }: {
  dialog: TaskDialogState
  ownerId?: number
  onClose: () => void
  onTaskChanged: () => void
}) {
  const isDeleteDialog = dialog.mode === 'delete'
  const ownersQuery = useQuery({
    queryKey: ['users', 'owners'],
    queryFn: ({ signal }) => fetchTaskOwners(signal),
    enabled: !isDeleteDialog,
  })
  const owners = ownersQuery.data
  const deleteTaskRequest = useMutation({ mutationFn: deleteTask, onSuccess: onTaskChanged })

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="sm:max-w-xl" aria-describedby={isDeleteDialog ? 'delete-task-description' : undefined}
        onInteractOutside={(event) => event.preventDefault()}>
        <DialogTitle>{titles[dialog.mode]}</DialogTitle>
        {!isDeleteDialog && !owners && (
          <>
            {ownersQuery.isPending && <p role="status">Loading owners…</p>}
            {ownersQuery.isError && <p className="error" role="alert">Could not load owners. {ownersQuery.error.message}</p>}
            <div className="dialog-actions">
              <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
              {ownersQuery.isError && <Button type="button" onClick={() => ownersQuery.refetch()}>Try again</Button>}
            </div>
          </>
        )}
        {dialog.mode === 'add' && owners && (
          <TaskForm ownerId={ownerId} owners={owners} onCancel={onClose} onSaved={onTaskChanged} />
        )}
        {dialog.mode === 'edit' && owners && (
          <EditTaskForm task={dialog.task} owners={owners} onClose={onClose} onTaskSaved={onTaskChanged} />
        )}
        {isDeleteDialog && (
          <>
            <DialogDescription id="delete-task-description">Delete <strong>{dialog.task.name}</strong> and its images?</DialogDescription>
            {deleteTaskRequest.isError && <p className="error" role="alert">{deleteTaskRequest.error.message}</p>}
            <div className="dialog-actions">
              <Button type="button" variant="outline" onClick={onClose} disabled={deleteTaskRequest.isPending}>Cancel</Button>
              <Button type="button" variant="destructive" onClick={() => deleteTaskRequest.mutate(dialog.task.id)} disabled={deleteTaskRequest.isPending}>
                {deleteTaskRequest.isPending ? 'Deleting…' : 'Delete'}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
