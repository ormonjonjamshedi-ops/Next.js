import { create } from 'zustand'

export const userStatusFilters = ['all', 'active', 'inactive'] as const
type StatusFilter = (typeof userStatusFilters)[number]

type UsersUi = {
  search: string
  status: StatusFilter
  page: number
  pageSize: number
  setSearch: (search: string) => void
  setStatus: (status: StatusFilter) => void
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void
}

export const useUsersUi = create<UsersUi>()((set) => ({
  search: '',
  status: 'all',
  page: 1,
  pageSize: 10,
  setSearch: (search) => set({ search: search.trim(), page: 1 }),
  setStatus: (status) => set({ status, page: 1 }),
  setPage: (page) => set({ page }),
  setPageSize: (pageSize) => set({ pageSize, page: 1 }),
}))
