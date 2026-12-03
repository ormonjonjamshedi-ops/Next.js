import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { Task } from '@/lib/tasks/schema'

export function TasksTable({ tasks, isChangingStatus, onEditTask, onDeleteTask, onToggleCompletion }: {
  tasks: Task[]
  isChangingStatus: boolean
  onEditTask: (task: Task) => void
  onDeleteTask: (task: Task) => void
  onToggleCompletion: (taskId: number) => void
}) {
  return (
    <Table aria-label="Tasks" className="min-w-[720px]">
      <TableHeader className="border-t bg-muted/50">
        <TableRow>
          <TableHead scope="col">Name</TableHead>
          <TableHead scope="col">Images</TableHead>
          <TableHead scope="col">Owner</TableHead>
          <TableHead scope="col">Priority</TableHead>
          <TableHead scope="col">Due date</TableHead>
          <TableHead scope="col">Status</TableHead>
          <TableHead scope="col">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((task) => (
          <TableRow key={task.id}>
            <TableCell className="max-w-64 wrap-anywhere font-medium">{task.name}</TableCell>
            <TableCell>
              {task.images.length > 0 ? (
                <div className="flex items-center gap-2">
                  <a href={task.images[0].url} target="_blank" rel="noreferrer">
                    <Image src={task.images[0].url} alt={`Image for ${task.name}`} width={48} height={48} unoptimized className="size-12 rounded-md bg-muted object-cover" />
                  </a>
                  {task.images.length > 1 && (
                    <span className="text-sm text-muted-foreground">+{task.images.length - 1} more</span>
                  )}
                </div>
              ) : '—'}
            </TableCell>
            <TableCell className="wrap-anywhere">{task.owner?.name ?? 'Unassigned'}</TableCell>
            <TableCell className="capitalize">{task.priority}</TableCell>
            <TableCell className="whitespace-nowrap">{task.dueDate ? <time dateTime={task.dueDate}>{task.dueDate}</time> : '—'}</TableCell>
            <TableCell>
              <label className="checkbox">
                <Checkbox checked={task.isCompleted} disabled={isChangingStatus} aria-label={`Completed status for ${task.name}`} onCheckedChange={() => onToggleCompletion(task.id)} />
                {task.isCompleted ? 'Completed' : 'Active'}
              </label>
            </TableCell>
            <TableCell>
              <div className="row-actions">
                <Button type="button" variant="outline" size="sm" onClick={() => onEditTask(task)} aria-label={`Edit ${task.name}`}>Edit</Button>
                <Button type="button" variant="outline" size="sm" onClick={() => onDeleteTask(task)} aria-label={`Delete ${task.name}`}>Delete</Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
