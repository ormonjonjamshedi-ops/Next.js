import { createTodo, listTodos } from '@/lib/todo/database'
import { todoInputSchema } from '@/lib/todo/schema'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export function GET() {
  return Response.json(listTodos(), { headers: { 'Cache-Control': 'no-store' } })
}

export async function POST(request: Request) {
  const input = todoInputSchema.safeParse(await request.json().catch(() => null))
  if (!input.success) {
    return Response.json({ error: 'Invalid task title' }, { status: 400 })
  }

  return Response.json(createTodo(input.data), { status: 201 })
}
