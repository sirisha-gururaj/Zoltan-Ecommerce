import { useEffect, useState } from 'react'

import Layout from '../../components/layout/Layout'
import ProductCard from '../../components/products/ProductCard'

import { getProducts } from '../../services/productService'

function Shops() {

  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {

    const data = await getProducts()

    setProducts(data)
  }
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <Layout>

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-14">

  <div>

    <h1 className="text-5xl font-bold text-[#D4AF37]">
      Products
    </h1>

    <p className="text-gray-400 mt-4">
      Explore luxury products from premium stores.
    </p>

  </div>

  {/* Search */}
  <input
    type="text"
    placeholder="Search luxury products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="bg-[#111111] border border-[#D4AF37]/20 px-5 py-3 rounded-xl outline-none focus:border-[#D4AF37] transition duration-300 w-full md:w-[350px]"
  />

</div>

        {filteredProducts.length === 0 ? (

  <div className="py-20 text-center w-full">

    <h2 className="text-3xl font-bold text-[#D4AF37]">
      No Products Found
    </h2>

    <p className="text-gray-400 mt-4">
      Try searching for another product.
    </p>

  </div>

) : (

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

    {filteredProducts.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
      />
    ))}

  </div>

)}

      </div>

    </Layout>
  )
}

export default Shops