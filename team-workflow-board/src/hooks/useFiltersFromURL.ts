import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { setFiltersFromURL } from '../features/filters/filterSlice'
import type { FiltersState, SortDirection, SortField } from '../features/filters/filterTypes'
import type { TaskPriority, TaskStatus } from '../features/tasks/taskTypes'

const STATUS_VALUES: TaskStatus[] = ['Backlog', 'In Progress', 'Done']
const PRIORITY_VALUES: TaskPriority[] = ['Low', 'Medium', 'High']
const SORT_FIELDS: SortField[] = ['createdAt', 'updatedAt', 'priority']
const SORT_DIRS: SortDirection[] = ['asc', 'desc']

export function useFiltersFromURL() {
  const [searchParams, setSearchParams] = useSearchParams()
  const dispatch = useAppDispatch()
  const filters = useAppSelector((s) => s.filters)

  // On mount: read URL → Redux
  useEffect(() => {
    const statuses = searchParams
      .getAll('status')
      .filter((s): s is TaskStatus => STATUS_VALUES.includes(s as TaskStatus))

    const priorities = searchParams
      .getAll('priority')
      .filter((p): p is TaskPriority => PRIORITY_VALUES.includes(p as TaskPriority))

    const search = searchParams.get('q') ?? ''
    const sortField = (searchParams.get('sort') ?? 'updatedAt') as SortField
    const sortDirection = (searchParams.get('dir') ?? 'desc') as SortDirection

    const partial: Partial<FiltersState> = {
      statuses,
      priorities,
      search,
      sortField: SORT_FIELDS.includes(sortField) ? sortField : 'updatedAt',
      sortDirection: SORT_DIRS.includes(sortDirection) ? sortDirection : 'desc',
    }

    dispatch(setFiltersFromURL(partial))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // On filter change: Redux → URL
  useEffect(() => {
    const params = new URLSearchParams()

    filters.statuses.forEach((s) => params.append('status', s))
    filters.priorities.forEach((p) => params.append('priority', p))
    if (filters.search) params.set('q', filters.search)
    if (filters.sortField !== 'updatedAt') params.set('sort', filters.sortField)
    if (filters.sortDirection !== 'desc') params.set('dir', filters.sortDirection)

    setSearchParams(params, { replace: true })
  }, [filters, setSearchParams])
}