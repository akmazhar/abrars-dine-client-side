import { useEffect, useMemo, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { FiSearch, FiX, FiMapPin, FiTag, FiArrowRight } from "react-icons/fi";

import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const SearchFunctionality = () => {
  const apiItem = useLoaderData();

  const [searchText, setSearchText] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  const foods = Array.isArray(apiItem) ? apiItem : [];

  // Search by Food Name, Category and Origin
  const filteredFoods = useMemo(() => {
    const query = activeSearch.trim().toLowerCase();

    if (!query) return foods;

    return foods.filter((food) => {
      const name = String(food?.name || "").toLowerCase();
      const category = String(food?.category || "").toLowerCase();
      const origin = String(food?.origin || "").toLowerCase();

      return (
        name.includes(query) ||
        category.includes(query) ||
        origin.includes(query)
      );
    });
  }, [foods, activeSearch]);

  // Search Handler
  const handleSearch = (e) => {
    e.preventDefault();
    setActiveSearch(searchText.trim());
  };

  // Clear Search
  const handleClear = () => {
    setSearchText("");
    setActiveSearch("");
  };

  return (
    <>
      <Helmet>
        <title>Search Foods | Abrar's Dine</title>
        <meta
          name="description"
          content="Search delicious food items by name, category and origin at Abrar's Dine."
        />
      </Helmet>

      <main className="min-h-screen bg-[#F5F1E8] px-4 py-12 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {/* HERO SECTION */}
          <section className="relative mb-12 overflow-hidden rounded-[28px] bg-[#174C3A] px-6 py-16 text-center shadow-xl sm:px-12 sm:py-20">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

            <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative z-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#D8B66D]">
                Abrar's Dine
              </p>

              <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                Discover Your
                <span className="block text-[#D8B66D]">Favourite Food</span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                Explore our delicious food collection and find your favourite
                dishes with a simple search.
              </p>

              {/* SEARCH FORM */}
              <form
                onSubmit={handleSearch}
                className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-[#B58A42]" />

                  <input
                    type="search"
                    name="search"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search food name, category or origin..."
                    aria-label="Search food items"
                    className="h-14 w-full rounded-xl border border-white/20 bg-white py-3 pl-14 pr-5 text-sm text-gray-800 outline-none transition focus:ring-4 focus:ring-[#D8B66D]/30"
                  />
                </div>

                <button
                  type="submit"
                  className="flex h-14 items-center justify-center gap-2 rounded-xl bg-[#B58A42] px-8 font-bold text-white transition hover:bg-[#9C7332]"
                >
                  <FiSearch />
                  Search
                </button>
              </form>

              {activeSearch && (
                <button
                  onClick={handleClear}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#E8D5AF] transition hover:text-white"
                >
                  <FiX />
                  Clear Search
                </button>
              )}
            </div>
          </section>

          {/* RESULTS HEADER */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[3px] text-[#B58A42]">
                Food Collection
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-[#10392C] sm:text-3xl">
                {activeSearch ? "Search Results" : "All Available Foods"}
              </h2>
            </div>

            <div className="rounded-xl bg-white px-5 py-3 shadow-sm">
              <span className="text-sm text-gray-500">Found </span>

              <strong className="text-lg text-[#174C3A]">
                {filteredFoods.length}
              </strong>

              <span className="text-sm text-gray-500"> Items</span>
            </div>
          </div>

          {/* ACTIVE SEARCH */}
          {activeSearch && (
            <p className="mb-6 text-sm text-gray-600">
              Showing results for:{" "}
              <strong className="text-[#174C3A]">"{activeSearch}"</strong>
            </p>
          )}

          {/* FOOD RESULTS */}
          {filteredFoods.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredFoods.map((food, index) => (
                <article
                  key={food._id || index}
                  className="group overflow-hidden rounded-2xl border border-[#e8e1d4] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* FOOD IMAGE */}
                  <div className="relative h-60 overflow-hidden bg-gray-100">
                    <img
                      src={
                        food.image ||
                        "https://placehold.co/600x400/F5F1E8/174C3A?text=Abrars+Dine"
                      }
                      alt={food.name || "Food item"}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://placehold.co/600x400/F5F1E8/174C3A?text=Abrars+Dine";
                      }}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    <span className="absolute right-4 top-4 rounded-full bg-[#174C3A] px-4 py-2 text-xs font-bold text-white shadow-lg">
                      {food.category || "Food"}
                    </span>
                  </div>

                  {/* FOOD DETAILS */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#10392C]">
                      {food.name || "Food Item"}
                    </h3>

                    <div className="mt-4 space-y-3 text-sm text-gray-600">
                      <p className="flex items-center gap-2">
                        <FiTag className="text-[#B58A42]" />
                        <span>Category: {food.category || "N/A"}</span>
                      </p>

                      <p className="flex items-center gap-2">
                        <FiMapPin className="text-[#B58A42]" />
                        <span>Origin: {food.origin || "N/A"}</span>
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                      <div>
                        <p className="text-xs text-gray-400">Price</p>

                        <p className="mt-1 text-xl font-extrabold text-[#174C3A]">
                          ৳
                          {food.price !== undefined &&
                          food.price !== null &&
                          food.price !== "" &&
                          Number.isFinite(Number(food.price))
                            ? Number(food.price).toLocaleString("en-BD")
                            : "N/A"}
                        </p>
                      </div>

                      {food._id ? (
                        <Link
                          to={`/details/${food._id}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#174C3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#10392C]"
                        >
                          Details
                          <FiArrowRight />
                        </Link>
                      ) : (
                        <span className="text-xs text-gray-400">
                          Details unavailable
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* EMPTY STATE */
            <div className="rounded-3xl bg-white px-6 py-20 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#F5F1E8]">
                <FiSearch className="text-4xl text-[#B58A42]" />
              </div>

              <h2 className="text-2xl font-bold text-[#10392C]">
                {activeSearch ? "No Foods Found" : "No Foods Available"}
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
                {activeSearch
                  ? "We couldn't find any food matching your search. Try another food name, category or origin."
                  : "There are currently no food items available. Please check again later."}
              </p>

              {activeSearch && (
                <button
                  onClick={handleClear}
                  className="mt-7 rounded-xl bg-[#174C3A] px-7 py-3 font-semibold text-white transition hover:bg-[#10392C]"
                >
                  View All Foods
                </button>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default SearchFunctionality;
