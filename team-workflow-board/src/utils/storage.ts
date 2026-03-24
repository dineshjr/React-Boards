import type { Task } from '../features/tasks/taskTypes'
import { SCHEMA_VERSION, STORAGE_KEY, STORAGE_VERSION_KEY } from './constants'
import { runMigration } from './migration'

export interface LoadResult {
  tasks: Task[]
  migrated: boolean
  error: boolean
}

export function loadTasks(): LoadResult {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const versionRaw = localStorage.getItem(STORAGE_VERSION_KEY)
    const version = versionRaw ? parseInt(versionRaw, 10) : 1

    if (!raw) return { tasks: [], migrated: false, error: false }

    const parsed = JSON.parse(raw) as unknown[]
    const { tasks, migrated } = runMigration(version, parsed)

    if (migrated) {
      saveTasks(tasks)
    }

    return { tasks, migrated, error: false }
  } catch {
    return { tasks: [], migrated: false, error: true }
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    localStorage.setItem(STORAGE_VERSION_KEY, String(SCHEMA_VERSION))
  } catch {
    // Storage unavailable — silently fail, state still works in-memory
  }
}