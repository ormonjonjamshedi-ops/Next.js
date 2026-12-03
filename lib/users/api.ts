import { sendApiRequest } from '@/lib/softclub'
import { usersResponseSchema } from './schema'
import type { UserFilters } from './store'

const usersPath = '/api/users'

export async function fetchUsers(filters: UserFilters, signal: AbortSignal) {
  const params = new URLSearchParams({ page: String(filters.page), pageSize: String(filters.pageSize) })
  if (filters.search) params.set('search', filters.search)
  if (filters.status !== 'all') params.set('status', String(filters.status === 'active'))

  const response = await sendApiRequest(`${usersPath}?${params}`, { signal })
  return usersResponseSchema.parse(await response.json())
}

export async function fetchTaskOwners(signal: AbortSignal) {
  const filters: UserFilters = { search: '', status: 'all', page: 1, pageSize: 100 }
  const firstPage = await fetchUsers(filters, signal)
  const owners = [...firstPage.data]

  for (let page = 2; page <= firstPage.totalPages; page++) {
    const nextPage = await fetchUsers({ ...filters, page }, signal)
    owners.push(...nextPage.data)
  }

  return owners.sort((firstOwner, secondOwner) => firstOwner.name.localeCompare(secondOwner.name))
}
