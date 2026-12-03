import { z } from 'zod'

export const userLimits = { nameMin: 2, nameMax: 50, ageMin: 1, ageMax: 120, searchMax: 100 } as const

const userAge = z.number().int().min(userLimits.ageMin).max(userLimits.ageMax)

export const userStatusSchema = z.object({ status: z.boolean() })
export const userInputSchema = userStatusSchema.extend({
  name: z.string().trim().min(userLimits.nameMin).max(userLimits.nameMax),
  age: userAge,
})

export const userWriteSchema = userInputSchema.partial({ status: true })
export const userFormSchema = userInputSchema.extend({
  age: z.string().trim().regex(/^\d+$/).transform(Number).pipe(userAge),
})

const positiveInteger = (max: number) => z.string().regex(/^[1-9]\d*$/)
  .transform(Number).pipe(z.number().int().max(max))

export const userIdSchema = positiveInteger(2_147_483_647)
export const listUsersParams = z.object({
  search: z.string().trim().max(userLimits.searchMax).optional(),
  status: z.enum(['true', 'false']).optional(),
  page: positiveInteger(1_000_000).optional(),
  pageSize: positiveInteger(100).optional(),
})

export const userSchema = userStatusSchema.extend({
  id: z.number().int().positive(),
  name: z.string(),
  age: z.number().int(),
  createdAt: z.iso.datetime({ offset: true }),
})

export const usersPageSchema = z.object({
  data: z.array(userSchema),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  totalCount: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
})

export type User = z.infer<typeof userSchema>
export type UserInput = z.infer<typeof userInputSchema>
export type UserFormValues = z.input<typeof userFormSchema>
export type ListUsersParams = z.infer<typeof listUsersParams>

export function usersSearchParams(values: ListUsersParams) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined && value !== '') params.set(key, String(value))
  }
  return params
}
