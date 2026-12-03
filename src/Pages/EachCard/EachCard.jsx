const EachCard = ({ eachcards }) => {
  const { image, name, category, price } = eachcards || {};

  const fallbackImage =
    "https://placehold.co/600x400/F5F1E8/174C3A?text=Abrars+Dine";

  const formattedPrice =
    price !== undefined &&
    price !== null &&
    price !== "" &&
    Number.isFinite(Number(price))
      ? Number(price).toLocaleString("en-BD")
      : "N/A";

  return (
    <article
      data-aos="fade-up"
      className="group relative mx-auto mt-6 w-full overflow-hidden rounded-[28px] border border-[#D4A853]/25 bg-white shadow-[0_12px_35px_rgba(36,56,46,0.08)] transition-all duration-500 hover:-translate-y-2 hover:border-[#D4A853]/50 hover:shadow-[0_22px_50px_rgba(23,76,58,0.15)]"
    >
      {/* Food Image */}
      <div className="relative h-64 overflow-hidden bg-[#F5F1E8] sm:h-72">
        <img
          src={image || fallbackImage}
          alt={name || "Abrar's Dine food"}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackImage;
          }}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#24382E]/50 via-transparent to-transparent" />

        {/* Category Badge */}
        <div className="absolute left-5 top-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#174C3A] shadow-lg backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#B58A42]" />
            {category || "Special Dish"}
          </span>
        </div>

        {/* Price Badge */}
        <div className="absolute bottom-5 right-5 rounded-2xl border border-white/20 bg-[#174C3A]/95 px-5 py-3 shadow-xl backdrop-blur-md">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/65">
            Price
          </p>

          <p className="mt-1 text-xl font-extrabold text-[#E8C77D]">
            ৳ {formattedPrice}
          </p>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 sm:p-8">
        <div className="text-center">
          <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#B58A42] sm:text-xs">
            Discover Our Special Selection
          </p>

          <h2 className="font-serif text-2xl font-bold text-[#24382E] transition-colors duration-300 group-hover:text-[#174C3A] sm:text-3xl">
            {name || "Delicious Food"}
          </h2>

          <div className="mx-auto mt-4 flex items-center justify-center gap-2">
            <span className="h-[2px] w-8 bg-[#B58A42]" />
            <span className="h-2 w-2 rotate-45 bg-[#174C3A]" />
            <span className="h-[2px] w-8 bg-[#B58A42]" />
          </div>

          <p className="mt-5 text-sm font-medium leading-7 text-[#68766C]">
            Experience the delightful taste and authentic flavours of our
            carefully selected {name || "special dish"}.
          </p>
        </div>
      </div>

      {/* Bottom Gold Accent */}
      <div className="h-1 w-0 bg-gradient-to-r from-[#174C3A] via-[#B58A42] to-[#174C3A] transition-all duration-500 group-hover:w-full" />
    </article>
  );
};

export default EachCard;
