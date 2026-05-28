import Layout from '../../components/layout/Layout'
import CategorySection from '../../components/home/CategorySection'
import FeaturedShops from '../../components/home/FeaturedShops'
import FeaturedProducts from '../../components/home/FeaturedProducts'

function Home() {
  return (
    <Layout>

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden">

        {/* Background Glow */}
        <div className="absolute w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-3xl top-[-100px] left-[-100px]" />

        <div className="absolute w-[400px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

        {/* Content */}
        <div className="relative z-10 text-center px-6">

            <p className="uppercase tracking-[0.5em] text-[#D4AF37] text-sm mb-8">
            Luxury Mall Experience
            </p>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-[0.25em] text-[#D4AF37] leading-tight">

            ZOLTAN

            </h1>

            <p className="mt-10 text-gray-300 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed">

            Discover premium brands, luxury fashion, elegant accessories,
            and exclusive shopping experiences —
            all within one sophisticated marketplace.

            </p>

            {/* Buttons */}
            <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6">

            <button className="bg-[#D4AF37] text-black px-10 py-4 rounded-xl font-semibold uppercase tracking-widest hover:scale-105 transition duration-300">

                Explore Products

            </button>

            <button className="border border-[#D4AF37] px-10 py-4 rounded-xl uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition duration-300">

                Luxury Stores

            </button>

            </div>

        </div>

        </section>

      {/* Categories */}
      <CategorySection />

      {/* Featured Shops */}
      <FeaturedShops />
      {/* Featured Products */}
      <FeaturedProducts />

    </Layout>
  )
}

export default Home