'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Eye, LoaderCircle, Pencil, Trash2 } from 'lucide-react'
import {
  AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { deleteUser, updateUserStatus, userKeys } from '@/lib/users/client'
import type { User } from '@/lib/users/schema'
import { cn } from '@/lib/utils'
import { UserDialog } from './user-dialog'

export function UserRow({ user }: { user: User }) {
  const t = useTranslations('Users')
  const client = useQueryClient()
  const [deleteOpen, setDeleteOpen] = useState(false)
  const status = useMutation({
    mutationFn: () => updateUserStatus(user.id, !user.status),
    onSuccess: async (updated) => {
      const queryKey = userKeys.detail(updated.id)
      await client.cancelQueries({ queryKey })
      client.setQueryData(queryKey, updated)
      await client.invalidateQueries({ queryKey: userKeys.lists })
    },
  })
  const remove = useMutation({
    mutationFn: () => deleteUser(user.id),
    onSuccess: async () => {
      setDeleteOpen(false)
      client.removeQueries({ queryKey: userKeys.detail(user.id) })
      await client.invalidateQueries({ queryKey: userKeys.lists })
    },
  })
  const initials = user.name.trim().split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join('').toUpperCase()
  const busy = status.isPending || remove.isPending

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-1 py-3.5 md:grid-cols-[minmax(0,1fr)_5rem_8rem_7.75rem] md:px-3">
      <div className="flex min-w-0 items-center gap-3">
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">{initials}</span>
        <div className="min-w-0">
          <p className="font-medium wrap-anywhere">{user.name}</p>
          <p className="text-xs text-muted-foreground">#{user.id}</p>
        </div>
      </div>
      <p className="col-start-1 row-start-2 pl-12 text-sm text-muted-foreground md:col-start-2 md:row-start-1 md:pl-0">
        <span className="md:sr-only">{t('age')} </span>{user.age}
      </p>
      <div className="col-start-2 row-start-1 justify-self-end md:col-start-3 md:justify-self-start">
        <Button
          type="button"
          variant="ghost"
          role="switch"
          aria-checked={user.status}
          aria-label={t('changeStatus', { name: user.name })}
          disabled={busy}
          className={cn('h-8 rounded-full px-2.5 text-xs sm:text-sm', user.status ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground')}
          onClick={() => status.mutate()}
        >
          {status.isPending ? <LoaderCircle aria-hidden="true" className="size-3 animate-spin" /> : <span aria-hidden="true" className={cn('size-1.5 rounded-full', user.status ? 'bg-primary' : 'bg-muted-foreground')} />}
          {t(user.status ? 'active' : 'inactive')}
        </Button>
      </div>
      <div className="col-start-2 row-start-2 flex shrink-0 justify-end gap-0.5 md:col-start-4 md:row-start-1">
        <UserDialog mode="details" user={user}>
          <Button type="button" variant="ghost" size="icon" disabled={busy} className="text-muted-foreground"
            aria-label={t('viewAction', { name: user.name })} title={t('userDetails')}><Eye aria-hidden="true" /></Button>
        </UserDialog>
        <UserDialog mode="edit" user={user}>
          <Button type="button" variant="ghost" size="icon" disabled={busy} className="text-muted-foreground"
            aria-label={t('editAction', { name: user.name })} title={t('editUser')}><Pencil aria-hidden="true" /></Button>
        </UserDialog>
        <AlertDialog open={deleteOpen} onOpenChange={(open) => {
          if (remove.isPending) return
          if (open) remove.reset()
          setDeleteOpen(open)
        }}>
          <AlertDialogTrigger asChild>
            <Button type="button" variant="ghost" size="icon" disabled={busy}
              className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              aria-label={t('deleteAction', { name: user.name })} title={t('delete')}><Trash2 aria-hidden="true" /></Button>
          </AlertDialogTrigger>
          <AlertDialogContent onEscapeKeyDown={(event) => {
            if (remove.isPending) event.preventDefault()
          }}>
            <div className="grid gap-1">
              <AlertDialogTitle className="text-xl font-semibold">{t('confirmDelete')}</AlertDialogTitle>
              <AlertDialogDescription className="text-sm wrap-anywhere text-muted-foreground">{t('deleteDescription', { name: user.name })}</AlertDialogDescription>
            </div>
            {remove.isError && <p role="alert" className="text-sm text-destructive">{t('deleteError')}</p>}
            <div className="flex flex-wrap justify-end gap-2">
              <AlertDialogCancel asChild><Button type="button" variant="outline" disabled={remove.isPending}>{t('cancel')}</Button></AlertDialogCancel>
              <Button type="button" variant="destructive" disabled={remove.isPending} onClick={() => remove.mutate()}>
                {remove.isPending && <LoaderCircle aria-hidden="true" className="animate-spin" />}
                {t(remove.isPending ? 'deleting' : 'delete')}
              </Button>
            </div>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      {status.isError && <p role="alert" className="col-span-full pl-12 text-sm text-destructive">{t('statusError')}</p>}
    </li>
  )
}
