'use client'

import { useQuery } from '@tanstack/react-query'
import { Pagination, SearchForm } from '@/components/directory-controls'
import { UsersTable } from '@/components/users/users-table'
import { Button } from '@/components/ui/button'
import { NativeSelect } from '@/components/ui/native-select'
import { fetchUsers } from '@/lib/users/api'
import { useUsersStore, type UserFilters } from '@/lib/users/store'

export default function UsersPage() {
  const filters = useUsersStore((state) => state.filters)
  const setFilters = useUsersStore((state) => state.setFilters)

  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ['users', 'directory', filters],
    queryFn: ({ signal }) => fetchUsers(filters, signal),
    retry: false,
  })

  return (
    <main className="container">
      <div className="page-heading">
        <h1>Users</h1>
      </div>

      <section className="directory" aria-label="User directory">
        <div className="toolbar">
          <SearchForm label="Search by name" search={filters.search} onSearch={(search) => setFilters({ search })} />

          <label className="inline-field">
            Status
            <NativeSelect value={filters.status} onChange={(event) => setFilters({ status: event.target.value as UserFilters['status'] })}>
              <option value="all">All users</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </NativeSelect>
          </label>
        </div>

        {isPending && <p className="message" role="status">Loading users…</p>}
        {isError && (
          <div className="message">
            <p className="error" role="alert">{data ? 'Could not refresh users.' : 'Could not load users.'}</p>
            <Button type="button" variant="outline" disabled={isFetching} onClick={() => refetch()}>Try again</Button>
          </div>
        )}
        {data && (data.data.length > 0 ? (
          <UsersTable users={data.data} />
        ) : (
          <p className="message">No users found.</p>
        ))}

        <Pagination
          page={filters.page}
          pageSize={filters.pageSize}
          data={data}
          loading={isPending}
          itemName="user"
          onChange={setFilters}
        />
      </section>
    </main>
  )
}
