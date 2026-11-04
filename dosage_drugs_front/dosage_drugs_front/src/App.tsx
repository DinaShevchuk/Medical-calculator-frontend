import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import FeedPage from './pages/FeedPage'
import TilesPage from './pages/TilesPage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="phone">
        <div className="app-container">
          <Routes>
            <Route path="/" element={<Navigate to="/feed" replace />} />
            <Route path="/feed/:id?" element={<FeedPage />} />
            <Route path="/tiles" element={<TilesPage />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </BrowserRouter>
  )
}
