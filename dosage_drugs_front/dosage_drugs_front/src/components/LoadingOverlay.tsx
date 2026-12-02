
import { useAppSelector } from '../store/hooks'

export default function LoadingOverlay() {
  const loading = useAppSelector((state) => state.auth.loading)
  const pending = useAppSelector((state) => state.drugs.pending)

  if (!loading && pending === 0) return null

  return (
    <div className="loading-overlay">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Загрузка...</span>
      </div>
    </div>
  )
}
