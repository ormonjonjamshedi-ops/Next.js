import { create } from 'zustand'

export type UserFilters = {
  search: string
  status: 'all' | 'active' | 'inactive'
  page: number
  pageSize: number
}

type UsersStore = {
  filters: UserFilters
  setFilters: (changes: Partial<UserFilters>) => void
}

export const useUsersStore = create<UsersStore>((set) => ({
  filters: { search: '', status: 'all', page: 1, pageSize: 10 },
  setFilters: (changes) => set((state) => ({
    filters: { ...state.filters, page: 1, ...changes },
  })),
}))
