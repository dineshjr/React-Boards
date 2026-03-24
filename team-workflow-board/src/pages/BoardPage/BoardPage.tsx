import { useState, useCallback, useEffect } from 'react'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { createTask, updateTask, deleteTask, moveTask, clearMigrated } from '../../features/tasks/taskSlice'
import {
  setStatuses,
  setPriorities,
  setSearch,
  setSortField,
  setSortDirection,
  resetFilters,
} from '../../features/filters/filterSlice'
import { addToast } from '../../features/toast/toastSlice'
import { selectTasksByStatus, selectMigrated, selectStorageError } from '../../features/tasks/taskSelector'
import { useFiltersFromURL } from '../../hooks/useFiltersFromURL'
import { useTaskForm } from '../../hooks/useTaskForm'
import { useDebounce } from '../../hooks/useDebounce'
import { BoardColumn } from './BoardColumn'
import { Modal } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'
import { TextInput } from '../../components/ui/Textinput'
import { Select } from '../../components/ui/Select'
import { TaskForm } from '../../components/TaskForm'
import type { Task, TaskStatus } from '../../features/tasks/taskTypes'
import { STATUS_LIST, PRIORITY_LIST } from '../../utils/constants'
import styles from './BoardPage.module.css'

const SORT_OPTIONS = [
  { value: 'updatedAt', label: 'Last Updated' },
  { value: 'createdAt', label: 'Created' },
  { value: 'priority', label: 'Priority' },
]

const DIR_OPTIONS = [
  { value: 'desc', label: '↓ Desc' },
  { value: 'asc', label: '↑ Asc' },
]

