import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import filterReducer from './slices/filterSlice'
import drugsReducer from './slices/drugsSlice'

export const store = configureStore({
  reducer: { auth: authReducer, filter: filterReducer, drugs: drugsReducer },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
