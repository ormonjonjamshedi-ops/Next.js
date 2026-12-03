import { z } from 'zod'
import { paginationSchema } from '@/lib/softclub'

const userSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  age: z.number().int(),
  status: z.boolean(),
})

export const usersResponseSchema = paginationSchema.extend({
  data: z.array(userSchema),
})

export type User = z.infer<typeof userSchema>
