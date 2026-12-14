import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FoodCard from "../FoodCard/FoodCard";

import {
  FiArrowRight,
  FiRefreshCw,
  FiAlertCircle,
  FiCoffee,
  FiCheckCircle,
} from "react-icons/fi";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Service = () => {
  const [service, setService] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  // Fetch Featured Food Items
  useEffect(() => {
    const controller = new AbortController();

    const fetchFoods = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await fetch(`${API_URL}/sixcard`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch food items: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid food data received");
        }

        if (!controller.signal.aborted) {
          setService(data);
        }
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

  // Loading Skeleton
  const SkeletonCard = () => (
    <div className="overflow-hidden rounded-[26px] border border-orange-100 bg-white p-4 shadow-sm">
      <div className="h-60 animate-pulse rounded-[20px] bg-orange-50 sm:h-64" />

      <div className="px-2 pb-2 pt-5">
        <div className="h-6 w-3/4 animate-pulse rounded-lg bg-orange-100" />
        <div className="mt-4 h-3 w-1/2 animate-pulse rounded bg-orange-50" />
        <div className="mt-5 h-4 w-full animate-pulse rounded bg-orange-50" />
        <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-orange-50" />
        <div className="mt-7 h-12 w-full animate-pulse rounded-xl bg-orange-100" />
      </div>
    </div>
  );

  return (
    <section
      id="featured-menu"
      className="relative overflow-hidden bg-[#FFF9F0] py-16 sm:py-20 lg:py-24"
    >
      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-32 top-32 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* =====================================
            PREMIUM SECTION HEADING
        ===================================== */}

        <div className="mx-auto mb-14 max-w-4xl text-center">
          {/* Eyebrow Label */}

          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#F2D9B5] bg-white/80 px-5 py-2.5 shadow-sm backdrop-blur-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFF0D9] text-[#D97706]">
              <FiCoffee size={15} />
            </span>

            <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#A76519] sm:text-xs">
              Discover Our Collection
            </span>
          </div>

          {/* Main Heading */}

          <h2 className="font-serif text-[36px] font-bold leading-[1.15] tracking-[-0.035em] text-[#211D18] sm:text-5xl md:text-6xl lg:text-[68px]">
            Choose Your
            <span className="font-sans mt-2 block bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#F59E0B] bg-clip-text pb-2 text-transparent">
              Favourite Delights.
            </span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-6 max-w-2xl text-[14px] font-normal leading-[1.9] tracking-[0.01em] text-[#777064] sm:mt-7 sm:text-base sm:leading-8">
            Discover a delightful collection of delicious dishes at{" "}
            <span className="font-semibold text-[#44382B]">Abrar's Dine.</span>{" "}
            Explore our featured selections and find something special for your
            next dining experience.
          </p>

          {/* Decorative Divider */}

          <div className="mx-auto mt-9 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#E9B66F] sm:w-20" />

            <span className="flex h-8 w-8 rotate-45 items-center justify-center rounded-lg border border-[#E9B66F] bg-white shadow-sm">
              <span className="-rotate-45 text-sm text-[#D97706]">✦</span>
            </span>

            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#E9B66F] sm:w-20" />
          </div>
        </div>

        {/* =====================================
            FEATURED COLLECTION HEADER
        ===================================== */}

        <div className="mb-8 flex flex-col gap-5 border-b border-orange-200/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#D97706]">
              Specially Selected
            </p>

            <h3 className="mt-2 font-serif text-2xl font-bold text-[#25231F] sm:text-3xl">
              Featured Food Items
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Explore our delicious selection of featured dishes.
            </p>
          </div>

          {/* Food Counter */}

          <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-orange-100 bg-white px-5 py-3 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#D97706]">
              <FiCoffee size={21} />
            </span>

            <div>
              <p className="text-xl font-extrabold leading-none text-[#25231F]">
                {loading ? "..." : service.length}
              </p>

              <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Available Items
              </p>
            </div>
          </div>
        </div>

        {/* =====================================
            LOADING STATE
        ===================================== */}

        {loading && (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        )}

        {/* =====================================
            ERROR STATE
        ===================================== */}

        {!loading && error && (
          <div className="mx-auto max-w-xl rounded-[28px] border border-red-100 bg-white px-6 py-12 text-center shadow-lg shadow-red-900/5 sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <FiAlertCircle size={30} />
            </div>

            <h3 className="mt-6 font-serif text-2xl font-bold text-[#25231F]">
              Unable to Load Food Items
            </h3>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-500">
              We are having trouble connecting to our restaurant server. Please
              try again in a moment.
            </p>

            <button
              type="button"
              onClick={() => setRetry((prev) => prev + 1)}
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#D97706] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-200 transition duration-300 hover:-translate-y-1 hover:bg-[#B45309] focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2"
            >
              <FiRefreshCw />
              Try Again
            </button>
          </div>
        )}

        {/* =====================================
            EMPTY STATE
        ===================================== */}

        {!loading && !error && service.length === 0 && (
          <div className="rounded-[28px] border border-orange-100 bg-white px-6 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#D97706]">
              <FiCoffee size={30} />
            </div>

            <h3 className="mt-5 font-serif text-2xl font-bold text-[#25231F]">
              No Food Items Available
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
              Our food collection is currently being updated. Please visit us
              again soon.
            </p>
          </div>
        )}

        {/* =====================================
            FEATURED FOOD CARDS
        ===================================== */}

        {!loading && !error && service.length > 0 && (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
            {service.map((item, index) => (
              <div
                key={item?._id || `featured-food-${index}`}
                className="transition duration-300 hover:-translate-y-1"
              >
                <FoodCard service={item} />
              </div>
            ))}
          </div>
        )}

        {/* =====================================
            EXPLORE ALL FOODS BUTTON
        ===================================== */}

        {!loading && !error && (
          <div className="mt-14 flex justify-center">
            <Link
              to="/allFood"
              className="group inline-flex items-center justify-center gap-4 rounded-full bg-[#D97706] px-9 py-4 text-xs font-extrabold uppercase tracking-[0.15em] text-white shadow-lg shadow-orange-200 transition duration-300 hover:-translate-y-1 hover:bg-[#B45309] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 sm:px-12 sm:py-5"
            >
              <span>Explore All Foods</span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition duration-300 group-hover:translate-x-1 group-hover:bg-white group-hover:text-[#D97706]">
                <FiArrowRight size={18} />
              </span>
            </Link>
          </div>
        )}
      </div>

      {/* =====================================
          RESTAURANT VIDEO SECTION
      ===================================== */}

      <div className="mx-auto mt-20 max-w-7xl px-5 sm:px-8 lg:mt-24">
        <div className="group relative overflow-hidden rounded-[28px] bg-[#25231F] shadow-2xl shadow-orange-900/10 sm:rounded-[36px]">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Abrar's Dine restaurant experience"
            className="h-[360px] w-full object-cover transition-transform duration-1000 group-hover:scale-[1.03] sm:h-[440px] lg:h-[540px]"
          >
            <source src="/Intro.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Video Overlay */}

          {/*<div className="absolute inset-0 bg-gradient-to-r from-[#211B15]/95 via-[#25231F]/75 to-[#25231F]/20" /> */}

          {/*  <div className="absolute inset-0 bg-gradient-to-r from-[#211B15]/70 via-[#25231F]/35 to-[#25231F]/5" /> */}

          {/* Decorative Border */}

          <div className="pointer-events-none absolute inset-4 rounded-[22px] border border-white/90 sm:inset-6 sm:rounded-[28px]" />

          {/* Video Content */}

          <div className="absolute inset-0 flex items-center px-8 sm:px-14 lg:px-20">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#F59E0B]" />

                <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-pink-400 sm:text-xs">
                  The Abrar's Dine Experience
                </span>
              </div>

              <h2 className="font-serif text-3xl font-bold leading-tight text-green-800 sm:text-4xl md:text-5xl lg:text-6xl">
                Where Every Meal
                <span className="sm:text-3xl md:text-4xl lg:text-5xl mt-2 block  text-[#291a01]">
                  Becomes a Memory
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-justify leading-7 text-[#5de3e7] sm:text-base sm:leading-8">
                Discover delightful flavours and enjoy a memorable dining
                experience.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/allFood"
                  className="group/button inline-flex items-center gap-4 rounded-full bg-[#F59E0B] px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-[#25231F] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#25231F]"
                >
                  Discover Our Menu
                  <span className="transition-transform duration-300 group-hover/button:translate-x-1">
                    <FiArrowRight size={18} />
                  </span>
                </Link>

                <span className="inline-flex items-center gap-2 text-lg font-semibold text-yellow-500">
                  <FiCheckCircle className="text-orange-400" />
                  Welcome to Abrar's Dine
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
