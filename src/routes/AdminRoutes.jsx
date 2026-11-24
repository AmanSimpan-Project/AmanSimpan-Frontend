import { Routes, Route } from 'react-router-dom';
import AdminLayout from '../components/admin/AdminLayouts';
import AdminDashboard from '../pages/admin/beranda/AdminDashboard';
import ArticleModeration from '../pages/admin/moderasi-artikel/ArticleModerations';
import CategoryManagement from '../pages/admin/manajemen-kategori/CategoryManagement';
import UserManagement from '../pages/admin/manajemen-pengguna/UserManagement';

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="moderasi-artikel" element={<ArticleModeration />} />
        <Route path="manajemen-kategori" element={<CategoryManagement />} />
        <Route path="manajemen-pengguna" element={<UserManagement />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;