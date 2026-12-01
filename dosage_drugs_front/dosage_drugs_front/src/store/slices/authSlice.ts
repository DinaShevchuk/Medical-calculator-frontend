import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface AuthState {
  isAuth: boolean
  login: string | null
  loading: boolean
}

const initialState: AuthState = { isAuth: false, login: null, loading: false }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
    setUser(state, action: PayloadAction<string>) {
      state.isAuth = true
      state.login = action.payload
    },
    resetUser(state) {
      state.isAuth = false
      state.login = null
    },
  },
})

export const { setLoading, setUser, resetUser } = authSlice.actions
export default authSlice.reducer
