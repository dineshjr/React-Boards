import React from 'react'
import styles from './Select.module.css'

export interface SelectOption<T extends string = string> {
  value: T
  label: string
}

export interface SelectProps<T extends string = string>
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'value'> {
  label?: string
  options: SelectOption<T>[]
  value: T
  onChange: (value: T) => void
  error?: string
  required?: boolean
}

export function Select<T extends string>({
  label,
  options,
  value,
  onChange,
  error,
  required,
  id,
  className = '',
  ...rest
}: SelectProps<T>) {
  const inputId = id ?? `select-${label?.toLowerCase().replace(/\s+/g, '-')}`

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required} aria-hidden="true">*</span>}
        </label>
      )}
      <div className={styles.selectWrap}>
        <select
          id={inputId}
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          className={[styles.select, error ? styles.hasError : '', className]
            .filter(Boolean)
            .join(' ')}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          required={required}
          {...rest}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className={styles.arrow} aria-hidden="true">▾</span>
      </div>
      {error && (
        <p id={`${inputId}-error`} className={styles.errorMsg} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}