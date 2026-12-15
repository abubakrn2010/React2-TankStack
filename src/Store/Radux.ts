
import { configureStore } from '@reduxjs/toolkit'
import { todoApi } from './users'

export const store = configureStore({
  reducer: {
    [todoApi.reducerPath]: todoApi.reducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todoApi.middleware)
})

export type RootState2 = ReturnType<typeof store.getState>
export type AppDispatch2 = typeof store.dispatch
