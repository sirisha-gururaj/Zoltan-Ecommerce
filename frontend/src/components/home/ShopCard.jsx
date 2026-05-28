function ShopCard({ shop }) {
  return (
    <div className="bg-[#111111] rounded-2xl overflow-hidden border border-[#D4AF37]/10 hover:border-[#D4AF37]/50 hover:-translate-y-2 transition duration-500 group shadow-lg hover:shadow-[#D4AF37]/10">

      <div className="overflow-hidden h-[250px]">

        <img
          src={shop.image}
          alt={shop.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
        />

      </div>

      <div className="p-6">

        <p className="text-[#D4AF37] text-sm uppercase tracking-widest">
          {shop.category}
        </p>

        <h3 className="text-2xl font-bold mt-3">
          {shop.name}
        </h3>

        <button className="mt-6 border border-[#D4AF37] px-6 py-2 text-sm uppercase tracking-wider hover:bg-[#D4AF37] hover:text-black transition duration-500">

          Visit Shop

        </button>

      </div>

    </div>
  )
}

export default ShopCard