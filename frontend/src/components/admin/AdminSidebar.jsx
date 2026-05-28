import { Link } from 'react-router-dom'

function AdminSidebar() {
  return (
    <div className="w-[280px] min-h-screen bg-[#111111] border-r border-[#D4AF37]/10 p-8">

      {/* Logo */}
      <h1 className="text-3xl font-bold tracking-[0.3em] text-[#D4AF37] mb-16">
        ZOLTAN
      </h1>

      {/* Links */}
      <div className="flex flex-col gap-6 text-sm uppercase tracking-wider">

        <Link
          to="/admin"
          className="hover:text-[#D4AF37] transition duration-300"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/products"
          className="hover:text-[#D4AF37] transition duration-300"
        >
          Products
        </Link>

        <Link
          to="/admin/add-product"
          className="hover:text-[#D4AF37] transition duration-300"
        >
          Add Product
        </Link>

        <Link
          to="/admin/orders"
          className="hover:text-[#D4AF37] transition duration-300"
        >
          Orders
        </Link>

        <Link
          to="/admin/users"
          className="hover:text-[#D4AF37] transition duration-300"
        >
          Users
        </Link>

        <Link
          to="/admin/shops"
          className="hover:text-[#D4AF37] transition duration-300"
        >
          Shops
        </Link>

      </div>

    </div>
  )
}

export default AdminSidebar