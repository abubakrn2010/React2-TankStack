
import { configureStore } from '@reduxjs/toolkit'
import todoReducer from './ReduxStoreA'

export const store2 = configureStore({
  reducer: {
    todos: todoReducer
  }
})

export type RootState2 = ReturnType<typeof store2.getState>
export type AppDispatch2 = typeof store2.dispatch