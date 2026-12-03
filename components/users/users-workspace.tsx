'use client'

import { useEffect, useState } from 'react'
import { useFormatter, useTranslations } from 'next-intl'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import { ChevronLeft, ChevronRight, LoaderCircle, Search, UserPlus, UsersRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/ui/native-select'
import { fetchUsers, userKeys } from '@/lib/users/client'
import { userLimits, type ListUsersParams } from '@/lib/users/schema'
import { userStatusFilters, useUsersUi } from '@/lib/users/ui-store'
import { UserDialog } from './user-dialog'
import { UserRow } from './user-row'

function UserFilters() {
  const t = useTranslations('Users')
  const search = useUsersUi((state) => state.search)
  const status = useUsersUi((state) => state.status)
  const setSearch = useUsersUi((state) => state.setSearch)
  const setStatus = useUsersUi((state) => state.setStatus)
  const [draft, setDraft] = useState(search)

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
      <form role="search" className="flex w-full gap-2 sm:max-w-sm" onSubmit={(event) => {
        event.preventDefault()
        setSearch(draft)
      }}>
        <div className="relative min-w-0 flex-1">
          <Search aria-hidden="true" className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" />
          <Input type="search" aria-label={t('searchLabel')} placeholder={t('searchLabel')} value={draft}
            onChange={(event) => setDraft(event.target.value)} maxLength={userLimits.searchMax} className="pl-9" />
        </div>
        <Button type="submit" variant="outline">{t('search')}</Button>
      </form>
      <div role="group" aria-label={t('statusFilter')} className="flex max-w-full flex-wrap gap-1 rounded-xl bg-muted p-1">
        {userStatusFilters.map((value) => (
          <Button key={value} type="button" variant={status === value ? 'default' : 'ghost'} className="h-8 px-2.5"
            aria-pressed={status === value} onClick={() => setStatus(value)}>{t(value)}</Button>
        ))}
      </div>
    </div>
  )
}

function UsersScreen() {
  const t = useTranslations('Users')
  const format = useFormatter()
  const search = useUsersUi((state) => state.search)
  const status = useUsersUi((state) => state.status)
  const page = useUsersUi((state) => state.page)
  const pageSize = useUsersUi((state) => state.pageSize)
  const setPage = useUsersUi((state) => state.setPage)
  const setPageSize = useUsersUi((state) => state.setPageSize)
  const params: ListUsersParams = {
    search: search || undefined,
    status: status === 'all' ? undefined : status === 'active' ? 'true' : 'false',
    page,
    pageSize,
  }
  const query = useQuery({
    queryKey: userKeys.list(params),
    queryFn: ({ signal }) => fetchUsers(params, signal),
    retry: 1,
  })
  const result = query.data
  const lastPage = result ? Math.max(1, result.totalPages) : undefined

  useEffect(() => {
    if (lastPage !== undefined && page > lastPage) setPage(lastPage)
  }, [lastPage, page, setPage])

  return (
    <div className="users-workspace min-h-[calc(100vh-8.5rem)] bg-[#f4f6ef] text-foreground">
      <div className="mx-auto grid max-w-5xl gap-5 px-4 py-8 sm:gap-7 sm:px-6 sm:py-12">
        <section aria-labelledby="users-heading" className="flex flex-wrap items-end justify-between gap-5 rounded-[1.75rem] border border-[#dbe7d8] bg-[#e8efe2] p-5 sm:p-8">
          <div>
            <span className="mb-4 grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm"><UsersRound aria-hidden="true" className="size-5" /></span>
            <h1 id="users-heading" className="text-3xl font-semibold tracking-tight sm:text-5xl">{t('title')}</h1>
            <p className="mt-2 max-w-md text-base leading-relaxed text-muted-foreground">{t('description')}</p>
          </div>
          <UserDialog mode="create">
            <Button type="button" className="h-11 px-4"><UserPlus aria-hidden="true" />{t('addUser')}</Button>
          </UserDialog>
        </section>

        <Card className="p-4 sm:p-7">
          <UserFilters />
          {query.isError && (
            <div className="flex flex-wrap items-center justify-between gap-3 py-4">
              <p role="alert" className="text-sm text-destructive">{t('loadError')}</p>
              <Button type="button" variant="outline" disabled={query.isFetching} onClick={() => void query.refetch()}>{t('retry')}</Button>
            </div>
          )}
          {query.isPending && (
            <p role="status" className="flex min-h-48 items-center justify-center gap-2 text-sm text-muted-foreground"><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />{t('loading')}</p>
          )}
          {result?.data.length === 0 && (
            <div className="grid min-h-48 content-center justify-items-center gap-2 text-center">
              <UsersRound aria-hidden="true" className="size-5 text-muted-foreground" />
              <p className="font-medium">{t('empty')}</p>
            </div>
          )}
          {result && result.data.length > 0 && (
            <>
              <div aria-hidden="true" className="hidden grid-cols-[minmax(0,1fr)_5rem_8rem_7.75rem] gap-x-3 border-b border-border px-3 py-3 text-sm text-muted-foreground md:grid">
                <span>{t('name')}</span><span>{t('age')}</span><span>{t('status')}</span><span className="text-right">{t('actions')}</span>
              </div>
              <ul aria-label={t('title')} className="divide-y divide-border">
                {result.data.map((user) => <UserRow key={user.id} user={user} />)}
              </ul>
            </>
          )}

          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-border pt-4 text-sm text-muted-foreground">
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="users-page-size">{t('pageSize')}</label>
              <NativeSelect id="users-page-size" value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))}>
                <option value="10">10</option><option value="20">20</option><option value="50">50</option><option value="100">100</option>
              </NativeSelect>
              {result && <span>{t('total', { count: format.number(result.totalCount) })}</span>}
            </div>
            <nav aria-label={t('pagination')} className="flex items-center gap-2">
              <Button type="button" variant="outline" size="icon" aria-label={t('previous')} disabled={page <= 1 || query.isPending} onClick={() => setPage(page - 1)}><ChevronLeft aria-hidden="true" /></Button>
              <span className="px-1 tabular-nums" aria-live="polite">{lastPage ? t('pageNumber', { page, total: lastPage }) : page}</span>
              <Button type="button" variant="outline" size="icon" aria-label={t('next')} disabled={!lastPage || page >= lastPage || query.isPending} onClick={() => setPage(page + 1)}><ChevronRight aria-hidden="true" /></Button>
            </nav>
          </div>
        </Card>
      </div>
    </div>
  )
}

export function UsersWorkspace() {
  const [client] = useState(() => new QueryClient())
  return <QueryClientProvider client={client}><UsersScreen /></QueryClientProvider>
}
