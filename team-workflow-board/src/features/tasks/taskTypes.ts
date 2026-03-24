export type TaskStatus = 'Backlog' | 'In Progress' | 'Done'
export type TaskPriority = 'Low' | 'Medium' | 'High'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assignee: string
  tags: string[]
  createdAt: string // ISO string
  updatedAt: string // ISO string
}

export type TaskDraft = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>