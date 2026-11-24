import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminRoutes from './routes/AdminRoutes';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Jalur khusus halaman Admin */}
        <Route path="/admin/*" element={<AdminRoutes />} />
        
        {/* Jalur utama sementara */}
        <Route
          path="*"
          element={
            <div className="p-8">
              <h1 className="text-xl font-bold">AmanSimpan Frontend</h1>
              <p className="mt-2">
                Buka <a href="/admin" className="text-orange-600 underline">/admin</a> untuk melihat Dashboard Admin.
              </p>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;