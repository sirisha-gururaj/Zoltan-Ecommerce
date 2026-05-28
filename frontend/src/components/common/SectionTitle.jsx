function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-16">

      <h2 className="text-4xl md:text-5xl font-bold text-[#D4AF37] tracking-wide">
        {title}
      </h2>

      {subtitle && (
        <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}

    </div>
  )
}

export default SectionTitle