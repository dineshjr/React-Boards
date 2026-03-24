import type { TaskPriority, TaskStatus } from '../features/tasks/taskTypes'

export const STATUS_LIST: TaskStatus[] = ['Backlog', 'In Progress', 'Done']

export const PRIORITY_LIST: TaskPriority[] = ['Low', 'Medium', 'High']

export const PRIORITY_ORDER: Record<TaskPriority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
}

export const SCHEMA_VERSION = 2

export const STORAGE_KEY = 'twb_tasks'
export const STORAGE_VERSION_KEY = 'twb_schema_version'