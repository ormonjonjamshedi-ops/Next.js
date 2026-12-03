import { z } from 'zod'
import { paginationSchema } from '@/lib/softclub'

export const priorities = ['low', 'medium', 'high'] as const

export const taskInputSchema = z.object({
  name: z.string().trim().min(1, 'Enter a task name.').max(100, 'Use 100 characters or fewer.'),
  description: z.string().trim().min(1, 'Enter a description.').max(1000, 'Use 1,000 characters or fewer.'),
  userId: z.number('Choose an owner.').int().min(1, 'Choose an owner.'),
  priority: z.enum(priorities),
  dueDate: z.union([z.iso.date(), z.literal('')]),
})

export const imageAccept = 'image/jpeg,image/png,image/webp,image/gif'
export const maxImagesPerTask = 10

export const taskImagesSchema = z.array(
  z.file().max(5 * 1024 * 1024, 'Each image must be 5 MB or smaller.')
)

export const taskSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  description: z.string().nullish(),
  userId: z.number().int().nullish(),
  owner: z.object({ name: z.string() }).nullish(),
  isCompleted: z.boolean(),
  priority: z.enum(priorities),
  dueDate: z.iso.date().nullish(),
  images: z.array(z.object({ id: z.number().int(), url: z.url({ protocol: /^https?$/ }) })),
})

export const tasksResponseSchema = paginationSchema.extend({ data: z.array(taskSchema) })

export const taskStatsSchema = z.object({
  total: z.number().int().nonnegative(),
  active: z.number().int().nonnegative(),
  completed: z.number().int().nonnegative(),
  overdue: z.number().int().nonnegative(),
})

export type Task = z.infer<typeof taskSchema>
export type TaskInput = z.infer<typeof taskInputSchema>
