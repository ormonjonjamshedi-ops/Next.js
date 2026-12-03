'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import { CircleCheck, ClipboardList, ListTodo, LoaderCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { fetchTodos, todosKey } from '@/lib/todo/client'
import { todoFilters, useTodoUi } from '@/lib/todo/ui-store'
import { TodoForm } from './todo-form'
import { TodoRow } from './todo-row'

function TodoScreen() {
  const t = useTranslations('Todo')
  const filter = useTodoUi((state) => state.filter)
  const setFilter = useTodoUi((state) => state.setFilter)
  const query = useQuery({ queryKey: todosKey, queryFn: fetchTodos, retry: 1 })
  const todos = query.data ?? []
  const completed = todos.filter((todo) => todo.completed).length
  const counts = { all: todos.length, active: todos.length - completed, completed }
  const visibleTodos = filter === 'all' ? todos : todos.filter((todo) => todo.completed === (filter === 'completed'))
  const percent = counts.all ? Math.round(100 * completed / counts.all) : 0

  return (
    <div className="todo-workspace min-h-[calc(100vh-8.5rem)] bg-[#f4f6ef] text-foreground">
      <div className="mx-auto grid max-w-5xl gap-5 px-4 py-8 sm:gap-7 sm:px-6 sm:py-12">
        <section aria-labelledby="todo-heading" className="grid gap-6 rounded-[1.75rem] border border-[#dbe7d8] bg-[#e8efe2] p-5 sm:p-8 md:grid-cols-[1fr_17rem] md:items-center md:gap-8">
          <div>
            <span className="mb-4 grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <ListTodo aria-hidden="true" className="size-5" />
            </span>
            <h1 id="todo-heading" className="text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-tight">{t('title')}</h1>
            <p className="mt-2 max-w-md text-base leading-relaxed text-muted-foreground">{t('description')}</p>
          </div>
          <Card className="border-transparent bg-[#123e30] p-5 text-white sm:p-6">
            <p className="flex items-center gap-2 text-sm font-medium text-[#cde5d5]">
              <CircleCheck aria-hidden="true" className="size-4" />
              {t('progress')}
            </p>
            <p className="my-2 text-3xl font-semibold tabular-nums sm:text-4xl">{query.data ? `${percent}%` : '—'}</p>
            {query.data && (
              <meter
                min={0}
                max={100}
                value={percent}
                aria-label={t('progress')}
                className="block h-2.5 w-full appearance-none [&::-webkit-meter-bar]:rounded-full [&::-webkit-meter-bar]:border-0 [&::-webkit-meter-bar]:bg-white/20 [&::-webkit-meter-optimum-value]:rounded-full [&::-webkit-meter-optimum-value]:bg-[#b9dea5] [&::-moz-meter-bar]:rounded-full [&::-moz-meter-bar]:bg-[#b9dea5]"
              />
            )}
          </Card>
        </section>

        <Card className="p-4 sm:p-7">
          <TodoForm />
          <div className="mt-6 flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold tracking-tight">{t('listHeading')}</h2>
            <div role="group" aria-label={t('filterLabel')} className="flex w-fit max-w-full flex-wrap gap-1 rounded-xl bg-muted p-1">
              {todoFilters.map((value) => (
                <Button
                  key={value}
                  type="button"
                  variant={filter === value ? 'default' : 'ghost'}
                  aria-pressed={filter === value}
                  onClick={() => setFilter(value)}
                  className="h-9 px-2.5 sm:px-3"
                >
                  {t(value)}
                  {query.data && <span className="tabular-nums opacity-80">{counts[value]}</span>}
                </Button>
              ))}
            </div>
          </div>

          {query.isPending && (
            <div role="status" className="flex items-center justify-center gap-2 py-12 text-muted-foreground">
              <LoaderCircle aria-hidden="true" className="size-5 animate-spin" /> {t('loading')}
            </div>
          )}
          {query.isError && (
            <div className="flex flex-wrap items-center justify-between gap-3 py-4">
              <p role="alert" className="text-sm text-destructive">{t('loadError')}</p>
              <Button type="button" variant="outline" onClick={() => void query.refetch()} disabled={query.isFetching}>{t('retry')}</Button>
            </div>
          )}
          {visibleTodos.length > 0 && (
            <ul aria-label={t('listHeading')} className="divide-y divide-border">
              {visibleTodos.map((todo) => <TodoRow key={todo.id} todo={todo} />)}
            </ul>
          )}
          {query.data && visibleTodos.length === 0 && (
            <div className="grid justify-items-center gap-2 px-2 py-10 text-center sm:py-14">
              <span className="mb-1 grid size-11 place-items-center rounded-xl bg-accent text-primary">
                <ClipboardList aria-hidden="true" className="size-5" />
              </span>
              <p className="font-medium">{t(todos.length ? 'emptyFilter' : 'empty')}</p>
              <p className="text-sm text-muted-foreground">{t(todos.length ? 'emptyFilterDescription' : 'emptyDescription')}</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

export function TodoWorkspace() {
  const [client] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={client}>
      <TodoScreen />
    </QueryClientProvider>
  )
}
