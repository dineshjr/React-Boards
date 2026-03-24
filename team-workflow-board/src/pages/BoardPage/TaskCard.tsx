import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Card } from '../../components/ui/Card'
import { Tag } from '../../components/ui/Tag'
import { Button } from '../../components/ui/Button'
import type { Task, TaskPriority } from '../../features/tasks/taskTypes'
import { relativeTime } from '../../utils/taskHelpers'
import styles from './TaskCard.module.css'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

const PRIORITY_DOTS: Record<TaskPriority, string> = {
  High: styles.dotHigh,
  Medium: styles.dotMedium,
  Low: styles.dotLow,
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <Card dragging={isDragging} className={styles.card}>
        {/* Drag handle */}
        <div className={styles.dragHandle} {...listeners} aria-label="Drag to reorder" title="Drag">
          ⠿
        </div>

        {/* Header row */}
        <div className={styles.header}>
          <span className={[styles.dot, PRIORITY_DOTS[task.priority]].join(' ')} title={`${task.priority} priority`} />
          <span className={styles.priority}>{task.priority}</span>
          <div className={styles.actions}>
            <Button variant="ghost" size="sm" iconOnly onClick={() => onEdit(task)} aria-label="Edit task">
              ✎
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              onClick={() => onDelete(task.id)}
              aria-label="Delete task"
              className={styles.deleteBtn}
            >
              ✕
            </Button>
          </div>
        </div>

        {/* Title */}
        <p className={styles.title} onClick={() => onEdit(task)}>
          {task.title}
        </p>

        {/* Tags */}
        {task.tags.length > 0 && (
          <div className={styles.tags}>
            {task.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        )}

        {/* Footer */}
        <div className={styles.footer}>
          {task.assignee ? (
            <span className={styles.assignee} title={task.assignee}>
              <span className={styles.avatar}>{task.assignee[0].toUpperCase()}</span>
              {task.assignee}
            </span>
          ) : (
            <span className={styles.unassigned}>Unassigned</span>
          )}
          <span className={styles.time}>{relativeTime(task.updatedAt)}</span>
        </div>
      </Card>
    </div>
  )
}