import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const API_URL =
  import.meta.env.VITE_API_URL || "https://abrars-dine-server.vercel.app";

const FALLBACK_IMAGE =
  "https://placehold.co/600x400/F5F1E8/174C3A?text=Abrars+Dine";

const formatPrice = (price) => {
  if (
    price === undefined ||
    price === null ||
    price === "" ||
    !Number.isFinite(Number(price)) ||
    Number(price) < 0
  ) {
    return "N/A";
  }

  return Number(price).toLocaleString("en-BD");
};

const MyAddedFood = () => {
  const [dataApi, setDataApi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Fetch Added Food
  const fetchAddedFood = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/myAddedFood`, {
        signal,
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message || "Unable to load your food collection.",
        );
      }

      if (!Array.isArray(result)) {
        throw new Error("Invalid food data received from server.");
      }

      setDataApi(result);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Something went wrong.");
        setDataApi([]);
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchAddedFood(controller.signal);

    return () => controller.abort();
  }, [fetchAddedFood, retryCount]);

  // Retry Handler
  const handleRetry = () => {
    setRetryCount((previous) => previous + 1);
  };

  return (
    <>
      <Helmet>
        <title>Abrar's Dine | My Added Food</title>
        <meta
          name="description"
          content="Explore and manage your added food collection at Abrar's Dine."
        />
      </Helmet>

      <main className="min-h-screen bg-[#F5F1E8] pb-16">
        {/* ========================================
            PREMIUM HERO BANNER
        ======================================== */}

        <section className="relative isolate flex min-h-[340px] items-center overflow-hidden bg-[#10392C] sm:min-h-[390px] lg:min-h-[440px]">
          {/* Background Image */}
          <div className="absolute inset-0 -z-20">
            <img
              src="https://i.ibb.co.com/wFrXrJH6/as.jpg"
              alt=""
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Dark Overlay */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#09291F]/95 via-[#10392C]/85 to-[#10392C]/55" />

          {/* Decorative Elements */}
          <div className="pointer-events-none absolute -right-24 -top-28 h-[380px] w-[380px] rounded-full border border-[#D8B56D]/15 sm:h-[480px] sm:w-[480px]" />

          <div className="pointer-events-none absolute -right-12 -top-16 h-[280px] w-[280px] rounded-full border border-[#D8B56D]/20 sm:h-[380px] sm:w-[380px]" />

          <div className="pointer-events-none absolute bottom-[-130px] right-[15%] h-[300px] w-[300px] rounded-full border border-[#D8B56D]/10" />

          {/* Hero Content */}
          <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              {/* Eyebrow */}
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D8B56D]/35 bg-white/[0.08] px-4 py-2.5 backdrop-blur-md sm:px-5">
                <span className="h-2 w-2 rounded-full bg-[#E8C77D] shadow-[0_0_12px_rgba(232,199,125,0.8)]" />

                <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#E8C77D] sm:text-[11px] sm:tracking-[0.28em]">
                  Abrar's Dine · Personal Food Collection
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-[2.65rem] font-bold leading-[1.08] tracking-tight text-[#F5F1E8] sm:text-6xl md:text-7xl lg:text-[76px]">
                My Added
                <span className="mt-2 block italic text-[#E8C77D]">
                  Food Collection
                </span>
              </h1>

              {/* Gold Divider */}
              <div className="my-6 flex items-center gap-3 sm:my-7">
                <span className="h-[2px] w-14 bg-[#D8B56D]" />
                <span className="h-2 w-2 rotate-45 bg-[#D8B56D]" />
                <span className="h-px w-10 bg-[#D8B56D]/50" />
              </div>

              {/* Description */}
              <p className="max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8 md:text-lg">
                A personal collection of culinary creations, carefully selected
                and added to your dining experience. Discover, organize and
                manage your favourite dishes.
              </p>

              {/* Collection Count */}
              {!loading && !error && (
                <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.09] px-5 py-3.5 shadow-xl backdrop-blur-md sm:px-6 sm:py-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D8B56D]/15">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#E8C77D"
                      strokeWidth="1.7"
                      className="h-6 w-6"
                      aria-hidden="true"
                    >
                      <path d="M3 10h18" />
                      <path d="M5 10v9h14v-9" />
                      <path d="M4 10l2-6h12l2 6" />
                      <path d="M9 14h6" />
                    </svg>
                  </div>

                  <div>
                    <p className="font-serif text-2xl font-bold leading-none text-[#E8C77D]">
                      {dataApi.length}
                    </p>

                    <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white/75 sm:text-[10px]">
                      Added Food Items
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Accent */}
          <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#D8B56D] to-transparent" />
        </section>

        {/* ========================================
            FOOD COLLECTION SECTION
        ======================================== */}

        <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-8 md:pt-16 lg:px-12">
          {/* Section Heading */}
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2.5 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A17B3D] sm:text-[11px]">
                Your Culinary Selection
              </p>

              <h2 className="font-serif text-3xl font-bold leading-tight text-[#24382E] sm:text-4xl md:text-[42px]">
                All Added Foods
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#829087] sm:text-base">
                Manage and explore your selected dishes.
              </p>
            </div>

            <div className="hidden h-px flex-1 bg-gradient-to-r from-[#B58A42]/50 to-transparent sm:mb-4 sm:ml-8 sm:block" />
          </div>

          {/* ========================================
              LOADING STATE
          ======================================== */}

          {loading && (
            <div className="flex min-h-[320px] flex-col items-center justify-center">
              <span className="loading loading-spinner loading-lg text-[#174C3A]" />

              <p className="mt-5 font-serif text-sm tracking-wider text-[#174C3A]">
                Preparing Your Food Collection...
              </p>

              <p className="mt-2 text-xs text-[#829087]">
                Please wait a moment.
              </p>
            </div>
          )}

          {/* ========================================
              ERROR STATE
          ======================================== */}

          {!loading && error && (
            <div className="rounded-3xl border border-red-200 bg-white px-5 py-14 text-center shadow-sm sm:px-10">
              <div className="mb-5 text-5xl">⚠️</div>

              <h3 className="font-serif text-2xl font-bold text-[#24382E] sm:text-3xl">
                Something Went Wrong
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#829087]">
                {error}
              </p>

              <button
                type="button"
                onClick={handleRetry}
                className="mt-7 rounded-full bg-[#174C3A] px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#216448]"
              >
                Try Again
              </button>
            </div>
          )}

          {/* ========================================
              EMPTY STATE
          ======================================== */}

          {!loading && !error && dataApi.length === 0 && (
            <div className="rounded-3xl border border-[#B58A42]/20 bg-white px-5 py-16 text-center shadow-sm sm:px-10">
              <div className="mb-5 text-6xl">🍽️</div>

              <h3 className="font-serif text-2xl font-bold text-[#24382E] sm:text-3xl">
                Your Collection Is Empty
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#829087]">
                You haven't added any food items yet. Start exploring our
                delicious collection.
              </p>

              <Link
                to="/allFood"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-[#174C3A] px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#216448]"
              >
                Explore Our Menu →
              </Link>
            </div>
          )}

          {/* ========================================
              FOOD CARDS
          ======================================== */}

          {!loading && !error && dataApi.length > 0 && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
              {dataApi.map((item, index) => {
                const foodName = item.name || item.food_name || "Untitled Food";

                const foodImage =
                  item.image || item.food_image || FALLBACK_IMAGE;

                const foodCategory =
                  item.category || item.food_category || "Chef's Special";

                return (
                  <article
                    key={item._id || `food-${index}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[25px] border border-[#B58A42]/20 bg-white shadow-[0_10px_35px_rgba(36,56,46,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-[#B58A42]/50 hover:shadow-[0_22px_50px_rgba(36,56,46,0.13)]"
                  >
                    {/* FOOD IMAGE */}
                    <div className="relative h-[230px] overflow-hidden bg-[#EEE9DD] sm:h-[245px]">
                      <img
                        src={foodImage}
                        alt={foodName}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10392C]/70 via-transparent to-transparent" />

                      {/* Category Badge */}
                      <div className="absolute left-4 top-4">
                        <span className="rounded-full border border-white/30 bg-white/90 px-4 py-2 text-[9px] font-extrabold uppercase tracking-widest text-[#174C3A] shadow-md backdrop-blur-md">
                          {foodCategory}
                        </span>
                      </div>

                      {/* Price Badge */}
                      <div className="absolute bottom-4 right-4 rounded-full border border-[#E8C77D]/50 bg-[#174C3A]/95 px-5 py-2 shadow-lg">
                        <span className="font-serif text-lg font-bold text-[#E8C77D]">
                          ৳ {formatPrice(item.price)}
                        </span>
                      </div>
                    </div>

                    {/* CARD CONTENT */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex-1">
                        <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#A18A60] sm:text-[10px]">
                          Your Selected Dish
                        </p>

                        {/* Food Name */}
                        <h3 className="font-serif text-[22px] font-bold leading-snug text-[#24382E] transition-colors duration-300 group-hover:text-[#174C3A] sm:text-2xl">
                          {foodName}
                        </h3>

                        {/* Decorative Divider */}
                        <div className="my-4 flex items-center gap-2">
                          <span className="h-[2px] w-8 bg-[#B58A42]" />
                          <span className="h-1.5 w-1.5 rotate-45 bg-[#B58A42]" />
                          <span className="h-px w-7 bg-[#B58A42]/40" />
                        </div>

                        {/* Food Information */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs font-semibold text-[#829087]">
                              Category
                            </span>

                            <span className="text-right text-xs font-bold text-[#174C3A]">
                              {foodCategory}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs font-semibold text-[#829087]">
                              Origin
                            </span>

                            <span className="text-right text-xs font-bold text-[#174C3A]">
                              {item.origin || "N/A"}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs font-semibold text-[#829087]">
                              Available Quantity
                            </span>

                            <span className="text-right text-xs font-bold text-[#174C3A]">
                              {item.quantity ?? "N/A"}
                            </span>
                          </div>
                        </div>

                        {/* Description */}
                        <div className="mt-5 rounded-xl bg-[#F5F1E8] p-4">
                          <p className="mb-2 text-[9px] font-extrabold uppercase tracking-widest text-[#A18A60]">
                            Description
                          </p>

                          <p className="text-xs leading-6 text-[#68766C]">
                            {item.description ||
                              "Thoughtfully prepared with authentic flavors and exceptional care."}
                          </p>
                        </div>
                      </div>

                      {/* UPDATE BUTTON */}
                      {item._id ? (
                        <Link
                          to={`/UpdateFood/${encodeURIComponent(item._id)}`}
                          className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#174C3A] to-[#216448] px-5 py-3.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_8px_20px_rgba(23,76,58,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(23,76,58,0.25)]"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-4 w-4"
                            aria-hidden="true"
                          >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                          </svg>
                          Update Food Details
                        </Link>
                      ) : (
                        <p className="mt-6 text-center text-xs text-red-500">
                          Update unavailable: Food ID missing.
                        </p>
                      )}
                    </div>

                    {/* Bottom Hover Accent */}
                    <div className="h-[3px] w-0 bg-gradient-to-r from-[#B58A42] to-[#E8C77D] transition-all duration-500 group-hover:w-full" />
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </>
  );
};

export default MyAddedFood;
