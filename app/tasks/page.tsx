import type { Metadata } from 'next'
import { TasksPage } from '@/components/tasks/tasks-page'

export const metadata: Metadata = { title: 'Tasks | SoftClub' }

export default async function TasksRoute({ searchParams }: { searchParams: Promise<{ userId?: string }> }) {
  const { userId } = await searchParams
  const id = Number(userId)
  const ownerId = Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : undefined
  return <TasksPage key={ownerId ?? 'all'} ownerId={ownerId} />
}
