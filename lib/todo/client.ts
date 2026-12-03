import { todoListSchema, todoSchema, type TodoInput, type TodoUpdate } from './schema'

const endpoint = '/api/todos'
export const todosKey = ['todos'] as const

async function request(path: string, options?: RequestInit) {
  const response = await fetch(path, options)
  if (!response.ok) throw new Error(`Task request failed (${response.status})`)
  return response
}

export async function fetchTodos({ signal }: { signal: AbortSignal }) {
  const response = await request(endpoint, { signal })
  return todoListSchema.parse(await response.json())
}

export async function saveTodo(input: TodoInput | TodoUpdate, id?: string) {
  const response = await request(id ? `${endpoint}/${id}` : endpoint, {
    method: id ? 'PATCH' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return todoSchema.parse(await response.json())
}

export async function removeTodo(id: string) {
  await request(`${endpoint}/${id}`, { method: 'DELETE' })
}
