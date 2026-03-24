import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'
import type { Task, TaskDraft, TaskStatus } from './taskTypes'
import { loadTasks, saveTasks } from '../../utils/storage'

interface TasksState {
  items: Task[]
  storageError: boolean
  migrated: boolean
}

const { tasks, migrated, error } = loadTasks()

const initialState: TasksState = {
  items: tasks,
  storageError: error,
  migrated,
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    createTask(state, action: PayloadAction<TaskDraft>) {
      const now = new Date().toISOString()
      const task: Task = {
        ...action.payload,
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
      }
      state.items.push(task)
      saveTasks(state.items)
    },
    updateTask(state, action: PayloadAction<{ id: string; draft: TaskDraft }>) {
      const idx = state.items.findIndex((t) => t.id === action.payload.id)
      if (idx === -1) return
      state.items[idx] = {
        ...state.items[idx],
        ...action.payload.draft,
        updatedAt: new Date().toISOString(),
      }
      saveTasks(state.items)
    },
    deleteTask(state, action: PayloadAction<string>) {
      state.items = state.items.filter((t) => t.id !== action.payload)
      saveTasks(state.items)
    },
    moveTask(state, action: PayloadAction<{ id: string; status: TaskStatus }>) {
      const task = state.items.find((t) => t.id === action.payload.id)
      if (!task) return
      task.status = action.payload.status
      task.updatedAt = new Date().toISOString()
      saveTasks(state.items)
    },
    clearMigrated(state) {
      state.migrated = false
    },
  },
})

export const { createTask, updateTask, deleteTask, moveTask, clearMigrated } = tasksSlice.actions
export default tasksSlice.reducer