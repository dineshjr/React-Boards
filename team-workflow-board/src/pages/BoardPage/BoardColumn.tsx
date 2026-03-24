import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type { Task, TaskStatus } from '../../features/tasks/taskTypes'
import { TaskCard } from './TaskCard'
import styles from './BoardColumn.module.css'

interface BoardColumnProps {
  status: TaskStatus
  tasks: Task[]
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

const STATUS_COLORS: Record<TaskStatus, string> = {
  Backlog: styles.headerBacklog,
  'In Progress': styles.headerInProgress,
  Done: styles.headerDone,
}

export function BoardColumn({ status, tasks, onEdit, onDelete }: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status })

  return (
    <div className={[styles.column, isOver ? styles.over : ''].filter(Boolean).join(' ')}>
      <div className={styles.header}>
        <div className={[styles.headerBar, STATUS_COLORS[status]].join(' ')} />
        <h3 className={styles.title}>{status}</h3>
        <span className={styles.count}>{tasks.length}</span>
      </div>

      <div ref={setNodeRef} className={styles.body}>
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.length === 0 ? (
            <div className={styles.empty}>
              <span>No tasks</span>
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  )
}