export function BoardPage() {
  useFiltersFromURL()

  const dispatch = useAppDispatch()
  const tasksByStatus = useAppSelector(selectTasksByStatus)
  const filters = useAppSelector((s) => s.filters)
  const migrated = useAppSelector(selectMigrated)
  const storageError = useAppSelector(selectStorageError)

  const [createOpen, setCreateOpen] = useState(false)
  const [editTask, setEditTask] = useState<Task | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const createForm = useTaskForm()
  const editForm = useTaskForm(editTask ?? undefined)

  const [searchInput, setSearchInput] = useState(filters.search)
  const debouncedSearch = useDebounce(searchInput, 300)

  useEffect(() => {
    dispatch(setSearch(debouncedSearch))
  }, [debouncedSearch, dispatch])

  // Show migration toast once
  useEffect(() => {
    if (migrated) {
      dispatch(addToast({ message: 'Data migrated to latest schema.', variant: 'info' }))
      dispatch(clearMigrated())
    }
  }, [migrated, dispatch])

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event
      if (!over) return
      const overId = over.id as string
      const isColumn = (STATUS_LIST as string[]).includes(overId)
      if (isColumn) {
        dispatch(moveTask({ id: active.id as string, status: overId as TaskStatus }))
      }
    },
    [dispatch]
  )

  const handleCreate = useCallback(() => {
    if (!createForm.validate()) return
    dispatch(createTask(createForm.draft))
    dispatch(addToast({ message: 'Task created.', variant: 'success' }))
    createForm.reset()
    setCreateOpen(false)
  }, [createForm, dispatch])

  const handleCloseCreate = useCallback(() => {
    if (createForm.isDirty) {
      if (!window.confirm('Discard unsaved changes?')) return
    }
    createForm.reset()
    setCreateOpen(false)
  }, [createForm])

  const handleEdit = useCallback((task: Task) => {
    setEditTask(task)
  }, [])

  const handleSaveEdit = useCallback(() => {
    if (!editTask) return
    if (!editForm.validate()) return
    dispatch(updateTask({ id: editTask.id, draft: editForm.draft }))
    dispatch(addToast({ message: 'Task updated.', variant: 'success' }))
    setEditTask(null)
  }, [editTask, editForm, dispatch])

  const handleCloseEdit = useCallback(() => {
    if (editForm.isDirty) {
      if (!window.confirm('Discard unsaved changes?')) return
    }
    setEditTask(null)
  }, [editForm])

  const handleDelete = useCallback(
    (id: string) => setDeleteConfirm(id),
    []
  )

  const confirmDelete = useCallback(() => {
    if (!deleteConfirm) return
    dispatch(deleteTask(deleteConfirm))
    dispatch(addToast({ message: 'Task deleted.', variant: 'success' }))
    setDeleteConfirm(null)
  }, [deleteConfirm, dispatch])

  const toggleStatus = (s: TaskStatus) => {
    const next = filters.statuses.includes(s)
      ? filters.statuses.filter((x) => x !== s)
      : [...filters.statuses, s]
    dispatch(setStatuses(next))
  }

  const togglePriority = (p: (typeof PRIORITY_LIST)[number]) => {
    const next = filters.priorities.includes(p)
      ? filters.priorities.filter((x) => x !== p)
      : [...filters.priorities, p]
    dispatch(setPriorities(next))
  }

  const totalFiltered =
    tasksByStatus['Backlog'].length +
    tasksByStatus['In Progress'].length +
    tasksByStatus['Done'].length

  const hasActiveFilters =
    filters.statuses.length > 0 ||
    filters.priorities.length > 0 ||
    filters.search.trim() !== ''

  return (
    <div className={styles.page}>
      {/* Topbar */}
      <header className={styles.topbar}>
        <div className={styles.logo}>
          <span className={styles.logoDot} />
          WorkBoard
        </div>
        <Button variant="primary" size="md" onClick={() => setCreateOpen(true)}>
          + New Task
        </Button>
      </header>

      {/* Banners */}
      {storageError && (
        <div className={styles.storageError}>
          ⚠ localStorage unavailable — changes won't persist across sessions.
        </div>
      )}

      {/* Filter bar */}
      <div className={styles.filterBar}>
        <div className={styles.searchWrap}>
          <TextInput
            placeholder="Search tasks…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label="Search tasks"
          />
        </div>

        <div className={styles.filterGroup}>
          <div>
            <div className={styles.sortLabel} style={{ marginBottom: 4 }}>Status</div>
            <div className={styles.filterChips}>
              {STATUS_LIST.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={[styles.filterChip, filters.statuses.includes(s) ? styles.active : ''].join(' ')}
                  onClick={() => toggleStatus(s)}
                  aria-pressed={filters.statuses.includes(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className={styles.sortLabel} style={{ marginBottom: 4 }}>Priority</div>
            <div className={styles.filterChips}>
              {PRIORITY_LIST.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={[styles.filterChip, filters.priorities.includes(p) ? styles.active : ''].join(' ')}
                  onClick={() => togglePriority(p)}
                  aria-pressed={filters.priorities.includes(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.sortRow}>
          <span className={styles.sortLabel}>Sort</span>
          <Select
            options={SORT_OPTIONS}
            value={filters.sortField}
            onChange={(v) => dispatch(setSortField(v as typeof filters.sortField))}
            aria-label="Sort by"
          />
          <Select
            options={DIR_OPTIONS}
            value={filters.sortDirection}
            onChange={(v) => dispatch(setSortDirection(v as typeof filters.sortDirection))}
            aria-label="Sort direction"
          />
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={() => { dispatch(resetFilters()); setSearchInput('') }}>
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Board */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <main className={styles.board}>
          {totalFiltered === 0 && hasActiveFilters ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>⊘</div>
              <p className={styles.emptyTitle}>No tasks match your filters</p>
              <p className={styles.emptyText}>Try adjusting the filters or clearing them to see all tasks.</p>
              <Button variant="secondary" onClick={() => { dispatch(resetFilters()); setSearchInput('') }}>
                Clear Filters
              </Button>
            </div>
          ) : (
            STATUS_LIST.map((status) => (
              <BoardColumn
                key={status}
                status={status}
                tasks={tasksByStatus[status]}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </main>
      </DndContext>

      {/* Create modal */}
      <Modal
        open={createOpen}
        onClose={handleCloseCreate}
        title="New Task"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={handleCloseCreate}>Cancel</Button>
            <Button variant="primary" onClick={handleCreate}>Create Task</Button>
          </>
        }
      >
        <TaskForm form={createForm} />
      </Modal>

      {/* Edit modal */}
      <Modal
        open={editTask !== null}
        onClose={handleCloseEdit}
        title="Edit Task"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={handleCloseEdit}>Cancel</Button>
            <Button variant="primary" onClick={handleSaveEdit}>Save Changes</Button>
          </>
        }
      >
        {editTask && <TaskForm form={editForm} />}
      </Modal>

      {/* Delete confirm modal */}
      <Modal
        open={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Task"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
          </>
        }
      >
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6 }}>
          Are you sure you want to delete this task? This action cannot be undone.
        </p>
      </Modal>
    </div>
  )
}