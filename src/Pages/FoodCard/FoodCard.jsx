import { Link } from "react-router-dom";
import { FiArrowUpRight, FiShoppingBag, FiTag } from "react-icons/fi";

const FoodCard = ({ service }) => {
  const { _id, image, name, category, price } = service || {};

  // Fallback Image
  const fallbackImage =
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85";

  // Price Formatting
  const formattedPrice =
    price !== undefined &&
    price !== null &&
    price !== "" &&
    Number.isFinite(Number(price))
      ? `৳ ${Number(price).toLocaleString("en-BD")}`
      : "Price unavailable";

  // Image Error Handler
  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E8DCC5] bg-white shadow-[0_5px_25px_rgba(33,29,24,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-[#F59E0B]/50 hover:shadow-[0_18px_40px_rgba(33,29,24,0.13)]">
      {/* Food Image */}
      <div className="relative h-56 overflow-hidden bg-[#F5F1E8] sm:h-60">
        <img
          src={image || fallbackImage}
          alt={name || "Delicious food"}
          onError={handleImageError}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

        {/* Category Badge */}
        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#211D18]/75 px-3.5 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-md">
            <FiTag size={12} className="text-[#F59E0B]" />
            {category || "Food"}
          </span>
        </div>

        {/* Price Badge */}
        <div className="absolute bottom-4 right-4">
          <span className="rounded-full bg-[#F59E0B] px-4 py-2 text-sm font-extrabold text-[#211D18] shadow-lg">
            {formattedPrice}
          </span>
        </div>
      </div>

      {/* Food Details */}
      <div className="flex flex-grow flex-col p-5 sm:p-6">
        {/* Food Name */}
        <h3 className="line-clamp-1 font-serif text-xl font-bold text-[#211D18] transition-colors duration-300 group-hover:text-[#C47B0B] sm:text-2xl">
          {name || "Delicious Food"}
        </h3>

        {/* Description */}
        <p className="mt-2 text-sm leading-6 text-gray-500">
          Explore this delicious item and discover its taste at Abrar's Dine.
        </p>

        {/* Divider */}
        <div className="my-5 h-px w-full bg-gradient-to-r from-[#F59E0B]/50 via-gray-200 to-transparent" />

        {/* Card Footer */}
        <div className="mt-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-[#D97706]">
              <FiShoppingBag size={15} />
            </span>
            <span>Fresh & Delicious</span>
          </div>

          {/* Details Button */}
          <Link
            to={`/details/${_id}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#211D18] px-4 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:bg-[#F59E0B] hover:text-[#211D18] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:ring-offset-2"
            aria-label={`Explore details of ${name || "food item"}`}
          >
            Details
            <FiArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default FoodCard;
