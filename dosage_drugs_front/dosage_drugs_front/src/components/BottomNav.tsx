import { Nav } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

export default function BottomNav() {
  return (
    <Nav as="nav" className="bottom-nav">
      <Nav.Link as={NavLink} to="/feed">
        <img src="/icons/home.png" alt="Лента" className="nav-icon" style={{ height: 60 }} />
      </Nav.Link>
      <Nav.Link disabled>
        <img src="/icons/plus.png" alt="Добавление" className="nav-icon" style={{ height: 68 }} />
      </Nav.Link>
      <Nav.Link as={NavLink} to="/tiles">
        <img src="/icons/heart.png" alt="Плитка" className="nav-icon" style={{ height: 65 }} />
      </Nav.Link>
      <Nav.Link disabled>
        <span className="nav-login">Вход</span>
      </Nav.Link>
    </Nav>
  )
}
