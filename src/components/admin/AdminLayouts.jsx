import { Link, Outlet, useLocation } from 'react-router-dom';

const AdminLayout = () => {
  const location = useLocation();

  const menus = [
    { name: 'Beranda', path: '/admin' },
    { name: 'Moderasi Artikel', path: '/admin/moderasi-artikel' },
    { name: 'Manajemen Kategori', path: '/admin/manajemen-kategori' },
    { name: 'Manajemen Pengguna', path: '/admin/manajemen-pengguna' },
  ];

  return (
    <div className="min-h-screen flex bg-[#FFFBF5] text-slate-800">
      {/* Sidebar Sederhana */}
      <aside className="w-64 bg-white border-r border-orange-100 p-5 flex flex-col">
        <h1 className="text-xl font-bold text-[#FF6B00] mb-8">AmanSimpan</h1>
        
        <nav className="space-y-2 flex-1">
          {menus.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#FF6B00] text-white'
                    : 'text-slate-600 hover:bg-orange-50'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Area Konten Utama */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;