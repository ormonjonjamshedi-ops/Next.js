import { create } from 'zustand'

export type TaskFilters = {
  search: string
  status: 'all' | 'active' | 'completed'
  page: number
  pageSize: number
}

type TasksStore = {
  filters: TaskFilters
  setFilters: (changes: Partial<TaskFilters>) => void
}

export const useTasksStore = create<TasksStore>((set) => ({
  filters: { search: '', status: 'all', page: 1, pageSize: 10 },
  setFilters: (changes) => set((state) => ({
    filters: { ...state.filters, page: 1, ...changes },
  })),
}))
