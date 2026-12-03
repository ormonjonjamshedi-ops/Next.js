import { z } from 'zod'

const apiUrl = 'https://to-dos-api.softclub.tj'

export const paginationSchema = z.object({
  totalCount: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
})

export async function sendApiRequest(path: string, options: RequestInit = {}) {
  const response = await fetch(new URL(path, apiUrl), { ...options, cache: 'no-store' })

  if (response.status === 404) throw new Error('This record was not found.')
  if (!response.ok) throw new Error(`Request failed (${response.status}).`)

  return response
}