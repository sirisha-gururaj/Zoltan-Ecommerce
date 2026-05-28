import { useEffect, useState } from 'react'

import Layout from '../../components/layout/Layout'

import { useAuth } from '../../context/AuthContext'

import { getOrders } from '../../services/orderService'

function Orders() {

  const { user } = useAuth()

  const [orders, setOrders] = useState([])

  useEffect(() => {

    if (user) {
      fetchOrders()
    }

  }, [user])

  const fetchOrders = async () => {

    const data = await getOrders(user.id)

    setOrders(data)
  }

  return (
    <Layout>

      <div className="max-w-6xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold text-[#D4AF37] mb-14">
          My Orders
        </h1>

        {orders.length === 0 ? (

          <p className="text-gray-400">
            No orders yet.
          </p>

        ) : (

          <div className="space-y-8">

            {orders.map((order) => (

              <div
                key={order.id}
                className="bg-[#111111] border border-[#D4AF37]/10 rounded-2xl p-8"
              >

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                  <div>

                    <p className="text-gray-400">
                      Order ID
                    </p>

                    <p className="text-sm mt-2 break-all">
                      {order.id}
                    </p>

                  </div>

                  <div>

                    <p className="text-gray-400">
                      Status
                    </p>

                    <p className="text-[#D4AF37] mt-2">
                      {order.status}
                    </p>

                  </div>

                  <div>

                    <p className="text-gray-400">
                      Total
                    </p>

                    <p className="text-2xl font-bold mt-2">
                      ₹ {order.total_amount}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </Layout>
  )
}

export default Orders