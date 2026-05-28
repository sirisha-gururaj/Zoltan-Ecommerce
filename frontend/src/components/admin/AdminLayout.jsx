import AdminSidebar from './AdminSidebar'

function AdminLayout({ children }) {
  return (
    <div className="flex bg-[#0B0B0B] text-white min-h-screen">

      <AdminSidebar />

      <main className="flex-1 p-10">
        {children}
      </main>

    </div>
  )
}

export default AdminLayout