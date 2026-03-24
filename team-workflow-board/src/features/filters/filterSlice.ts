import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { FiltersState, SortDirection, SortField } from './filterTypes'
import type { TaskPriority, TaskStatus } from '../tasks/taskTypes'

const initialState: FiltersState = {
  statuses: [],
  priorities: [],
  search: '',
  sortField: 'updatedAt',
  sortDirection: 'desc',
}

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setStatuses(state, action: PayloadAction<TaskStatus[]>) {
      state.statuses = action.payload
    },
    setPriorities(state, action: PayloadAction<TaskPriority[]>) {
      state.priorities = action.payload
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
    },
    setSortField(state, action: PayloadAction<SortField>) {
      state.sortField = action.payload
    },
    setSortDirection(state, action: PayloadAction<SortDirection>) {
      state.sortDirection = action.payload
    },
    setFiltersFromURL(state, action: PayloadAction<Partial<FiltersState>>) {
      return { ...state, ...action.payload }
    },
    resetFilters() {
      return initialState
    },
  },
})

export const {
  setStatuses,
  setPriorities,
  setSearch,
  setSortField,
  setSortDirection,
  setFiltersFromURL,
  resetFilters,
} = filtersSlice.actions

export default filtersSlice.reducer