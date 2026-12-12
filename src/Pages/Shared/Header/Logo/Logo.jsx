import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link
      to="/"
      aria-label="Abrar's Dine - Go to homepage"
      className="group inline-flex shrink-0 items-center gap-3 rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:ring-offset-4"
    >
      <img
        src="https://i.ibb.co/HhzCWjS/kiii.png"
        alt="Abrar's Dine Logo"
        className="h-12 w-auto max-w-[190px] object-contain transition-transform duration-300 group-hover:scale-105 sm:h-14"
        loading="eager"
        fetchPriority="high"
      />
    </Link>
  );
};

export default Logo;
