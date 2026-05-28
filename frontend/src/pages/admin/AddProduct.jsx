import { useState } from 'react'

import AdminLayout from '../../components/admin/AdminLayout'

import { addProduct } from '../../services/productService'

function AddProduct() {

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    image: '',
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    const productData = {

      shop_id: '3f36aca5-d6de-4ef9-a867-81f411b35257',
      category_id: '6d7dafd3-585a-4d5a-a585-663ffe56f9b9',

      name: formData.name,
      description: formData.description,

      price: Number(formData.price),
      stock: Number(formData.stock),

      image: formData.image,
    }

    await addProduct(productData)

    alert('Product added successfully')

    setFormData({
      name: '',
      description: '',
      price: '',
      stock: '',
      image: '',
    })
  }

  return (
    <AdminLayout>

      <div className="max-w-3xl">

        <h1 className="text-5xl font-bold text-[#D4AF37] mb-14">
          Add Product
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full bg-[#111111] border border-[#D4AF37]/20 px-5 py-4 rounded-xl outline-none focus:border-[#D4AF37]"
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            required
            className="w-full bg-[#111111] border border-[#D4AF37]/20 px-5 py-4 rounded-xl outline-none focus:border-[#D4AF37]"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full bg-[#111111] border border-[#D4AF37]/20 px-5 py-4 rounded-xl outline-none focus:border-[#D4AF37]"
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock Quantity"
            value={formData.stock}
            onChange={handleChange}
            required
            className="w-full bg-[#111111] border border-[#D4AF37]/20 px-5 py-4 rounded-xl outline-none focus:border-[#D4AF37]"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            required
            className="w-full bg-[#111111] border border-[#D4AF37]/20 px-5 py-4 rounded-xl outline-none focus:border-[#D4AF37]"
          />

          <button
            type="submit"
            className="bg-[#D4AF37] text-black px-10 py-4 rounded-xl font-semibold hover:opacity-90 transition duration-300"
          >

            Add Product

          </button>

        </form>

      </div>

    </AdminLayout>
  )
}

export default AddProduct