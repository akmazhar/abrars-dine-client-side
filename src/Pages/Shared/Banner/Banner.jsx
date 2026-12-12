import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiShoppingBag,
  FiStar,
  FiClock,
  FiCheckCircle,
  FiCoffee,
  FiTag,
} from "react-icons/fi";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1400&q=90",
    label: "FRESH & HEALTHY",
    title: "Fresh Garden Bowl",
    description: "A colourful combination of fresh ingredients.",
    dish: "Fresh Vegetable Selection",
  },
  {
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1400&q=90",
    label: "CHEF'S SELECTION",
    title: "A Taste of Freshness",
    description: "Delicious flavours for every occasion.",
    dish: "Healthy Gourmet Salad",
  },
  {
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1400&q=90",
    label: "GLOBAL FLAVOURS",
    title: "Delicious Italian Pasta",
    description: "Discover the joy of international cuisine.",
    dish: "Italian Style Pasta",
  },
  {
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1400&q=90",
    label: "MADE TO DELIGHT",
    title: "Gourmet Pizza",
    description: "A delicious choice for your special moments.",
    dish: "Freshly Prepared Pizza",
  },
];

const Banner = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [paused, setPaused] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [paused]);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchText.trim();

    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    } else {
      navigate("/allFood");
    }
  };

  const currentSlide = slides[activeSlide];

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#FFF9F2] px-4 py-10 sm:px-6 md:py-14 lg:px-8 lg:py-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false);
        }
      }}
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-orange-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-96 w-96 rounded-full bg-green-100/50 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-14">
        {/* LEFT CONTENT */}
        <div className="relative z-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-orange-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Welcome to Abrar's Dine
          </div>

          <h1 className="font-sans text-4xl font-extrabold leading-[1.08] tracking-tight text-[#171713] sm:text-5xl md:text-6xl xl:text-[66px]">
            Explore Our
            <span className="mt-1 block font-serif font-bold italic text-[#E76F3C]">
              Delicious Foods
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-[#68665F] sm:text-lg sm:leading-8">
            Freshly prepared meals, delightful flavours and a wonderful
            collection of food. Explore our menu and discover something
            delicious for every occasion.
          </p>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="mt-8 flex w-full max-w-xl items-center gap-2 rounded-2xl border border-white bg-white p-2 shadow-[0_8px_30px_rgba(40,30,10,0.08)] transition focus-within:ring-2 focus-within:ring-orange-200"
          >
            <FiSearch className="ml-3 shrink-0 text-xl text-[#D66B45]" />

            <input
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search your favourite food..."
              aria-label="Search food"
              className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 sm:text-base"
            />

            <button
              type="submit"
              className="shrink-0 rounded-xl bg-gradient-to-r from-[#E85D3F] to-[#F2A126] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:px-7"
            >
              Find Food
            </button>
          </form>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/allFood"
              className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#171713] px-7 py-4 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#33332D]"
            >
              <FiCoffee className="text-lg text-orange-400" />
              Explore Menu
              <FiArrowRight />
            </Link>

            <Link
              to="/allFood"
              className="inline-flex items-center justify-center gap-3 rounded-2xl border border-orange-100 bg-white px-7 py-4 text-sm font-bold text-[#25241F] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-md"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <FiTag />
              </span>
              Today's Food Selection
            </Link>
          </div>

          {/* Highlights */}
          <div className="mt-9 grid max-w-xl grid-cols-3 gap-3 border-t border-[#E9E1D5] pt-7 sm:gap-6">
            <div>
              <p className="font-serif text-2xl font-bold text-[#24231E] sm:text-3xl">
                Fresh
              </p>
              <p className="mt-1 text-xs text-[#77736B] sm:text-sm">
                Quality Ingredients
              </p>
            </div>

            <div className="border-x border-[#E9E1D5] px-4">
              <p className="font-serif text-2xl font-bold text-[#24231E] sm:text-3xl">
                Tasty
                <span className="ml-1 text-orange-400">★</span>
              </p>
              <p className="mt-1 text-xs text-[#77736B] sm:text-sm">
                Delicious Choices
              </p>
            </div>

            <div>
              <p className="font-serif text-2xl font-bold text-[#18845A] sm:text-3xl">
                Unique
              </p>
              <p className="mt-1 text-xs text-[#77736B] sm:text-sm">
                Memorable Flavours
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT FOOD IMAGE SLIDER */}
        <div className="relative mx-auto w-full max-w-[650px]">
          {/* Main image frame */}
          <div className="relative rounded-[30px] border-[5px] border-white bg-white p-1 shadow-[0_25px_65px_rgba(60,40,20,0.18)] sm:rounded-[38px] sm:p-1.5">
            <div className="relative aspect-[1.18/1] overflow-hidden rounded-[25px] bg-[#E9E1D5] sm:rounded-[31px]">
              {slides.map((slide, index) => (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.dish}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                    activeSlide === index
                      ? "scale-100 opacity-100"
                      : "scale-110 opacity-0"
                  }`}
                />
              ))}

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />

              {/* Top freshness badge */}
              <div className="absolute left-4 top-4 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 px-3 py-2.5 shadow-lg sm:left-5 sm:top-5 sm:px-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <FiCheckCircle size={19} />
                </span>
                <span>
                  <span className="block text-xs font-extrabold text-[#24231E] sm:text-sm">
                    Fresh Food Selection
                  </span>
                  <span className="block text-[10px] text-gray-500 sm:text-xs">
                    Carefully selected dishes
                  </span>
                </span>
              </div>

              {/* Top right badge */}
              <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-[#292821] shadow-lg sm:right-5 sm:top-5 sm:px-4">
                <FiStar className="fill-[#F2A126] text-[#F2A126]" />
                Abrar's Dine
              </div>

              {/* Bottom image information */}
              <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-8 sm:left-7 sm:right-7">
                <span className="inline-flex rounded-full bg-[#E85D3F] px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-white sm:text-xs">
                  {currentSlide.label}
                </span>

                <h2 className="mt-3 max-w-lg font-serif text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
                  {currentSlide.title}
                </h2>

                <p className="mt-2 max-w-md text-xs text-white/90 sm:text-sm">
                  {currentSlide.description}
                </p>
              </div>

              {/* Previous / Next */}
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-lg transition hover:bg-orange-500 hover:text-white sm:left-4 sm:h-11 sm:w-11"
              >
                <FiChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-lg transition hover:bg-orange-500 hover:text-white sm:right-4 sm:h-11 sm:w-11"
              >
                <FiChevronRight size={22} />
              </button>
            </div>
          </div>

          {/* Floating food card */}
          <div className="absolute -bottom-7 left-2 z-20 flex max-w-[270px] items-center gap-3 rounded-2xl border border-white bg-white p-3 shadow-[0_12px_35px_rgba(30,25,15,0.16)] sm:-left-6 sm:bottom-[-30px] sm:gap-4 sm:p-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-orange-50 text-orange-500 sm:h-16 sm:w-16">
              <FiShoppingBag size={27} />
            </div>

            <div className="min-w-0">
              <div className="mb-1 flex gap-0.5 text-xs text-[#F2A126]">
                <FiStar className="fill-current" />
                <FiStar className="fill-current" />
                <FiStar className="fill-current" />
                <FiStar className="fill-current" />
                <FiStar className="fill-current" />
              </div>

              <p className="truncate text-sm font-extrabold text-[#24231E]">
                Explore Our Menu
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Discover delicious dishes
              </p>
            </div>
          </div>

          {/* Floating menu button */}
          <Link
            to="/allFood"
            className="absolute -bottom-5 right-2 z-20 inline-flex items-center gap-2 rounded-full border-2 border-white bg-white px-4 py-3 text-xs font-extrabold text-[#25241F] shadow-xl transition hover:bg-orange-500 hover:text-white sm:-bottom-6 sm:right-5 sm:px-5 sm:py-3.5 sm:text-sm"
          >
            View Menu
            <FiArrowRight />
          </Link>

          {/* Slide indicators */}
          <div className="mt-12 flex items-center justify-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-9 bg-[#E76F3C]"
                    : "w-2 bg-orange-200 hover:bg-orange-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
