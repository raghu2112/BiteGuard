import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import MealRecommendations from './pages/MealRecommendations';
import HabitInsights from './pages/HabitInsights';
import NearbyFood from './pages/NearbyFood';
import Profile from './pages/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface-base">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/meals" element={<MealRecommendations />} />
          <Route path="/insights" element={<HabitInsights />} />
          <Route path="/nearby" element={<NearbyFood />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <footer className="py-8 text-center text-xs text-on-surface-variant">
          <p>&copy; 2026 NourishIQ &mdash; Intelligent Food Decision System</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
