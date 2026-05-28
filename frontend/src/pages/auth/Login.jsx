import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from '../../components/layout/Layout'
import { supabase } from '../../supabase'

function Login() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleLogin = async (e) => {

  e.preventDefault()

  setLoading(true)

  const { data, error } = await supabase.auth.signInWithPassword({
    email: formData.email,
    password: formData.password,
  })

  if (error) {
    alert(error.message)
    setLoading(false)
    return
  }

  // Fetch user role
  const { data: userData } = await supabase
    .from('users')
    .select('*')
    .eq('id', data.user.id)
    .single()

  alert('Login successful')

  // Redirect based on role
  if (userData?.role === 'admin') {
    navigate('/admin')
  } else {
    navigate('/')
  }

  setLoading(false)
}

  return (
    <Layout>

      <div className="min-h-[80vh] flex items-center justify-center px-6">

        <form
          onSubmit={handleLogin}
          className="bg-[#111111] border border-[#D4AF37]/20 rounded-2xl p-10 w-full max-w-md"
        >

          <h1 className="text-4xl font-bold text-[#D4AF37] text-center mb-10">
            Welcome Back
          </h1>

          <div className="space-y-6">

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
              className="w-full bg-black border border-[#D4AF37]/20 px-5 py-4 rounded-xl outline-none focus:border-[#D4AF37]"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
              className="w-full bg-black border border-[#D4AF37]/20 px-5 py-4 rounded-xl outline-none focus:border-[#D4AF37]"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#D4AF37] text-black py-4 rounded-xl font-semibold hover:opacity-90 transition duration-300"
            >

              {loading ? 'Logging in...' : 'Login'}

            </button>

          </div>

          <p className="text-gray-400 mt-8 text-center">

            Don’t have an account?

            <Link
              to="/signup"
              className="text-[#D4AF37] ml-2"
            >
              Sign Up
            </Link>

          </p>

        </form>

      </div>

    </Layout>
  )
}

export default Login