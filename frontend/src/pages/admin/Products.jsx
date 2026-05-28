import { useEffect, useState } from 'react'

import AdminLayout from '../../components/admin/AdminLayout'

import {
  getProducts,
  deleteProduct,
} from '../../services/productService'

function Products() {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {

    const data = await getProducts()

    setProducts(data)
  }

  const handleDelete = async (id) => {

    const confirmDelete = confirm(
      'Are you sure you want to delete this product?'
    )

    if (!confirmDelete) return

    await deleteProduct(id)

    fetchProducts()
  }

  return (
    <AdminLayout>

      <div>

        <h1 className="text-5xl font-bold text-[#D4AF37] mb-14">
          Products
        </h1>

        {products.length === 0 ? (

          <p className="text-gray-400">
            No products found.
          </p>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full border-collapse">

              <thead>

                <tr className="border-b border-[#D4AF37]/20 text-left">

                  <th className="py-5">
                    Image
                  </th>

                  <th>
                    Product
                  </th>

                  <th>
                    Price
                  </th>

                  <th>
                    Stock
                  </th>

                  <th>
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {products.map((product) => (

                  <tr
                    key={product.id}
                    className="border-b border-[#D4AF37]/10"
                  >

                    <td className="py-6">

                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded-xl"
                      />

                    </td>

                    <td className="font-semibold">
                      {product.name}
                    </td>

                    <td>
                      ₹ {product.price}
                    </td>

                    <td>
                      {product.stock}
                    </td>

                    <td>

                      <button
                        onClick={() => handleDelete(product.id)}
                        className="border border-red-500 px-5 py-2 rounded-lg hover:bg-red-500 transition duration-300"
                      >

                        Delete

                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </AdminLayout>
  )
}

export default Products