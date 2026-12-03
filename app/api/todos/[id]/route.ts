import { deleteTodo, getTodo, updateTodo } from '@/lib/todo/database'
import { todoUpdateSchema } from '@/lib/todo/schema'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ id: string }> }

function notFound() {
  return Response.json({ error: 'Task not found' }, { status: 404 })
}

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params
  const todo = getTodo(id)
  return todo
    ? Response.json(todo, { headers: { 'Cache-Control': 'no-store' } })
    : notFound()
}

export async function PATCH(request: Request, { params }: Context) {
  const input = todoUpdateSchema.safeParse(await request.json().catch(() => null))
  if (!input.success) {
    return Response.json({ error: 'Invalid task update' }, { status: 400 })
  }

  const { id } = await params
  const todo = updateTodo(id, input.data)
  return todo ? Response.json(todo) : notFound()
}

export async function DELETE(_request: Request, { params }: Context) {
  const { id } = await params
  return deleteTodo(id) ? new Response(null, { status: 204 }) : notFound()
}
