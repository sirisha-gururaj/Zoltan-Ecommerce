import { useEffect, useState } from 'react'

import Layout from '../../components/layout/Layout'
import ProductCard from '../../components/products/ProductCard'

import { useAuth } from '../../context/AuthContext'

import {
  getWishlist,
} from '../../services/wishlistService'

function Wishlist() {

  const { user } = useAuth()

  const [wishlist, setWishlist] = useState([])

  useEffect(() => {

    if (user) {
      fetchWishlist()
    }

  }, [user])

  const fetchWishlist = async () => {

    const data = await getWishlist(user.id)

    setWishlist(data)
  }

  return (
    <Layout>

      <div className="max-w-7xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold text-[#D4AF37] mb-14">
          Wishlist
        </h1>

        {wishlist.length === 0 ? (

          <p className="text-gray-400">
            No wishlist items yet.
          </p>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {wishlist.map((item) => (

              <ProductCard
                key={item.id}
                product={item.products}
              />

            ))}

          </div>

        )}

      </div>

    </Layout>
  )
}

export default Wishlist