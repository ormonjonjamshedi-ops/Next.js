import { z } from 'zod'

export const todoTitleLimit = 120

export const todoInputSchema = z.object({
  title: z.string().trim().min(1).max(todoTitleLimit),
})

export const todoUpdateSchema = todoInputSchema.extend({
  completed: z.boolean(),
}).partial().refine((input) => input.title !== undefined || input.completed !== undefined)

export const todoSchema = z.object({
  id: z.string(),
  title: z.string(),
  completed: z.boolean(),
  createdAt: z.string(),
})

export const todoListSchema = z.array(todoSchema)

export type Todo = z.infer<typeof todoSchema>
export type TodoInput = z.infer<typeof todoInputSchema>
export type TodoUpdate = z.infer<typeof todoUpdateSchema>
