import categories from '../../data/categories'
import CategoryCard from './CategoryCard'
import SectionTitle from '../common/SectionTitle'

function CategorySection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <SectionTitle
        title="Luxury Categories"
        subtitle="Explore curated collections from premium brands and elegant stores."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
          />
        ))}

      </div>

    </section>
  )
}

export default CategorySection