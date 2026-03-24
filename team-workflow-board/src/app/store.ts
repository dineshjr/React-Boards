import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from '../features/tasks/taskSlice'
import filtersReducer from '../features/filters/filterSlice'
import toastReducer from '../features/toast/toastSlice'

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    filters: filtersReducer,
    toast: toastReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch