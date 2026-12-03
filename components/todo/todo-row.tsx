'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { LoaderCircle, Pencil, Trash2 } from 'lucide-react'
import {
  AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { removeTodo, saveTodo, todosKey } from '@/lib/todo/client'
import type { Todo } from '@/lib/todo/schema'
import { cn } from '@/lib/utils'
import { TodoForm } from './todo-form'

type Action = { type: 'delete' } | { type: 'toggle'; completed: boolean }

export function TodoRow({ todo }: { todo: Todo }) {
  const t = useTranslations('Todo')
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const client = useQueryClient()
  const mutation = useMutation({
    mutationFn: async (action: Action) => {
      if (action.type === 'delete') {
        await removeTodo(todo.id)
        return
      }

      return saveTodo({ completed: action.completed }, todo.id)
    },
    onSuccess: async (saved) => {
      await client.cancelQueries({ queryKey: todosKey })
      if (!saved) setDeleteOpen(false)
      client.setQueryData<Todo[]>(todosKey, (current) => saved
        ? current?.map((item) => item.id === saved.id ? saved : item)
        : current?.filter((item) => item.id !== todo.id))
      await client.invalidateQueries({ queryKey: todosKey })
    },
  })

  return (
    <li className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-1.5 px-1 py-2.5 sm:gap-x-3 sm:px-2.5">
      <span className="relative grid size-10 place-items-center">
        <Checkbox
          checked={todo.completed}
          disabled={mutation.isPending}
          aria-label={t(todo.completed ? 'markActive' : 'markCompleted', { title: todo.title })}
          onCheckedChange={(checked) => mutation.mutate({ type: 'toggle', completed: checked === true })}
        />
      </span>
      <span className={cn('wrap-anywhere py-1 text-base font-medium', todo.completed && 'text-muted-foreground line-through')}>
        {todo.title}
      </span>
      <div className="flex items-center gap-0.5">
        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogTrigger asChild>
            <Button type="button" variant="ghost" size="icon" disabled={mutation.isPending} aria-label={t('editTask', { title: todo.title })} title={t('edit')} className="text-muted-foreground">
              <Pencil aria-hidden="true" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <div className="grid gap-1">
              <DialogTitle className="text-xl font-semibold">{t('edit')}</DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">{t('editDescription')}</DialogDescription>
            </div>
            <TodoForm todo={todo} onSaved={() => setEditOpen(false)} />
          </DialogContent>
        </Dialog>
        <AlertDialog open={deleteOpen} onOpenChange={(open) => {
          if (mutation.isPending) return
          if (open || mutation.variables?.type === 'delete') mutation.reset()
          setDeleteOpen(open)
        }}>
          <AlertDialogTrigger asChild>
            <Button type="button" variant="ghost" size="icon" disabled={mutation.isPending} aria-label={t('deleteTask', { title: todo.title })} title={t('delete')} className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
              <Trash2 aria-hidden="true" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent onEscapeKeyDown={(event) => {
            if (mutation.isPending) event.preventDefault()
          }}>
            <div className="grid gap-1">
              <AlertDialogTitle className="text-xl font-semibold">{t('confirmDelete')}</AlertDialogTitle>
              <AlertDialogDescription className="wrap-anywhere text-sm text-muted-foreground">{t('deleteDescription', { title: todo.title })}</AlertDialogDescription>
            </div>
            {mutation.isError && <p role="alert" className="text-sm text-destructive">{t('deleteError')}</p>}
            <div className="flex flex-wrap justify-end gap-2">
              <AlertDialogCancel asChild>
                <Button type="button" variant="outline" disabled={mutation.isPending}>{t('cancel')}</Button>
              </AlertDialogCancel>
              <Button type="button" variant="destructive" onClick={() => mutation.mutate({ type: 'delete' })} disabled={mutation.isPending}>
                {mutation.isPending && <LoaderCircle aria-hidden="true" className="animate-spin" />}
                {mutation.isPending ? t('deleting') : t('delete')}
              </Button>
            </div>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      {mutation.isError && mutation.variables?.type === 'toggle' && (
        <p role="alert" className="col-start-2 col-end-4 pb-1 text-sm text-destructive">{t('saveError')}</p>
      )}
    </li>
  )
}
