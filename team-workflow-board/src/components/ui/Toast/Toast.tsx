import { useEffect } from 'react'
import styles from './Toast.module.css'
import type { ToastVariant } from '../../../features/toast/toastSlice'

export interface ToastProps {
  id: string
  message: string
  variant: ToastVariant
  onDismiss: (id: string) => void
}

const ICONS: Record<ToastVariant, string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
}

export function Toast({ id, message, variant, onDismiss }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(id), 4000)
    return () => clearTimeout(timer)
  }, [id, onDismiss])

  return (
    <div className={[styles.toast, styles[variant]].join(' ')} role="status" aria-live="polite">
      <span className={styles.icon}>{ICONS[variant]}</span>
      <span className={styles.message}>{message}</span>
      <button
        className={styles.close}
        onClick={() => onDismiss(id)}
        aria-label="Dismiss notification"
      >
        ✕
      </button>
    </div>
  )
}