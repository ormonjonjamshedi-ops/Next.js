'use client'

import { useState, type ReactElement } from 'react'
import { useFormatter, useTranslations } from 'next-intl'
import { useQuery } from '@tanstack/react-query'
import { LoaderCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { fetchUser, userKeys } from '@/lib/users/client'
import type { User } from '@/lib/users/schema'
import { UserForm } from './user-form'

type UserDialogProps = { children: ReactElement } & (
  { mode: 'create'; user?: never } | { mode: 'details' | 'edit'; user: User }
)

function UserDetails({ user }: { user: User }) {
  const t = useTranslations('Users')
  const format = useFormatter()

  return (
    <>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 rounded-xl bg-muted p-4 text-sm">
        <div><dt className="text-muted-foreground">{t('name')}</dt><dd className="mt-0.5 font-medium wrap-anywhere">{user.name}</dd></div>
        <div><dt className="text-muted-foreground">{t('age')}</dt><dd className="mt-0.5 font-medium">{user.age}</dd></div>
        <div><dt className="text-muted-foreground">{t('id')}</dt><dd className="mt-0.5 font-medium">#{user.id}</dd></div>
        <div><dt className="text-muted-foreground">{t('status')}</dt><dd className="mt-0.5 font-medium">{t(user.status ? 'active' : 'inactive')}</dd></div>
        <div className="col-span-2">
          <dt className="text-muted-foreground">{t('createdAt')}</dt>
          <dd className="mt-0.5 font-medium">
            <time dateTime={user.createdAt}>{format.dateTime(new Date(user.createdAt), { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' })}</time>
          </dd>
        </div>
      </dl>
      <div className="flex justify-end">
        <DialogClose asChild><Button type="button" variant="outline">{t('close')}</Button></DialogClose>
      </div>
    </>
  )
}

function ExistingUser({ id, mode, onSaved }: { id: number; mode: 'details' | 'edit'; onSaved: () => void }) {
  const t = useTranslations('Users')
  const query = useQuery({
    queryKey: userKeys.detail(id),
    queryFn: ({ signal }) => fetchUser(id, signal),
    refetchOnWindowFocus: false,
    retry: false,
  })

  if (query.isPending) {
    return <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground"><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />{t('loadingUser')}</p>
  }
  if (query.isError) {
    return (
      <div className="grid gap-3">
        <p role="alert" className="text-sm text-destructive">{t('loadUserError')}</p>
        <div className="flex justify-end gap-2">
          <DialogClose asChild><Button type="button" variant="outline">{t('close')}</Button></DialogClose>
          <Button type="button" disabled={query.isFetching} onClick={() => void query.refetch()}>{t('retry')}</Button>
        </div>
      </div>
    )
  }

  return mode === 'edit' ? <UserForm user={query.data} onSaved={onSaved} /> : <UserDetails user={query.data} />
}

export function UserDialog({ mode, user, children }: UserDialogProps) {
  const t = useTranslations('Users')
  const [open, setOpen] = useState(false)
  const title = { create: 'addUser', details: 'userDetails', edit: 'editUser' } as const
  const description = { create: 'createDescription', details: 'detailsDescription', edit: 'editDescription' } as const

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-auto">
        <div className="grid gap-1">
          <DialogTitle className="text-xl font-semibold">{t(title[mode])}</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">{t(description[mode])}</DialogDescription>
        </div>
        {open && (mode === 'create'
          ? <UserForm onSaved={() => setOpen(false)} />
          : <ExistingUser id={user.id} mode={mode} onSaved={() => setOpen(false)} />)}
      </DialogContent>
    </Dialog>
  )
}
