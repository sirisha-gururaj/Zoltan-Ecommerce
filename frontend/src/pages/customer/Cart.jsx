import { useEffect, useState } from 'react'

import Layout from '../../components/layout/Layout'

import { useAuth } from '../../context/AuthContext'
import { placeOrder } from '../../services/orderService'
import {
  getCart,
  removeFromCart,
  updateCartQuantity,
} from '../../services/cartService'

function Cart() {

  const { user } = useAuth()

  const [cart, setCart] = useState([])

  useEffect(() => {

    if (user) {
      fetchCart()
    }

  }, [user])

  const fetchCart = async () => {

    const data = await getCart(user.id)

    setCart(data)
  }

  const handleRemove = async (id) => {

    await removeFromCart(id)

    fetchCart()
  }

  const handleQuantity = async (id, quantity) => {

    if (quantity < 1) return

    await updateCartQuantity(id, quantity)

    fetchCart()
  }

  const total = cart.reduce((acc, item) => {
    return acc + item.products.price * item.quantity
  }, 0)

  const handleCheckout = async () => {

  const order = await placeOrder(
    user.id,
    cart,
    total
  )

  if (order) {

    alert('Order placed successfully')

    fetchCart()
  }
}

  return (
    <Layout>

      <div className="max-w-6xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold text-[#D4AF37] mb-14">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (

          <p className="text-gray-400">
            Your cart is empty.
          </p>

        ) : (

          <>
            <div className="space-y-8">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="bg-[#111111] border border-[#D4AF37]/10 rounded-2xl p-6 flex flex-col lg:flex-row gap-8 items-center justify-between"
                >

                  <div className="flex items-center gap-6">

                    <img
                      src={item.products.image}
                      alt={item.products.name}
                      className="w-32 h-32 object-cover rounded-xl"
                    />

                    <div>

                      <h2 className="text-2xl font-semibold">
                        {item.products.name}
                      </h2>

                      <p className="text-[#D4AF37] mt-2 text-xl">
                        ₹ {item.products.price}
                      </p>

                    </div>

                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-4">

                    <button
                      onClick={() =>
                        handleQuantity(
                          item.id,
                          item.quantity - 1
                        )
                      }
                      className="border border-[#D4AF37] w-10 h-10 rounded-full"
                    >
                      -
                    </button>

                    <p className="text-xl">
                      {item.quantity}
                    </p>

                    <button
                      onClick={() =>
                        handleQuantity(
                          item.id,
                          item.quantity + 1
                        )
                      }
                      className="border border-[#D4AF37] w-10 h-10 rounded-full"
                    >
                      +
                    </button>

                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="border border-red-500 px-5 py-2 rounded-lg hover:bg-red-500 transition duration-300"
                  >

                    Remove

                  </button>

                </div>

              ))}

            </div>

            {/* Total */}
            <div className="mt-14 flex justify-end">

              <div className="bg-[#111111] border border-[#D4AF37]/20 rounded-2xl p-8 w-full md:w-[400px]">

                <h2 className="text-3xl font-bold text-[#D4AF37]">
                  Total
                </h2>

                <p className="text-4xl font-bold mt-6">
                  ₹ {total}
                </p>

                <button
                onClick={handleCheckout}
                className="w-full mt-8 bg-[#D4AF37] text-black py-4 rounded-xl font-semibold hover:opacity-90 transition duration-300"
                >

                Proceed to Checkout

                </button>

              </div>

            </div>

          </>

        )}

      </div>

    </Layout>
  )
}

export default Cart