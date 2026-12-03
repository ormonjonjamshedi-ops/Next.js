import { userIdSchema, userStatusSchema } from '@/lib/users/schema'
import { forwardUsersRequest, invalidUserRequest, readUserJson } from '@/lib/users/softclub'

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = userIdSchema.safeParse((await params).id)
  if (!id.success) return invalidUserRequest()
  const user = userStatusSchema.safeParse(await readUserJson(request))
  if (!user.success) return invalidUserRequest()
  return forwardUsersRequest(request, `/api/users/${id.data}/status`, user.data)
}
