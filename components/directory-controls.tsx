import type { FormEvent } from 'react'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/ui/native-select'

export function SearchForm({ label, search, onSearch }: {
  label: string
  search: string
  onSearch: (search: string) => void
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onSearch(String(form.get('search') ?? '').trim())
  }
  return (
    <form className="search" role="search" onSubmit={submit}>
      <Input
        type="search"
        name="search"
        aria-label={label}
        placeholder={label}
        defaultValue={search}
        onChange={(event) => {
          if (!event.target.value && search) onSearch('')
        }}
      />
      <Button type="submit" variant="outline">Search</Button>
    </form>
  )
}

export function Pagination({ page, pageSize, data, loading, itemName, onChange }: {
  page: number
  pageSize: number
  data?: { totalPages: number; totalCount: number }
  loading: boolean
  itemName: 'user' | 'task'
  onChange: (values: { page?: number; pageSize?: number }) => void
}) {
  const lastPage = data ? Math.max(1, data.totalPages) : undefined

  useEffect(() => {
    if (lastPage && page > lastPage) onChange({ page: lastPage })
  }, [lastPage, page, onChange])

  return (
    <div className="toolbar pagination">
      <label className="inline-field">
        Rows per page
        <NativeSelect value={pageSize} onChange={(event) => onChange({ pageSize: Number(event.target.value) })}>
          {[10, 20, 50, 100].map((size) => <option key={size} value={size}>{size}</option>)}
        </NativeSelect>
      </label>
      {data && <span aria-live="polite">{data.totalCount} {itemName}{data.totalCount === 1 ? '' : 's'}</span>}
      <nav aria-label={`${itemName === 'task' ? 'Task' : 'User'} pages`}>
        <Button type="button" variant="outline" disabled={page === 1 || loading} onClick={() => onChange({ page: page - 1 })}>
          Previous
        </Button>
        <span aria-live="polite">{lastPage ? `Page ${page} of ${lastPage}` : `Page ${page}`}</span>
        <Button type="button" variant="outline" disabled={!lastPage || page >= lastPage || loading} onClick={() => onChange({ page: page + 1 })}>
          Next
        </Button>
      </nav>
    </div>
  )
}
