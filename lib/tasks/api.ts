import { sendApiRequest } from '@/lib/softclub'
import { taskSchema, taskStatsSchema, tasksResponseSchema, type TaskInput } from './schema'
import type { TaskFilters } from './store'

const tasksPath = '/api/todos'

export async function fetchTasks(filters: TaskFilters, userId: number | undefined, signal: AbortSignal) {
  const params = new URLSearchParams({
    page: String(filters.page),
    pageSize: String(filters.pageSize),
  })
  if (userId) params.set('userId', String(userId))
  if (filters.search) params.set('search', filters.search)
  if (filters.status !== 'all') params.set('isCompleted', String(filters.status === 'completed'))
  const response = await sendApiRequest(`${tasksPath}?${params}`, { signal })
  return tasksResponseSchema.parse(await response.json())
}

export async function fetchTaskStatistics(userId: number | undefined, signal: AbortSignal) {
  const query = userId ? `?userId=${userId}` : ''
  const response = await sendApiRequest(`${tasksPath}/stats${query}`, { signal })
  return taskStatsSchema.parse(await response.json())
}

export async function fetchTask(taskId: number, signal: AbortSignal) {
  const response = await sendApiRequest(`${tasksPath}/${taskId}`, { signal })
  return taskSchema.parse(await response.json())
}

export async function createTask(task: TaskInput, images: File[]) {
  const form = new FormData()
  form.set('name', task.name)
  form.set('description', task.description)
  form.set('userId', String(task.userId))
  form.set('priority', task.priority)
  if (task.dueDate) form.set('dueDate', task.dueDate)
  for (const image of images) form.append('images', image)

  await sendApiRequest(tasksPath, { method: 'POST', body: form })
}

export async function updateTask(taskId: number, task: TaskInput) {
  await sendApiRequest(`${tasksPath}/${taskId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...task, dueDate: task.dueDate || null }),
  })
}

export async function deleteTask(taskId: number) {
  await sendApiRequest(`${tasksPath}/${taskId}`, { method: 'DELETE' })
}

export async function toggleTaskCompletion(taskId: number) {
  await sendApiRequest(`${tasksPath}/${taskId}/status`, { method: 'PATCH' })
}

export async function uploadTaskImages(taskId: number, images: File[]) {
  const form = new FormData()
  for (const image of images) form.append('images', image)
  await sendApiRequest(`${tasksPath}/${taskId}/images`, { method: 'POST', body: form })
}

