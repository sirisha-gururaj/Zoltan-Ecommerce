import shops from '../../data/shops'
import ShopCard from './ShopCard'
import SectionTitle from '../common/SectionTitle'

function FeaturedShops() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <SectionTitle
        title="Featured Shops"
        subtitle="Discover premium stores inside the ZOLTAN luxury marketplace."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {shops.map((shop) => (
          <ShopCard
            key={shop.id}
            shop={shop}
          />
        ))}

      </div>

    </section>
  )
}

export default FeaturedShops