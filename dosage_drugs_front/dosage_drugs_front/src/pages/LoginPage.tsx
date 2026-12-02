
import { useState } from 'react'
import type { FormEvent } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../store/hooks'
import { setLoading, setUser } from '../store/slices/authSlice'
import { USE_MOCK } from '../config'

const errText = (e: unknown) =>
  axios.isAxiosError(e)
    ? (e.response?.data?.message ?? 'Сервис недоступен')
    : 'Ошибка'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const doLogin = async () => {
    if (USE_MOCK) {
      throw new Error(
        'В демо-версии GitHub Pages авторизация отключена. Для входа запустите приложение вместе с backend на ноутбуке.',
      )
    }

    await axios.post('/api/users/login', { login, password })
    dispatch(setUser(login))
    navigate('/tiles')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    dispatch(setLoading(true))

    try {
      await doLogin()
    } catch (e) {
      setError(errText(e))
    } finally {
      dispatch(setLoading(false))
    }
  }

  return (
    <>
      <div className="card-head">
        <label>Вход</label>
      </div>

      <div className="add-page auth-page">
        {USE_MOCK && (
          <p className="demo-notice">
            Демо-режим GitHub Pages: можно просматривать каталог,
            применять фильтр и открывать карточки.
            Авторизация доступна при локальном запуске с backend.
          </p>
        )}

        {error && <div className="error-message">{error}</div>}

        {!USE_MOCK && (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Логин</label>
              <input
                type="text"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Пароль</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-actions center">
              <button type="submit" className="save-btn">
                Войти
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  )
}
