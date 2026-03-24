import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { sortTasks } from '../../utils/taskHelpers'

const selectAllTasks = (state: RootState) => state.tasks.items
const selectFilters = (state: RootState) => state.filters

export const selectFilteredTasks = createSelector(
  selectAllTasks,
  selectFilters,
  (tasks, filters) => {
    let result = tasks

    if (filters.statuses.length > 0) {
      result = result.filter((t) => filters.statuses.includes(t.status))
    }

    if (filters.priorities.length > 0) {
      result = result.filter((t) => filters.priorities.includes(t.priority))
    }

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      )
    }

    return sortTasks(result, filters.sortField, filters.sortDirection)
  }
)

export const selectTasksByStatus = createSelector(
  selectFilteredTasks,
  (tasks) => {
    return {
      Backlog: tasks.filter((t) => t.status === 'Backlog'),
      'In Progress': tasks.filter((t) => t.status === 'In Progress'),
      Done: tasks.filter((t) => t.status === 'Done'),
    }
  }
)

export const selectMigrated = (state: RootState) => state.tasks.migrated
export const selectStorageError = (state: RootState) => state.tasks.storageError