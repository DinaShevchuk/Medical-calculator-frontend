import { publicAsset } from '../config'
import axios from 'axios'
import { Nav } from 'react-bootstrap'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { resetUser, setLoading } from '../store/slices/authSlice'
import { resetDrugs } from '../store/slices/drugsSlice'
import { resetFilter } from '../store/slices/filterSlice'

export default function BottomNav() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const isAuth = useAppSelector((s) => s.auth.isAuth)

  const handleLogout = async () => {
    dispatch(setLoading(true))
    try {
      await axios.post('/api/users/logout')
    } catch {
      // токен мог уже истечь: сбрасываем состояние в любом случае
    }
    dispatch(resetUser())
    dispatch(resetFilter())
    dispatch(resetDrugs())
    dispatch(setLoading(false))
    navigate('/feed')
  }

  return (
    <Nav as="nav" className="bottom-nav">
      <Nav.Link as={NavLink} to="/feed">
        <img src={publicAsset('icons/home.png')} alt="Лента" className="nav-icon" style={{ height: 60 }} />
      </Nav.Link>
      {isAuth ? (
        <Nav.Link as={NavLink} to="/add">
          <img src={publicAsset('icons/plus.png')} alt="Добавление" className="nav-icon" style={{ height: 68 }} />
        </Nav.Link>
      ) : (
        <Nav.Link disabled>
          <img src={publicAsset('icons/plus.png')} alt="Добавление" className="nav-icon" style={{ height: 68 }} />
        </Nav.Link>
      )}
      <Nav.Link as={NavLink} to="/tiles">
        <img src={publicAsset('icons/heart.png')} alt="Плитка" className="nav-icon" style={{ height: 65 }} />
      </Nav.Link>
      {isAuth ? (
        <Nav.Link href="#" onClick={(e) => { e.preventDefault(); handleLogout() }}>
          <svg className="nav-auth-icon" viewBox="0 0 64 64" role="img" aria-hidden="true">
            <circle cx="32" cy="19" r="12" />
            <path d="M8 58c1.8-13.2 10.8-21 24-21s22.2 7.8 24 21H8Z" />
          </svg>
        </Nav.Link>
      ) : (
        <Nav.Link as={NavLink} to="/login" aria-label="Вход" title="Вход">
          <svg className="nav-auth-icon" viewBox="0 0 64 64" role="img" aria-hidden="true">
            <circle cx="32" cy="19" r="12" />
            <path d="M8 58c1.8-13.2 10.8-21 24-21s22.2 7.8 24 21H8Z" />
          </svg>
        </Nav.Link>
      )}
    </Nav>
  )
}
