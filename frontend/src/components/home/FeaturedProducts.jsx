import products from '../../data/products'
import ProductCard from '../products/ProductCard'
import SectionTitle from '../common/SectionTitle'

function FeaturedProducts() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <SectionTitle
        title="Featured Products"
        subtitle="Handpicked luxury products from premium stores."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </section>
  )
}

export default FeaturedProducts