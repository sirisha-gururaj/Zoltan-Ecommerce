import { FaHeart, FaShoppingCart } from 'react-icons/fa'

import { useAuth } from '../../context/AuthContext'
import { addToWishlist } from '../../services/wishlistService'
import { addToCart } from '../../services/cartService'

function ProductCard({ product }) {

  const { user } = useAuth()

  const handleWishlist = async () => {

    if (!user) {
      alert('Please login first')
      return
    }

    await addToWishlist(user.id, product.id)

    alert('Added to wishlist')
  }

  const handleCart = async () => {

  if (!user) {
    alert('Please login first')
    return
  }

  await addToCart(user.id, product.id)

  alert('Added to cart')
}

  return (
    <div className="bg-[#111111] rounded-2xl overflow-hidden border border-[#D4AF37]/10 hover:border-[#D4AF37]/50 hover:-translate-y-2 transition duration-500 group shadow-lg hover:shadow-[#D4AF37]/10">

      {/* Image */}
      <div className="overflow-hidden h-[320px] relative">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
        />

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className="absolute top-4 right-4 bg-black/70 p-3 rounded-full hover:bg-[#D4AF37] hover:text-black transition duration-300"
        >

          <FaHeart />

        </button>

      </div>

      {/* Content */}
      <div className="p-6">

        <p className="text-[#D4AF37] text-sm uppercase tracking-widest">
          {product.category}
        </p>

        <h3 className="text-2xl font-semibold mt-3">
          {product.name}
        </h3>

        <div className="flex items-center justify-between mt-6">

          <p className="text-2xl font-bold text-[#D4AF37]">
            ₹ {product.price}
          </p>

          <button
        onClick={handleCart}
        className="border border-[#D4AF37] p-3 rounded-full hover:bg-[#D4AF37] hover:text-black transition duration-300"
        >

        <FaShoppingCart />

        </button>

        </div>

      </div>

    </div>
  )
}

export default ProductCard  