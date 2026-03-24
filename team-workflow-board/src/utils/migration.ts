import type { Task } from '../features/tasks/taskTypes'

// V1 shape had no 'tags' field and 'assignee' might be missing
interface TaskV1 {
  id: string
  title: string
  description: string
  status: string
  priority: string
  createdAt: string
  updatedAt: string
  assignee?: string
  tags?: string[]
}

export function migrateV1toV2(rawTasks: TaskV1[]): Task[] {
  return rawTasks.map((t) => ({
    id: t.id,
    title: t.title,
    description: t.description ?? '',
    status: (t.status as Task['status']) ?? 'Backlog',
    priority: (t.priority as Task['priority']) ?? 'Medium',
    assignee: t.assignee ?? '',
    tags: t.tags ?? [],
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
  }))
}

export function runMigration(version: number, raw: unknown[]): { tasks: Task[]; migrated: boolean } {
  if (version < 2) {
    return { tasks: migrateV1toV2(raw as TaskV1[]), migrated: true }
  }
  return { tasks: raw as Task[], migrated: false }
}