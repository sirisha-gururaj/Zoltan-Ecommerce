import { useEffect, useState } from 'react'

import AdminLayout from '../../components/admin/AdminLayout'
import StatCard from '../../components/admin/StatCard'

import { getDashboardStats } from '../../services/dashboardService'

function Dashboard() {

  const [stats, setStats] = useState({
    productsCount: 0,
    ordersCount: 0,
    usersCount: 0,
    revenue: 0,
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {

    const data = await getDashboardStats()

    setStats(data)
  }

  return (
    <AdminLayout>

      <div>

        <h1 className="text-5xl font-bold text-[#D4AF37] mb-14">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <StatCard
            title="Total Products"
            value={stats.productsCount}
          />

          <StatCard
            title="Total Orders"
            value={stats.ordersCount}
          />

          <StatCard
            title="Total Users"
            value={stats.usersCount}
          />

          <StatCard
            title="Revenue"
            value={`₹ ${stats.revenue}`}
          />

        </div>

      </div>

    </AdminLayout>
  )
}

export default Dashboard