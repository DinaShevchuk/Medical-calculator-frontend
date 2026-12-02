import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { api } from '../../api'
import { DRUGS_MOCK } from '../../data/mock'
import type { Drug } from '../../data/mock'
import type { RootState } from '../index'
import type { DsDrugListSerializer } from '../../api/Api'
import { USE_MOCK } from '../../config'

interface DrugsState {
  list: Drug[]
  feed: Drug | null
  draft: Drug | null
  pending: number
  error: string | null
}

const initialState: DrugsState = { list: [], feed: null, draft: null, pending: 0, error: null }

const toDrug = (d: Partial<Drug>): Drug => ({
  id: d.id ?? 0,
  title: d.title ?? '',
  description: d.description ?? '',
  image_key: d.image_key || null,
  video_key: d.video_key || null,
  adult_dose: d.adult_dose ?? 0,
  concentration: d.concentration ?? 0,
  like_count: d.like_count ?? 0,
  is_mine: d.is_mine ?? false,
  is_liked: d.is_liked ?? false,
})

// Бэкенд недоступен: нет ответа или прокси вернул 5xx
const isBackendDown = (e: unknown) =>
  axios.isAxiosError(e) && (!e.response || e.response.status >= 500)

const errText = (e: unknown) =>
  axios.isAxiosError(e) ? (e.response?.data?.message ?? e.message) : 'Ошибка запроса'

export const fetchDrugs = createAsyncThunk(
  'drugs/fetchDrugs',
  async (_: void, { getState, rejectWithValue }) => {
    const { filter, auth } = getState() as RootState
    if (USE_MOCK) {
      return DRUGS_MOCK.filter((d) => d.adult_dose >= filter.doseMin && d.adult_dose <= filter.doseMax)
    }
    try {
      const res = await api.dosageDrugs.listDrugs({ dose_min: filter.doseMin, dose_max: filter.doseMax })
      const drugs = res.data as DsDrugListSerializer[]
      return drugs.map((d: DsDrugListSerializer) => toDrug(d))
    } catch (e) {
      if (isBackendDown(e) && !auth.isAuth) {
        return DRUGS_MOCK.filter((d) => d.adult_dose >= filter.doseMin && d.adult_dose <= filter.doseMax)
      }
      return rejectWithValue(errText(e))
    }
  },
)

export const fetchFeedDrug = createAsyncThunk(
  'drugs/fetchFeedDrug',
  async (arg: { id?: number; next?: boolean }, { getState, rejectWithValue }) => {
    const { auth } = getState() as RootState
    if (USE_MOCK) {
      const i = DRUGS_MOCK.findIndex((d) => d.id === arg.id)
      const index = arg.next ? (Math.max(i, 0) + 1) % DRUGS_MOCK.length : Math.max(i, 0)
      return DRUGS_MOCK[index]
    }
    try {
      const res = await api.dosageDrugs.getFeedDrug({ id: arg.id, next: arg.next })
      return toDrug({ ...res.data.data })
    } catch (e) {
      if (isBackendDown(e) && !auth.isAuth) {
        const i = DRUGS_MOCK.findIndex((d) => d.id === arg.id)
        return DRUGS_MOCK[arg.next ? (i + 1) % DRUGS_MOCK.length : Math.max(i, 0)]
      }
      return rejectWithValue(errText(e))
    }
  },
)

export const fetchDraft = createAsyncThunk(
  'drugs/fetchDraft',
  async (_: void, { rejectWithValue }) => {
    try {
      const res = await api.dosageDrugs.getDraft()
      return toDrug({ ...res.data.data }) as Drug | null
    } catch (e) {
      if (axios.isAxiosError(e) && e.response?.status === 404) return null
      return rejectWithValue(errText(e))
    }
  },
)

export const createDrug = createAsyncThunk(
  'drugs/createDrug',
  async (arg: { title: string; image?: File; video?: File }, { rejectWithValue }) => {
    try {
      const res = await api.dosageDrugs.createDrug(arg)
      return toDrug({ ...res.data.data })
    } catch (e) {
      return rejectWithValue(errText(e))
    }
  },
)

export const publishDrug = createAsyncThunk(
  'drugs/publishDrug',
  async (
    arg: { id: number; title: string; adult_dose: number; concentration_percent: number; description: string },
    { rejectWithValue },
  ) => {
    const { id, ...body } = arg
    try {
      const res = await api.dosageDrugs.publishDrug(id, body)
      return toDrug({ ...res.data.data })
    } catch (e) {
      return rejectWithValue(errText(e))
    }
  },
)

export const deleteDrug = createAsyncThunk(
  'drugs/deleteDrug',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.dosageDrugs.deleteDrug(id)
      return id
    } catch (e) {
      return rejectWithValue(errText(e))
    }
  },
)

export const likeDrug = createAsyncThunk(
  'drugs/likeDrug',
  async (arg: { id: number; value: 0 | 1 }, { rejectWithValue }) => {
    try {
      const res = await api.dosageDrugs.likeDrug(arg.id, { value: arg.value })
      return { id: arg.id, like_count: res.data.like_count ?? 0, is_liked: res.data.is_liked ?? false }
    } catch (e) {
      return rejectWithValue(errText(e))
    }
  },
)

const drugsSlice = createSlice({
  name: 'drugs',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null
    },
    resetDrugs(state) {
      state.list = []
      state.feed = null
      state.draft = null
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDrugs.fulfilled, (state, action) => { state.list = action.payload })
      .addCase(fetchFeedDrug.fulfilled, (state, action) => { state.feed = action.payload })
      .addCase(fetchDraft.fulfilled, (state, action) => { state.draft = action.payload })
      .addCase(createDrug.fulfilled, (state, action) => { state.draft = action.payload })
      .addCase(publishDrug.fulfilled, (state, action) => {
        state.draft = null
        state.feed = action.payload
      })
      .addCase(deleteDrug.fulfilled, (state, action) => {
        state.list = state.list.filter((d) => d.id !== action.payload)
      })
      .addCase(likeDrug.fulfilled, (state, action) => {
        const { id, like_count, is_liked } = action.payload
        if (state.feed?.id === id) {
          state.feed.like_count = like_count
          state.feed.is_liked = is_liked
        }
        const item = state.list.find((d) => d.id === id)
        if (item) {
          item.like_count = like_count
          item.is_liked = is_liked
        }
      })
      // счётчик активных запросов: пока > 0, показывается анимация и блокируются кнопки
      .addMatcher(
        (a: { type: string }) => a.type.startsWith('drugs/') && a.type.endsWith('/pending'),
        (state) => { state.pending += 1; state.error = null },
      )
      .addMatcher(
        (a: { type: string }) => a.type.startsWith('drugs/') && a.type.endsWith('/fulfilled'),
        (state) => { state.pending = Math.max(0, state.pending - 1) },
      )
      .addMatcher(
        (a: { type: string }) => a.type.startsWith('drugs/') && a.type.endsWith('/rejected'),
        (state, action: { payload?: unknown }) => {
          state.pending = Math.max(0, state.pending - 1)
          state.error = typeof action.payload === 'string' ? action.payload : 'Ошибка запроса'
        },
      )
  },
})

export const { clearError, resetDrugs } = drugsSlice.actions
export default drugsSlice.reducer
