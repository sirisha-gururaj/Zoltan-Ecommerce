function CategoryCard({ category }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl h-[400px] cursor-pointer">

      <img
        src={category.image}
        alt={category.name}
        className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
      />

      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition duration-500" />

      <div className="absolute bottom-10 left-8">

        <h3 className="text-3xl font-bold text-white">
          {category.name}
        </h3>

        <div className="w-20 h-[2px] bg-[#D4AF37] mt-4" />

      </div>

    </div>
  )
}

export default CategoryCard