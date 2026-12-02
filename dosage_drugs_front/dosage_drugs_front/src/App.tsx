import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import LoadingOverlay from './components/LoadingOverlay'
import AddPage from './pages/AddPage'
import FeedPage from './pages/FeedPage'
import LoginPage from './pages/LoginPage'
import TilesPage from './pages/TilesPage'

export default function App() {
  return (
    <HashRouter>
      <div className="phone">
        <div className="app-container">
          <Routes>
            <Route path="/" element={<Navigate to="/feed" replace />} />
            <Route path="/feed/:id?" element={<FeedPage />} />
            <Route path="/tiles" element={<TilesPage />} />
            <Route path="/add" element={<AddPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/feed" replace />} />
          </Routes>
        </div>
        <BottomNav />
        <LoadingOverlay />
      </div>
    </HashRouter>
  )
}
