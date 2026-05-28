function StatCard({ title, value }) {
  return (
    <div className="bg-[#111111] border border-[#D4AF37]/10 rounded-2xl p-8">

      <p className="text-gray-400 uppercase tracking-wider text-sm">
        {title}
      </p>

      <h2 className="text-4xl font-bold text-[#D4AF37] mt-6">
        {value}
      </h2>

    </div>
  )
}

export default StatCard