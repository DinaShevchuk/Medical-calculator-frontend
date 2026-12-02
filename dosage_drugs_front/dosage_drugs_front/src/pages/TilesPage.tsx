import { publicAsset } from '../config'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Form } from 'react-bootstrap'
import DrugCard from '../components/DrugCard'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { deleteDrug, fetchDrugs } from '../store/slices/drugsSlice'
import { setFilter } from '../store/slices/filterSlice'
import type { FilterState } from '../store/slices/filterSlice'

interface FilterFormProps {
  initial: FilterState
  onApply: (f: FilterState) => void
}

function FilterForm({ initial, onApply }: FilterFormProps) {
  const [form, setForm] = useState<FilterState>(initial)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onApply(form)
  }

  return (
    <div className="card-head">
      <button type="submit" className="filter-btn" form="filterForm">
        <img src={publicAsset('icons/filter.png')} alt="Фильтр" className="icon" />
      </button>

      <Form className="dose-filter" id="filterForm" onSubmit={handleSubmit}>
        <div className="range-values">
          <span>{form.doseMin}</span>
          <span>{form.doseMax}</span>
        </div>
        <div className="range-slider">
          <div className="slider-track" />
          <div
            className="slider-range"
            style={{ left: `${form.doseMin}%`, width: `${form.doseMax - form.doseMin}%` }}
          />
          <input
            type="range"
            min={0}
            max={100}
            value={form.doseMin}
            onChange={(e) => setForm({ ...form, doseMin: Math.min(Number(e.target.value), form.doseMax) })}
          />
          <input
            type="range"
            min={0}
            max={100}
            value={form.doseMax}
            onChange={(e) => setForm({ ...form, doseMax: Math.max(Number(e.target.value), form.doseMin) })}
          />
        </div>
      </Form>
    </div>
  )
}

export default function TilesPage() {
  const dispatch = useAppDispatch()
  const filter = useAppSelector((s) => s.filter)
  const list = useAppSelector((s) => s.drugs.list)
  const isAuth = useAppSelector((s) => s.auth.isAuth)
  const error = useAppSelector((s) => s.drugs.error)

  useEffect(() => {
    dispatch(fetchDrugs())
  }, [dispatch, filter, isAuth])

  return (
    <div className="grid-page">
      <FilterForm
        key={`${filter.doseMin}-${filter.doseMax}`}
        initial={filter}
        onApply={(f) => dispatch(setFilter(f))}
      />

      <div className="grid-container">
        {error && <div className="error-message" style={{ gridColumn: '1 / -1' }}>{error}</div>}
        {list.length > 0 ? (
          list.map((d) => (
            <DrugCard key={d.id} drug={d} canDelete={isAuth} onDelete={(id) => dispatch(deleteDrug(id))} />
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0', color: '#00266c', fontSize: 18 }}>
            Препараты с дозой в диапазоне {filter.doseMin}–{filter.doseMax} мг/кг не найдены
          </div>
        )}
      </div>
    </div>
  )
}
