import Navbar from './Navbar'
import Footer from './Footer'

function Layout({ children }) {
  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen">

      <Navbar />

      <main>
        {children}
      </main>

      <Footer />

    </div>
  )
}

export default Layout