import { listUsersParams, userWriteSchema, usersSearchParams } from '@/lib/users/schema'
import { forwardUsersRequest, invalidUserRequest, readUserJson } from '@/lib/users/softclub'

export function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const values = listUsersParams.safeParse({
    search: params.get('search') ?? undefined,
    status: params.get('status') ?? undefined,
    page: params.get('page') ?? undefined,
    pageSize: params.get('pageSize') ?? undefined,
  })
  if (!values.success) return invalidUserRequest()
  return forwardUsersRequest(request, `/api/users?${usersSearchParams(values.data)}`)
}

export async function POST(request: Request) {
  const user = userWriteSchema.safeParse(await readUserJson(request))
  if (!user.success) return invalidUserRequest()
  return forwardUsersRequest(request, '/api/users', user.data)
}
