import { create } from 'zustand'

export const todoFilters = ['all', 'active', 'completed'] as const
type TodoFilter = (typeof todoFilters)[number]

type TodoUi = {
  filter: TodoFilter
  setFilter: (filter: TodoFilter) => void
}

export const useTodoUi = create<TodoUi>()((set) => ({
  filter: 'all',
  setFilter: (filter) => set({ filter }),
}))
