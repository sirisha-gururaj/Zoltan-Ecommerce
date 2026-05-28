import { useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'

import {
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from 'react-icons/fa'

import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../supabase'

function Navbar() {

  const { user } = useAuth()

  const navigate = useNavigate()

  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {

    await supabase.auth.signOut()

    navigate('/login')
  }

  return (
    <nav className="w-full border-b border-[#D4AF37]/20 bg-black/95 backdrop-blur-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-2xl md:text-3xl font-bold tracking-[0.3em] text-[#D4AF37]">
            ZOLTAN
          </h1>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-wider">

          <Link
            to="/"
            className="hover:text-[#D4AF37] transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/shops"
            className="hover:text-[#D4AF37] transition duration-300"
          >
            Products
          </Link>

          <Link
            to="/wishlist"
            className="hover:text-[#D4AF37] transition duration-300"
          >
            Wishlist
          </Link>

        </div>

        {/* Desktop Icons */}
        <div className="hidden md:flex items-center gap-6 text-lg">

          <Link
            to="/wishlist"
            className="hover:text-[#D4AF37] transition duration-300"
          >
            <FaHeart />
          </Link>

          <Link
            to="/cart"
            className="hover:text-[#D4AF37] transition duration-300"
          >
            <FaShoppingCart />
          </Link>

          {user ? (

            <div className="flex items-center gap-5">

              <Link
                to="/profile"
                className="hover:text-[#D4AF37] transition duration-300"
              >
                <FaUser />
              </Link>

              <button
                onClick={handleLogout}
                className="hover:text-red-500 transition duration-300"
              >
                <FaSignOutAlt />
              </button>

            </div>

          ) : (

            <Link
              to="/login"
              className="hover:text-[#D4AF37] transition duration-300"
            >
              <FaUser />
            </Link>

          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-xl"
        >

          {menuOpen ? <FaTimes /> : <FaBars />}

        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="md:hidden border-t border-[#D4AF37]/10 bg-[#111111]">

          <div className="flex flex-col px-6 py-6 gap-6 text-sm uppercase tracking-wider">

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/shops"
              onClick={() => setMenuOpen(false)}
            >
              Products
            </Link>

            <Link
              to="/wishlist"
              onClick={() => setMenuOpen(false)}
            >
              Wishlist
            </Link>

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
            >
              Cart
            </Link>

            {user ? (

              <>
                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                >
                  Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="text-left text-red-400"
                >
                  Logout
                </button>
              </>

            ) : (

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>

            )}

          </div>

        </div>

      )}

    </nav>
  )
}

export default Navbar