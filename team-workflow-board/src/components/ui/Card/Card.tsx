import React from 'react'
import styles from './Card.module.css'

export interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  dragging?: boolean
  as?: React.ElementType
}

export function Card({ children, className = '', onClick, dragging = false, as: Tag = 'div' }: CardProps) {
  return (
    <Tag
      className={[styles.card, dragging ? styles.dragging : '', onClick ? styles.clickable : '', className]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') onClick() } : undefined}
    >
      {children}
    </Tag>
  )
}