import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface FilterState {
  doseMin: number
  doseMax: number
}

export const DEFAULT_FILTER: FilterState = { doseMin: 0, doseMax: 100 }

const filterSlice = createSlice({
  name: 'filter',
  initialState: DEFAULT_FILTER,
  reducers: {
    setFilter(_state, action: PayloadAction<FilterState>) {
      return action.payload
    },
    resetFilter() {
      return DEFAULT_FILTER
    },
  },
})

export const { setFilter, resetFilter } = filterSlice.actions
export default filterSlice.reducer
