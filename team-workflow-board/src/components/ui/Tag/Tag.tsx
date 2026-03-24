import styles from './Tag.module.css'

export type TagColor = 'default' | 'amber' | 'blue' | 'green' | 'red'

export interface TagProps {
  label: string
  color?: TagColor
  onRemove?: () => void
  className?: string
}

export function Tag({ label, color = 'default', onRemove, className = '' }: TagProps) {
  return (
    <span className={[styles.tag, styles[color], className].filter(Boolean).join(' ')}>
      {label}
      {onRemove && (
        <button
          type="button"
          className={styles.remove}
          onClick={onRemove}
          aria-label={`Remove tag ${label}`}
        >
          ×
        </button>
      )}
    </span>
  )
}