import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from '../pages/customer/Home'
import Shops from '../pages/customer/Shops'
import ProductDetails from '../pages/customer/ProductDetails'
import Cart from '../pages/customer/Cart'
import Wishlist from '../pages/customer/Wishlist'
import Profile from '../pages/customer/Profile'
import Orders from '../pages/customer/Orders'

import Login from '../pages/auth/Login'
import Signup from '../pages/auth/Signup'

import ProtectedRoute from './ProtectedRoute'

import Dashboard from '../pages/admin/Dashboard'
import Products from '../pages/admin/Products'
import AddProduct from '../pages/admin/AddProduct'
import AdminOrders from '../pages/admin/Orders'
import Users from '../pages/admin/Users'
import AdminShops from '../pages/admin/Shops'

import AdminRoute from './AdminRoute'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/shops" element={<Shops />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route
        path="/cart"
        element={
            <ProtectedRoute>
            <Cart />
            </ProtectedRoute>
        }
        />

        <Route
        path="/wishlist"
        element={
            <ProtectedRoute>
            <Wishlist />
            </ProtectedRoute>
        }
        />

        <Route
        path="/profile"
        element={
            <ProtectedRoute>
            <Profile />
            </ProtectedRoute>
        }
        />

        <Route
        path="/orders"
        element={
            <ProtectedRoute>
            <Orders />
            </ProtectedRoute>
        }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
        path="/admin"
        element={
            <AdminRoute>
            <Dashboard />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/products"
        element={
            <AdminRoute>
            <Products />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/add-product"
        element={
            <AdminRoute>
            <AddProduct />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/orders"
        element={
            <AdminRoute>
            <AdminOrders />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/users"
        element={
            <AdminRoute>
            <Users />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/shops"
        element={
            <AdminRoute>
            <AdminShops />
            </AdminRoute>
        }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes