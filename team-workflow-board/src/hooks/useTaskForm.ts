import { useState, useCallback } from 'react'
import type { TaskDraft, TaskPriority, TaskStatus } from '../features/tasks/taskTypes'

export interface TaskFormErrors {
  title?: string
  assignee?: string
}

const defaultDraft: TaskDraft = {
  title: '',
  description: '',
  status: 'Backlog',
  priority: 'Medium',
  assignee: '',
  tags: [],
}

export function useTaskForm(initial?: Partial<TaskDraft>) {
  const [draft, setDraft] = useState<TaskDraft>({ ...defaultDraft, ...initial })
  const [originalDraft] = useState<TaskDraft>({ ...defaultDraft, ...initial })
  const [errors, setErrors] = useState<TaskFormErrors>({})
  const [tagInput, setTagInput] = useState('')

  const isDirty = JSON.stringify(draft) !== JSON.stringify(originalDraft)

  const setField = useCallback(<K extends keyof TaskDraft>(key: K, value: TaskDraft[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }, [])

  const addTag = useCallback(() => {
    const tag = tagInput.trim()
    if (tag && !draft.tags.includes(tag)) {
      setDraft((prev) => ({ ...prev, tags: [...prev.tags, tag] }))
    }
    setTagInput('')
  }, [tagInput, draft.tags])

  const removeTag = useCallback((tag: string) => {
    setDraft((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }))
  }, [])

  const validate = useCallback((): boolean => {
    const newErrors: TaskFormErrors = {}
    if (!draft.title.trim()) newErrors.title = 'Title is required'
    if (draft.title.trim().length > 120) newErrors.title = 'Title must be 120 characters or fewer'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [draft])

  const reset = useCallback(() => {
    setDraft({ ...defaultDraft, ...initial })
    setErrors({})
    setTagInput('')
  }, [initial])

  return {
    draft,
    errors,
    isDirty,
    tagInput,
    setTagInput,
    setField,
    addTag,
    removeTag,
    validate,
    reset,
    setStatus: (s: TaskStatus) => setField('status', s),
    setPriority: (p: TaskPriority) => setField('priority', p),
  }
}