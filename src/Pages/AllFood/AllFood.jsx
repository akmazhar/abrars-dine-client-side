import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLoaderData } from "react-router-dom";
import Foods from "./Foods";

const AllFood = () => {
  const loadedFoods = useLoaderData();

  // Support different API response formats
  const apiItem = Array.isArray(loadedFoods)
    ? loadedFoods
    : Array.isArray(loadedFoods?.foods)
      ? loadedFoods.foods
      : Array.isArray(loadedFoods?.data)
        ? loadedFoods.data
        : [];

  const [searchTerm, setSearchTerm] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  // Filter Food Items
  const filteredFoods = useMemo(() => {
    const query = activeSearch.trim().toLowerCase();

    if (!query) return apiItem;

    return apiItem.filter((food) => {
      const foodName = String(food?.name || "").toLowerCase();
      const foodCategory = String(food?.category || "").toLowerCase();
      const foodOrigin = String(food?.origin || "").toLowerCase();

      return (
        foodName.includes(query) ||
        foodCategory.includes(query) ||
        foodOrigin.includes(query)
      );
    });
  }, [apiItem, activeSearch]);

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveSearch(searchTerm.trim());
  };

  const clearSearch = () => {
    setSearchTerm("");
    setActiveSearch("");
  };

  return (
    <>
      <Helmet>
        <title>Abrar's Dine | Explore Our Menu</title>
        <meta
          name="description"
          content="Explore the delicious collection of authentic Bengali, Italian, Chinese and international cuisine at Abrar's Dine."
        />
      </Helmet>

      <main className="min-h-screen overflow-hidden bg-[#F5F1E8]">
        {/* PREMIUM HERO / COVER SECTION */}
        <section className="relative overflow-hidden bg-[#142D22]">
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full border border-[#E8C77D]/10" />
          <div className="pointer-events-none absolute -left-28 -top-28 h-[320px] w-[320px] rounded-full border border-[#E8C77D]/10" />
          <div className="pointer-events-none absolute -bottom-40 -right-32 h-[450px] w-[450px] rounded-full border border-[#E8C77D]/10" />

          <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#E8C77D] via-[#B58A42] to-transparent" />

          <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-16 lg:py-24">
            {/* LEFT CONTENT */}
            <div className="relative z-10 text-center lg:text-left">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#E8C77D]/30 bg-white/5 px-5 py-2.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#E8C77D]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#E8C77D] sm:text-[10px]">
                  A World of Extraordinary Flavors
                </span>
              </div>

              <h1 className="font-serif text-[clamp(2.8rem,6vw,5.7rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-white">
                Discover Our
                <span className="mt-2 block font-sans font-normal text-[#E8C77D]">
                  Delicious Menu
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/70 sm:text-base lg:mx-0">
                From authentic Bengali heritage to international culinary
                favorites, explore a wonderful collection of delicious dishes
                prepared to make every moment special.
              </p>

              {/* Decorative Divider */}
              <div className="my-7 flex items-center justify-center gap-3 lg:justify-start">
                <span className="h-px w-12 bg-[#B58A42]" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#E8C77D]" />
                <span className="h-px w-12 bg-[#B58A42]" />
              </div>

              {/* Search Form */}
              <form
                onSubmit={handleSearch}
                className="mx-auto flex w-full max-w-[580px] items-center rounded-full border border-white/20 bg-white p-1.5 shadow-[0_15px_50px_rgba(0,0,0,0.25)] transition-all duration-300 focus-within:border-[#E8C77D] lg:mx-0"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center text-[#174C3A] sm:h-12 sm:w-12">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m16 16 4 4" />
                  </svg>
                </div>

                <input
                  type="search"
                  name="foodSearch"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search your favorite dish..."
                  aria-label="Search food by name, category or origin"
                  className="min-w-0 flex-1 border-none bg-transparent text-xs text-[#24382E] outline-none placeholder:text-[#9CA69D] focus:outline-none sm:text-sm"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear search"
                    className="mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#68766C] transition hover:bg-[#F5F1E8]"
                  >
                    ✕
                  </button>
                )}

                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-gradient-to-r from-[#174C3A] to-[#216448] px-5 py-3 text-[9px] font-extrabold uppercase tracking-[0.12em] text-white shadow-md transition-all duration-300 hover:from-[#216448] hover:to-[#174C3A] sm:px-8 sm:py-3.5 sm:text-[10px]"
                >
                  Search
                </button>
              </form>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/55 lg:justify-start">
                <span>Authentic Taste</span>
                <span className="h-1 w-1 rounded-full bg-[#B58A42]" />
                <span>Quality Food</span>
                <span className="h-1 w-1 rounded-full bg-[#B58A42]" />
                <span>Beautiful Moments</span>
              </div>
            </div>

            {/* RIGHT FOOD IMAGE */}
            <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">
              {/* Outer Frame */}
              <div className="absolute -inset-3 rotate-2 rounded-[2rem] border border-[#E8C77D]/25 sm:-inset-4" />

              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-[#E8C77D]/30 bg-[#213B2D] shadow-[0_25px_70px_rgba(0,0,0,0.35)] sm:rounded-[2rem]">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="add-food-video"
                  aria-label="Restaurant food presentation"
                >
                  <source src="/add.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                <div className="add-food-hero-content"></div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#10251B]/70 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7">
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#E8C77D] sm:text-[10px]">
                    The Taste of Excellence
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold italic text-white sm:text-3xl">
                    Made to Delight.
                  </h2>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -right-2 -top-5 flex h-[82px] w-[82px] flex-col items-center justify-center rounded-full border border-[#E8C77D]/60 bg-[#E8C77D] text-center shadow-xl sm:-right-5 sm:-top-6 sm:h-[105px] sm:w-[105px]">
                <span className="font-serif text-2xl font-bold text-[#174C3A] sm:text-3xl">
                  AD
                </span>
                <span className="text-[7px] font-extrabold uppercase tracking-widest text-[#174C3A] sm:text-[8px]">
                  Since Always
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Gold Line */}
          <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-[#B58A42] to-transparent" />
        </section>

        {/* FOOD COLLECTION SECTION */}
        <section
          id="food-collection"
          className="relative mx-auto max-w-[1440px] px-4 py-14 sm:px-7 sm:py-16 lg:px-12 lg:py-20"
        >
          {/* Section Heading */}
          <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-[2px] w-7 bg-[#B58A42]" />
                <span className="text-[9px] font-extrabold uppercase tracking-[0.25em] text-[#947039]">
                  Curated For You
                </span>
              </div>

              <h2 className="font-serif text-3xl font-bold tracking-tight text-[#24382E] sm:text-4xl lg:text-5xl">
                Explore Our
                <span className="ml-2 font-medium italic text-[#174C3A]">
                  Collection
                </span>
              </h2>

              <p className="mt-3 max-w-lg text-xs leading-7 text-[#7B877E] sm:text-sm">
                Discover exceptional flavors, carefully selected and prepared
                with passion.
              </p>
            </div>

            {/* Food Counter */}
            <div className="inline-flex w-fit items-center gap-3 rounded-full border border-[#B58A42]/30 bg-white px-5 py-3 shadow-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#174C3A] font-serif text-sm font-bold text-white">
                {filteredFoods.length}
              </span>

              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#174C3A]">
                  Available Dishes
                </p>
                <p className="text-[9px] text-[#9AA198]">
                  {activeSearch ? "Search Results" : "Our Food Collection"}
                </p>
              </div>
            </div>
          </div>

          {/* Search Result Information */}
          {activeSearch && (
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#B58A42]/20 bg-white/70 px-4 py-3">
              <p className="text-xs text-[#68766C]">
                Results for:
                <span className="ml-1 font-bold text-[#174C3A]">
                  "{activeSearch}"
                </span>
              </p>

              <button
                type="button"
                onClick={clearSearch}
                className="text-[10px] font-bold uppercase tracking-wider text-[#947039] transition hover:text-[#174C3A]"
              >
                Clear Search ✕
              </button>
            </div>
          )}

          {/* Food Grid */}
          {filteredFoods.length > 0 ? (
            <Foods foods={filteredFoods} />
          ) : (
            <div className="rounded-3xl border border-[#B58A42]/20 bg-white px-5 py-16 text-center shadow-sm sm:py-20">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#F5F1E8] text-4xl">
                🍽️
              </div>

              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#947039]">
                {apiItem.length === 0 ? "Food Collection" : "Search Results"}
              </span>

              <h3 className="mt-3 font-serif text-2xl font-bold text-[#24382E] sm:text-3xl">
                {apiItem.length === 0
                  ? "No Foods Available"
                  : "No Dishes Found"}
              </h3>

              <p className="mx-auto mt-4 max-w-sm text-xs leading-7 text-[#829087] sm:text-sm">
                {apiItem.length === 0
                  ? "Our food collection is currently empty. Please check back later."
                  : "We couldn't find a dish matching your search. Try another food name and discover something delicious."}
              </p>

              {apiItem.length > 0 && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="mt-7 rounded-full bg-[#174C3A] px-7 py-3.5 text-[10px] font-bold uppercase tracking-widest text-white transition hover:bg-[#216448]"
                >
                  Explore All Dishes
                </button>
              )}
            </div>
          )}
        </section>

        {/* BRAND FOOTER MESSAGE */}
        <section className="border-t border-[#B58A42]/20 bg-[#EEE9DD] px-5 py-12 text-center sm:py-16">
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#947039]">
            The Art of Good Food
          </p>

          <h2 className="mt-4 font-serif text-2xl font-semibold italic text-[#174C3A] sm:text-3xl">
            Good Food. Beautiful Moments.
          </h2>

          <p className="mt-3 text-[10px] tracking-wider text-[#829087] sm:text-xs">
            ABRAR'S DINE — TASTE, QUALITY & TRADITION
          </p>
        </section>
      </main>
    </>
  );
};

export default AllFood;
