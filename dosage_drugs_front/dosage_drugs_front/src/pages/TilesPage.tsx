import { useState } from 'react'
import type { FormEvent } from 'react'
import { Form } from 'react-bootstrap'
import { DRUGS_MOCK } from '../data/mock'
import DrugCard from '../components/DrugCard'

interface Filters {
  doseMin: number
  doseMax: number
}

const DEFAULT_FILTERS: Filters = { doseMin: 0, doseMax: 100 }

export default function TilesPage() {
  const [form, setForm] = useState<Filters>(DEFAULT_FILTERS)
  const [applied, setApplied] = useState<Filters>(DEFAULT_FILTERS)

  const drugs = DRUGS_MOCK.filter(
    (d) => d.adult_dose >= applied.doseMin && d.adult_dose <= applied.doseMax,
  )

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setApplied(form)
  }

  return (
    <div className="grid-page">
      <div className="card-head">
        <button type="submit" className="filter-btn" form="filterForm">
          <img src="/icons/filter.png" alt="Фильтр" className="icon" />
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

      <div className="grid-container">
        {drugs.length > 0 ? (
          drugs.map((d) => <DrugCard key={d.id} drug={d} />)
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0', color: '#00266c', fontSize: 18 }}>
            Препараты с дозой в диапазоне {applied.doseMin}–{applied.doseMax} мг/кг не найдены
          </div>
        )}
      </div>
    </div>
  )
}
