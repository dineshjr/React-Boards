import { createPortal } from 'react-dom'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { removeToast } from '../../../features/toast/toastSlice'
import { Toast } from './Toast'
import styles from './Toast.module.css'

export function ToastContainer() {
  const dispatch = useAppDispatch()
  const toasts = useAppSelector((s) => s.toast.items)

  if (toasts.length === 0) return null

  return createPortal(
    <div className={styles.container} aria-label="Notifications">
      {toasts.map((t) => (
        <Toast
          key={t.id}
          id={t.id}
          message={t.message}
          variant={t.variant}
          onDismiss={(id) => dispatch(removeToast(id))}
        />
      ))}
    </div>,
    document.body
  )
}