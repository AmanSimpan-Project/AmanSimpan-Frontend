import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminRoutes from './routes/AdminRoutes';
import LandingRoutes from './routes/LandingRoutes';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Jalur khusus halaman Admin */}
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="/*" element={<LandingRoutes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;