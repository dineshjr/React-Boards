import type { TaskPriority, TaskStatus } from '../tasks/taskTypes'

export type SortField = 'createdAt' | 'updatedAt' | 'priority'
export type SortDirection = 'asc' | 'desc'

export interface FiltersState {
  statuses: TaskStatus[]
  priorities: TaskPriority[]
  search: string
  sortField: SortField
  sortDirection: SortDirection
}