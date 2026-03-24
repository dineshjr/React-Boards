import React from 'react'
import { TextInput } from '../ui/Textinput'
import { TextArea } from '../ui/TextArea'
import { Select } from '../ui/Select'
import { Tag } from '../ui/Tag'
import { Button } from '../ui/Button'
import type { useTaskForm } from '../../hooks/useTaskForm'
import { STATUS_LIST, PRIORITY_LIST } from '../../utils/constants'
import styles from './TaskForm.module.css'

type FormHook = ReturnType<typeof useTaskForm>

interface TaskFormProps {
  form: FormHook
}

const statusOptions = STATUS_LIST.map((s) => ({ value: s, label: s }))
const priorityOptions = PRIORITY_LIST.map((p) => ({ value: p, label: p }))

export function TaskForm({ form }: TaskFormProps) {
  const { draft, errors, tagInput, setTagInput, setField, addTag, removeTag } = form

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addTag()
    }
  }

  return (
    <div className={styles.form}>
      <TextInput
        label="Title"
        required
        value={draft.title}
        onChange={(e) => setField('title', e.target.value)}
        error={errors.title}
        placeholder="Short task title…"
        autoFocus
      />

      <TextArea
        label="Description"
        value={draft.description}
        onChange={(e) => setField('description', e.target.value)}
        placeholder="Describe the task in detail…"
        rows={4}
      />

      <div className={styles.row}>
        <Select
          label="Status"
          options={statusOptions}
          value={draft.status}
          onChange={(v) => setField('status', v)}
        />
        <Select
          label="Priority"
          options={priorityOptions}
          value={draft.priority}
          onChange={(v) => setField('priority', v)}
        />
      </div>

      <TextInput
        label="Assignee"
        value={draft.assignee}
        onChange={(e) => setField('assignee', e.target.value)}
        placeholder="Name or username…"
      />

      <div className={styles.tagSection}>
        <label className={styles.tagLabel}>Tags</label>
        <div className={styles.tagInputRow}>
          <TextInput
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder="Add tag and press Enter…"
          />
          <Button type="button" variant="secondary" size="md" onClick={addTag}>
            Add
          </Button>
        </div>
        {draft.tags.length > 0 && (
          <div className={styles.tags}>
            {draft.tags.map((tag) => (
              <Tag key={tag} label={tag} onRemove={() => removeTag(tag)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}