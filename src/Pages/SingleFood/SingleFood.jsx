import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiMapPin,
  FiUser,
  FiTag,
  FiShoppingBag,
  FiRefreshCw,
} from "react-icons/fi";

const API_URL = "https://abrars-dine-server.vercel.app";

const FALLBACK_IMAGE =
  "https://placehold.co/600x400/F5F1E8/174C3A?text=Abrars+Dine";

const SingleFood = () => {
  const [jsonData, setJsonData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [imageErrors, setImageErrors] = useState({});

  useEffect(() => {
    const controller = new AbortController();

    const fetchFoods = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await fetch(`${API_URL}/allfood`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid food data received");
        }

        setJsonData(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Food fetching error:", err);
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFoods();

    return () => controller.abort();
  }, [retry]);

  const formatPrice = (price) => {
    const numericPrice = Number(price);

    if (
      price === null ||
      price === undefined ||
      price === "" ||
      !Number.isFinite(numericPrice) ||
      numericPrice < 0
    ) {
      return "Price unavailable";
    }

    return `৳ ${numericPrice.toLocaleString("en-BD")}`;
  };

  return (
    <section className="min-h-screen bg-[#F5F1E8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-[#B58A42]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#174C3A] sm:text-xs">
              Explore Our Collection
            </span>
            <span className="h-[2px] w-10 bg-[#B58A42]" />
          </div>

          <h1 className="font-serif text-3xl font-bold leading-tight text-[#24382E] sm:text-4xl md:text-5xl">
            Discover Our Delicious
            <span className="mt-2 block text-[#174C3A]">Food Collection</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#68766C] sm:text-base sm:leading-8">
            Explore a wonderful selection of freshly prepared dishes, authentic
            flavours and unforgettable culinary experiences at Abrar's Dine.
          </p>

          <div className="mx-auto mt-7 flex items-center justify-center gap-2">
            <span className="h-[2px] w-12 bg-[#B58A42]" />
            <span className="h-2 w-2 rotate-45 bg-[#174C3A]" />
            <span className="h-[2px] w-12 bg-[#B58A42]" />
          </div>
        </div>

        {/* Food Counter */}
        {!loading && !error && (
          <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#174C3A]/15 pb-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B58A42] sm:text-xs">
                Our Special Selection
              </p>
              <h2 className="mt-2 font-serif text-xl font-bold text-[#24382E] sm:text-2xl">
                Available Food Items
              </h2>
            </div>

            <div className="rounded-xl border border-[#B58A42]/30 bg-white px-4 py-3 text-center shadow-sm">
              <p className="text-2xl font-extrabold text-[#174C3A]">
                {jsonData.length}
              </p>
              <p className="text-[9px] font-bold uppercase tracking-wider text-[#68766C]">
                Food Items
              </p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[24px] border border-[#B58A42]/20 bg-white p-4 shadow-sm"
              >
                <div className="h-56 animate-pulse rounded-2xl bg-[#E5E9E1]" />
                <div className="mt-5 h-6 w-3/4 animate-pulse rounded bg-[#E5E9E1]" />
                <div className="mt-4 h-4 w-1/2 animate-pulse rounded bg-[#E5E9E1]" />
                <div className="mt-5 h-4 w-full animate-pulse rounded bg-[#E5E9E1]" />
                <div className="mt-7 h-11 animate-pulse rounded-xl bg-[#E5E9E1]" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mx-auto max-w-xl rounded-[28px] border border-red-200 bg-white px-6 py-12 text-center shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-[#24382E]">
              Unable to Load Food Items
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#68766C]">
              We could not connect to the restaurant server. Please try again.
            </p>

            <button
              type="button"
              onClick={() => setRetry((prev) => prev + 1)}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#174C3A] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#216448]"
            >
              <FiRefreshCw />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && jsonData.length === 0 && (
          <div className="rounded-[28px] border border-[#B58A42]/25 bg-white px-6 py-14 text-center">
            <div className="text-5xl">🍽️</div>
            <h3 className="mt-5 font-serif text-2xl font-bold text-[#24382E]">
              No Food Items Available
            </h3>
            <p className="mt-3 text-sm text-[#68766C]">
              Our food collection is being updated. Please visit again soon.
            </p>
          </div>
        )}

        {/* Food Cards */}
        {!loading && !error && jsonData.length > 0 && (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
            {jsonData.map((data, index) => {
              const foodId = data?._id;
              const image = imageErrors[index]
                ? FALLBACK_IMAGE
                : data?.image || FALLBACK_IMAGE;

              return (
                <article
                  key={foodId || index}
                  className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#B58A42]/20 bg-white shadow-[0_8px_30px_rgba(36,56,46,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-[#B58A42]/50 hover:shadow-[0_20px_45px_rgba(23,76,58,0.13)]"
                >
                  {/* Image */}
                  <div className="relative h-60 overflow-hidden sm:h-64">
                    <img
                      src={image}
                      alt={data?.name || "Food item"}
                      loading="lazy"
                      onError={() =>
                        setImageErrors((prev) => ({
                          ...prev,
                          [index]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#10392C]/65 via-transparent to-transparent" />

                    {/* Category */}
                    <div className="absolute left-4 top-4 rounded-full border border-white/30 bg-[#10392C]/85 px-4 py-2 backdrop-blur-md">
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#F1D69A]">
                        {data?.category || "Special Dish"}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="absolute bottom-4 right-4 rounded-xl border border-[#E8C47F]/50 bg-[#10392C]/90 px-4 py-2 backdrop-blur-md">
                      <p className="text-sm font-extrabold text-[#F1D69A]">
                        {formatPrice(data?.price)}
                      </p>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-grow flex-col p-5 sm:p-6">
                    <h3 className="line-clamp-1 font-serif text-xl font-bold text-[#24382E] transition-colors duration-300 group-hover:text-[#174C3A] sm:text-2xl">
                      {data?.name || "Untitled Food"}
                    </h3>

                    <div className="mt-4 space-y-3 border-b border-[#174C3A]/10 pb-5">
                      <div className="flex items-center gap-3 text-sm text-[#68766C]">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#174C3A]/10 text-[#174C3A]">
                          <FiMapPin />
                        </span>
                        <span className="line-clamp-1">
                          <strong className="font-semibold text-[#24382E]">
                            Origin:
                          </strong>{" "}
                          {data?.origin || "Not specified"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-sm text-[#68766C]">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B58A42]/10 text-[#B58A42]">
                          <FiUser />
                        </span>
                        <span className="line-clamp-1">
                          <strong className="font-semibold text-[#24382E]">
                            Prepared by:
                          </strong>{" "}
                          {data?.chef || "Our Chef"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-sm text-[#68766C]">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#174C3A]/10 text-[#174C3A]">
                          <FiTag />
                        </span>
                        <span className="line-clamp-1">
                          <strong className="font-semibold text-[#24382E]">
                            Category:
                          </strong>{" "}
                          {data?.category || "General"}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="mt-5 line-clamp-3 min-h-[72px] text-sm leading-6 text-[#68766C]">
                      {data?.description ||
                        "Discover the delicious taste of this special dish, prepared with care at Abrar's Dine."}
                    </p>

                    {/* Order Button */}
                    <div className="mt-auto pt-6">
                      {foodId ? (
                        <Link
                          to={`/foodPurchase/${foodId}`}
                          className="group/button flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#174C3A] to-[#216448] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-md shadow-[#174C3A]/15 transition-all duration-300 hover:shadow-lg hover:shadow-[#174C3A]/25"
                        >
                          <FiShoppingBag className="text-base" />
                          Order This Food
                          <FiArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="min-h-[48px] w-full cursor-not-allowed rounded-xl bg-gray-200 px-5 py-3 text-xs font-bold text-gray-500"
                        >
                          Order Unavailable
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default SingleFood;
