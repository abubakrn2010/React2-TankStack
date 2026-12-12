import { configureStore } from '@reduxjs/toolkit'
import userReducer from './ReduxStoreS'

export const store1 = configureStore({
  reducer: {
    users: userReducer
  }
})

export type RootState2 = ReturnType<typeof store1.getState>
export type AppDispatch2 = typeof store1.dispatch