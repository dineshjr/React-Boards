import { formatDistanceToNow } from 'date-fns'
import type { Task, TaskPriority } from '../features/tasks/taskTypes'
import { PRIORITY_ORDER } from './constants'

export function relativeTime(isoString: string): string {
  try {
    return formatDistanceToNow(new Date(isoString), { addSuffix: true })
  } catch {
    return 'unknown'
  }
}

export function priorityValue(p: TaskPriority): number {
  return PRIORITY_ORDER[p]
}

export function sortTasks(tasks: Task[], field: string, direction: string): Task[] {
  return [...tasks].sort((a, b) => {
    let valA: number | string
    let valB: number | string

    if (field === 'priority') {
      valA = priorityValue(a.priority)
      valB = priorityValue(b.priority)
    } else if (field === 'createdAt') {
      valA = new Date(a.createdAt).getTime()
      valB = new Date(b.createdAt).getTime()
    } else {
      valA = new Date(a.updatedAt).getTime()
      valB = new Date(b.updatedAt).getTime()
    }

    if (valA < valB) return direction === 'asc' ? -1 : 1
    if (valA > valB) return direction === 'asc' ? 1 : -1
    return 0
  })
}