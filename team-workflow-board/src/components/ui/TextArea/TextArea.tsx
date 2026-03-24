import React from 'react'
import styles from '../TextInput/TextInput.module.css'
import localStyles from './TextArea.module.css'

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  required?: boolean
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, required, id, className = '', ...rest }, ref) => {
    const inputId = id ?? `textarea-${label?.toLowerCase().replace(/\s+/g, '-')}`

    return (
      <div className={styles.wrapper}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
            {required && <span className={styles.required} aria-hidden="true">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={[
            styles.input,
            localStyles.textarea,
            error ? styles.hasError : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          required={required}
          {...rest}
        />
        {error && (
          <p id={`${inputId}-error`} className={styles.errorMsg} role="alert">
            {error}
          </p>
        )}
      </div>
    )
  }
)

TextArea.displayName = 'TextArea'