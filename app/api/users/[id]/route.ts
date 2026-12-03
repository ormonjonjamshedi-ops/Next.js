import { userIdSchema, userWriteSchema } from '@/lib/users/schema'
import { forwardUsersRequest, invalidUserRequest, readUserJson } from '@/lib/users/softclub'

type Context = { params: Promise<{ id: string }> }

export async function GET(request: Request, { params }: Context) {
  const id = userIdSchema.safeParse((await params).id)
  if (!id.success) return invalidUserRequest()
  return forwardUsersRequest(request, `/api/users/${id.data}`)
}

export async function PUT(request: Request, { params }: Context) {
  const id = userIdSchema.safeParse((await params).id)
  if (!id.success) return invalidUserRequest()
  const user = userWriteSchema.safeParse(await readUserJson(request))
  if (!user.success) return invalidUserRequest()
  return forwardUsersRequest(request, `/api/users/${id.data}`, user.data)
}

export async function DELETE(request: Request, { params }: Context) {
  const id = userIdSchema.safeParse((await params).id)
  if (!id.success) return invalidUserRequest()
  return forwardUsersRequest(request, `/api/users/${id.data}`)
}
