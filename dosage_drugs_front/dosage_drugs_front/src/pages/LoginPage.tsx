import { useState } from 'react'
import type { FormEvent } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../store/hooks'
import { setLoading, setUser } from '../store/slices/authSlice'

const errText = (e: unknown) =>
  axios.isAxiosError(e) ? (e.response?.data?.message ?? 'Сервис недоступен') : 'Ошибка'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const doLogin = async () => {
    await axios.post('/api/users/login', { login, password })
    dispatch(setUser(login))
    navigate('/tiles')
  }

  const run = async (action: () => Promise<void>) => {
    setError(null)
    dispatch(setLoading(true))
    try {
      await action()
    } catch (e) {
      setError(errText(e))
    } finally {
      dispatch(setLoading(false))
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    run(doLogin)
  }

  const handleRegister = () =>
    run(async () => {
      await axios.post('/api/users/register', { login, password })
      await doLogin()
    })

  return (
    <>
      <div className="card-head">
        <label>Вход</label>
      </div>
      <div className="add-page auth-page">
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Логин</label>
            <input type="text" value={login} onChange={(e) => setLogin(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="form-actions">
            <button type="submit" className="save-btn">Войти</button>
          </div>
        </form>
      </div>
    </>
  )
}
