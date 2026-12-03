import { userSchema, usersPageSchema, usersSearchParams, type ListUsersParams, type UserInput } from './schema'

const endpoint = '/api/users'
const lists = ['softclub-users', 'list'] as const

export const userKeys = {
  lists,
  list: (params: ListUsersParams) => [...lists, params] as const,
  detail: (id: number) => ['softclub-users', 'detail', id] as const,
}

async function request(path: string, options?: RequestInit) {
  const response = await fetch(path, options)
  if (!response.ok) throw new Error(`Users request failed (${response.status})`)
  return response
}

export async function fetchUsers(params: ListUsersParams, signal: AbortSignal) {
  const response = await request(`${endpoint}?${usersSearchParams(params)}`, { signal })
  return usersPageSchema.parse(await response.json())
}

export async function fetchUser(id: number, signal: AbortSignal) {
  const response = await request(`${endpoint}/${id}`, { signal })
  return userSchema.parse(await response.json())
}

async function writeUser(path: string, method: 'POST' | 'PUT' | 'PATCH', body: UserInput | { status: boolean }) {
  const response = await request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  return userSchema.parse(await response.json())
}

export const createUser = (user: UserInput) => writeUser(endpoint, 'POST', user)
export const updateUser = (id: number, user: UserInput) => writeUser(`${endpoint}/${id}`, 'PUT', user)
export const updateUserStatus = (id: number, status: boolean) => writeUser(`${endpoint}/${id}/status`, 'PATCH', { status })

export async function deleteUser(id: number) {
  await request(`${endpoint}/${id}`, { method: 'DELETE' })
}
