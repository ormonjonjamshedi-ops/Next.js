'use client'

import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pagination, SearchForm } from '@/components/directory-controls'
import { Button } from '@/components/ui/button'
import { NativeSelect } from '@/components/ui/native-select'
import { fetchTasks, fetchTaskStatistics, toggleTaskCompletion } from '@/lib/tasks/api'
import type { Task } from '@/lib/tasks/schema'
import { useTasksStore, type TaskFilters } from '@/lib/tasks/store'
import { TaskDialog, type TaskDialogState } from './task-dialog'
import { TasksTable } from './tasks-table'

export function TasksPage({ ownerId }: { ownerId?: number }) {
  const queryClient = useQueryClient()
  const filters = useTasksStore((state) => state.filters)
  const setFilters = useTasksStore((state) => state.setFilters)
  const [dialog, setDialog] = useState<TaskDialogState | null>(null)

  const tasksQuery = useQuery({
    queryKey: ['tasks', 'list', filters, ownerId],
    queryFn: ({ signal }) => fetchTasks(filters, ownerId, signal),
    retry: false,
  })
  const statisticsQuery = useQuery({
    queryKey: ['tasks', 'stats', ownerId],
    queryFn: ({ signal }) => fetchTaskStatistics(ownerId, signal),
    retry: false,
  })

  function refreshTasks() {
    return queryClient.invalidateQueries({ queryKey: ['tasks'] })
  }

  const toggleCompletionRequest = useMutation({ mutationFn: toggleTaskCompletion, onSuccess: refreshTasks })
  const taskList = tasksQuery.data
  const statistics = statisticsQuery.data

  function openEditDialog(task: Task) {
    setDialog({ mode: 'edit', task })
  }

  function openDeleteDialog(task: Task) {
    setDialog({ mode: 'delete', task })
  }

  function closeDialogAndRefreshTasks(changedDialog: TaskDialogState) {
    setDialog((current) => current === changedDialog ? null : current)
    void refreshTasks()
  }

  return (
    <main className="container">
      <div className="page-heading">
        <h1>Tasks</h1>
        <Button type="button" onClick={() => setDialog({ mode: 'add' })}>Add task</Button>
      </div>

      {statistics && (
        <dl aria-label="Task statistics" className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Object.entries(statistics).map(([label, value]) => (
            <div key={label} className="rounded-lg border bg-background px-4 py-3">
              <dt className="text-sm capitalize text-muted-foreground">{label}</dt>
              <dd className="text-xl font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {statisticsQuery.isError && <p className="mb-4 text-sm text-muted-foreground" role="status">Task statistics are unavailable.</p>}

      <section className="directory" aria-label="Task directory">
        <div className="toolbar">
          <SearchForm label="Search tasks" search={filters.search} onSearch={(search) => setFilters({ search })} />
          <label className="inline-field">
            Status
            <NativeSelect value={filters.status} onChange={(event) => setFilters({ status: event.target.value as TaskFilters['status'] })}>
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </NativeSelect>
          </label>
        </div>

        {tasksQuery.isPending && <p className="message" role="status">Loading tasks…</p>}
        {tasksQuery.isError && (
          <div className="message">
            <p className="error" role="alert">Could not load tasks. {tasksQuery.error.message}</p>
            <Button type="button" variant="outline" onClick={() => tasksQuery.refetch()}>Try again</Button>
          </div>
        )}
        {toggleCompletionRequest.isError && <p className="message error" role="alert">{toggleCompletionRequest.error.message}</p>}
        {taskList && (taskList.data.length > 0 ? (
          <TasksTable
            tasks={taskList.data}
            isChangingStatus={toggleCompletionRequest.isPending}
            onToggleCompletion={toggleCompletionRequest.mutate}
            onEditTask={openEditDialog}
            onDeleteTask={openDeleteDialog}
          />
        ) : <p className="message">No tasks found.</p>)}

        <Pagination
          page={filters.page}
          pageSize={filters.pageSize}
          data={taskList}
          loading={tasksQuery.isPending}
          itemName="task"
          onChange={setFilters}
        />
      </section>

      {dialog && (
        <TaskDialog
          dialog={dialog}
          ownerId={ownerId}
          onClose={() => setDialog(null)}
          onTaskChanged={() => closeDialogAndRefreshTasks(dialog)}
        />
      )}
    </main>
  )
}
