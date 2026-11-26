const AdminDashboard = () => {
  const stats = [
    { label: 'Total Pengguna', value: '120' },
    { label: 'Artikel Menunggu', value: '8' },
    { label: 'Artikel Disetujui', value: '45' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard Admin</h2>
      
      {/* KPI Cards Dasar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((item, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl border border-orange-100 shadow-sm">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="text-2xl font-bold text-[#FF6B00] mt-1">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;