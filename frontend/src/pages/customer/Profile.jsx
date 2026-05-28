import Layout from '../../components/layout/Layout'
import { useAuth } from '../../context/AuthContext'

function Profile() {

  const { user } = useAuth()

  return (
    <Layout>

      <div className="max-w-4xl mx-auto px-6 py-20">

        <div className="bg-[#111111] border border-[#D4AF37]/20 rounded-2xl p-10">

          <h1 className="text-5xl font-bold text-[#D4AF37] mb-10">
            My Profile
          </h1>

          <div className="space-y-6">

            <div>

              <p className="text-gray-400 mb-2">
                Email
              </p>

              <p className="text-xl">
                {user?.email}
              </p>

            </div>

            <div>

              <p className="text-gray-400 mb-2">
                User ID
              </p>

              <p className="text-sm break-all text-gray-300">
                {user?.id}
              </p>

            </div>

          </div>

        </div>

      </div>

    </Layout>
  )
}

export default Profile