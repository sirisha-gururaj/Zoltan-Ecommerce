import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

import { useAuth } from '../context/AuthContext'
import { supabase } from '../supabase'

function AdminRoute({ children }) {

  const { user } = useAuth()

  const [isAdmin, setIsAdmin] = useState(null)

  useEffect(() => {

    if (user) {
      checkAdmin()
    }

  }, [user])

  const checkAdmin = async () => {

    const { data } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    setIsAdmin(data?.role === 'admin')
  }

  if (!user) {
    return <Navigate to="/login" />
  }

  if (isAdmin === null) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        Loading...
      </div>
    )
  }

  if (!isAdmin) {
    return <Navigate to="/" />
  }

  return children
}

export default AdminRoute