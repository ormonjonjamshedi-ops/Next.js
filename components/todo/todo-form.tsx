'use client'

import { useId } from 'react'
import { useTranslations } from 'next-intl'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { LoaderCircle, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DialogClose } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { saveTodo, todosKey } from '@/lib/todo/client'
import { todoInputSchema, todoTitleLimit, type Todo, type TodoInput } from '@/lib/todo/schema'
import { useTodoUi } from '@/lib/todo/ui-store'
import { cn } from '@/lib/utils'

export function TodoForm({ todo, onSaved }: { todo?: Todo; onSaved?: () => void }) {
  const t = useTranslations('Todo')
  const fieldId = useId()
  const client = useQueryClient()
  const { control, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(todoInputSchema),
    defaultValues: { title: todo?.title ?? '' },
  })

  const mutation = useMutation({
    mutationFn: (input: TodoInput) => saveTodo(input, todo?.id),
    onSuccess: async (saved) => {
      await client.cancelQueries({ queryKey: todosKey })
      client.setQueryData<Todo[]>(todosKey, (current) => {
        if (!current) return undefined
        return todo
          ? current.map((item) => item.id === saved.id ? saved : item)
          : [saved, ...current.filter((item) => item.id !== saved.id)]
      })

      if (!todo && useTodoUi.getState().filter === 'completed') {
        useTodoUi.getState().setFilter('all')
      }

      reset({ title: todo ? saved.title : '' })
      onSaved?.()
      await client.invalidateQueries({ queryKey: todosKey })
    },
  })

  return (
    <form onSubmit={handleSubmit((values) => mutation.mutate(values))} noValidate className="grid gap-2">
      <label htmlFor={fieldId} className={cn('text-sm font-medium', !todo && 'sr-only')}>
        {t('titleLabel')}
      </label>
      <div className={cn('grid gap-2', !todo && 'sm:grid-cols-[1fr_auto]')}>
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              id={fieldId}
              placeholder={t('placeholder')}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? `${fieldId}-error` : undefined}
              readOnly={mutation.isPending}
              className="h-12"
            />
          )}
        />
        {!todo && (
          <Button type="submit" disabled={mutation.isPending} className="h-12 px-5">
            {mutation.isPending ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : <Plus aria-hidden="true" />}
            {mutation.isPending ? t('saving') : t('add')}
          </Button>
        )}
      </div>
      {errors.title && (
        <p id={`${fieldId}-error`} role="alert" className="text-sm text-destructive">
          {errors.title.type === 'too_big' ? t('titleTooLong', { max: todoTitleLimit }) : t('titleRequired')}
        </p>
      )}
      {mutation.isError && <p role="alert" className="text-sm text-destructive">{t('saveError')}</p>}
      {todo && (
        <div className="mt-2 flex flex-wrap justify-end gap-2">
          <DialogClose asChild>
            <Button type="button" variant="outline" disabled={mutation.isPending}>{t('cancel')}</Button>
          </DialogClose>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending && <LoaderCircle aria-hidden="true" className="animate-spin" />}
            {mutation.isPending ? t('saving') : t('save')}
          </Button>
        </div>
      )}
    </form>
  )
}
