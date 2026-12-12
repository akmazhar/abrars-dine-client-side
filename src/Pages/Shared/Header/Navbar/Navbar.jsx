import { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AuthContext } from "../../../../AuthProvider/AuthProvider";
import Toast from "./../../../Toast/Toast";
import Logo from "../Logo/Logo";

import { TbUserCircle } from "react-icons/tb";
import {
  FiMenu,
  FiX,
  FiChevronDown,
  FiLogOut,
  FiPlus,
  FiShoppingBag,
  FiCoffee,
  FiUser,
  FiUserCheck,
  FiCalendar,
  FiClock,
} from "react-icons/fi";

/* Bangladesh Standard Time Clock */
const BangladeshClock = ({ mobile = false }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const date = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(now);

  const time = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka",
  }).format(now);

  return (
    <div
      className={
        mobile
          ? "w-full rounded-xl border border-white/10 bg-white/5 p-4 text-center"
          : "hidden 2xl:flex flex-col justify-center border-l border-white/15 pl-4 leading-tight"
      }
    >
      <span className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[2px] text-[#e8c77d]">
        <FiCalendar />
        Today
      </span>

      <span className="whitespace-nowrap text-xs font-semibold text-white">
        {date}
      </span>

      <span className="mt-1 flex items-center gap-1.5 whitespace-nowrap text-xs font-bold tabular-nums text-[#e8c77d]">
        <FiClock />
        {time}
        <span className="text-[9px]">BDT</span>
      </span>

      {mobile && (
        <p className="mt-1 text-[10px] text-white/50">
          Bangladesh Standard Time (UTC+6)
        </p>
      )}
    </div>
  );
};

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const location = useLocation();

  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const profileRef = useRef(null);

  const userName =
    user?.displayName || user?.email?.split("@")[0] || "Food Lover";

  const userPhoto = user?.photoURL;

  /* Close profile dropdown on outside click */
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  /* Close menus with Escape and on resize */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /* Close menus after route changes */
  useEffect(() => {
    setProfileOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  /* Scroll to six Featured Items */
  const handleMenuScroll = () => {
    setProfileOpen(false);
    setMobileMenuOpen(false);

    if (location.pathname === "/") {
      const featuredMenu = document.getElementById("featured-menu");

      if (featuredMenu) {
        featuredMenu.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        console.warn(
          'Featured section not found. Add id="featured-menu" to Service.jsx.',
        );
      }
    } else {
      window.location.assign("/#featured-menu");
    }
  };

  /* Logout */
  const handleLogout = async () => {
    try {
      await logOut();
      setProfileOpen(false);
      setMobileMenuOpen(false);
      Toast.success("Successfully logged out!");
    } catch (error) {
      console.error("Logout error:", error);
      Toast.error("Logout failed. Please try again.");
    }
  };

  /* Desktop navigation style */
  const navLinkClass = ({ isActive }) =>
    `relative whitespace-nowrap py-2 text-[13px] font-semibold transition-all duration-300 ${
      isActive ? "text-[#e8c77d]" : "text-white/90 hover:text-[#e8c77d]"
    }`;

  /* Account links */
  const accountLinks = [
    {
      to: "/userProfile",
      label: "My Profile",
      icon: <FiUser />,
    },
    {
      to: "/myAddedFood",
      label: "My Added Food Items",
      icon: <FiCoffee />,
    },
    {
      to: "/addFood",
      label: "Add a Food Item",
      icon: <FiPlus />,
    },
    {
      to: "/myOrder",
      label: "My Ordered Food Items",
      icon: <FiShoppingBag />,
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#10392c] shadow-lg shadow-black/10">
      <nav className="mx-auto flex min-h-[82px] max-w-[1600px] items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">
        {/* LEFT: LOGO */}
        <div className="flex shrink-0 items-center">
          <Link
            to="/"
            aria-label="Abrar's Dine Home"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Logo />
          </Link>
        </div>

        {/* RIGHT: DESKTOP NAVIGATION */}
        <div className="hidden items-center justify-end gap-5 xl:flex 2xl:gap-6">
          {/* Home */}
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          {/* Menu: Scroll to Featured Items */}
          <button
            type="button"
            onClick={handleMenuScroll}
            className="whitespace-nowrap py-2 text-[13px] font-semibold text-white/90 transition-colors hover:text-[#e8c77d]"
          >
            Menu
          </button>

          {/* All Food Items */}
          <NavLink to="/allFood" className={navLinkClass}>
            All Food Items
          </NavLink>

          {/* Blog */}
          <NavLink to="/blog" className={navLinkClass}>
            Blog
          </NavLink>

          {/* Bangladesh Live Clock */}
          <BangladeshClock />

          {/* Order Now */}
          <Link
            to="/allFood"
            className="whitespace-nowrap rounded-full border border-[#e8c77d] bg-[#e8c77d] px-5 py-2.5 text-xs font-bold text-[#10392c] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white"
          >
            Order Now
          </Link>

          {/* Account Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
              aria-label="Open account menu"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-white transition-all hover:border-[#e8c77d]/60 hover:bg-white/15"
            >
              {userPhoto ? (
                <img
                  src={userPhoto}
                  alt="User"
                  className="h-7 w-7 rounded-full border border-[#e8c77d] object-cover"
                />
              ) : (
                <TbUserCircle className="text-2xl text-[#e8c77d]" />
              )}

              <span className="max-w-[100px] truncate text-xs font-semibold">
                {user ? userName : "Account"}
              </span>

              <FiChevronDown
                className={`transition-transform duration-300 ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-2xl">
                {user ? (
                  <>
                    <div className="border-b border-gray-100 px-4 py-3">
                      <p className="truncate text-sm font-bold text-[#174c3a]">
                        {userName}
                      </p>
                      <p className="mt-1 truncate text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>

                    {accountLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-[#f5f1e8] hover:text-[#174c3a]"
                      >
                        <span className="text-base text-[#b58a42]">
                          {item.icon}
                        </span>
                        {item.label}
                      </Link>
                    ))}

                    <div className="mt-2 border-t border-gray-100 pt-2">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-4 py-3 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                      >
                        <FiLogOut />
                        Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-[#174c3a] transition-colors hover:bg-[#f5f1e8]"
                  >
                    <FiUserCheck className="text-[#b58a42]" />
                    Login to Your Account
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>

        {/* MOBILE / TABLET MENU BUTTON */}
        <div className="flex items-center gap-3 xl:hidden">
          {user && (
            <>
              {userPhoto ? (
                <img
                  src={userPhoto}
                  alt="User"
                  className="h-8 w-8 rounded-full border-2 border-[#e8c77d] object-cover"
                />
              ) : (
                <TbUserCircle className="text-3xl text-[#e8c77d]" />
              )}
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-xl text-white transition-colors hover:bg-white/10"
          >
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {/* MOBILE / TABLET NAVIGATION */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#10392c] transition-all duration-300 xl:hidden ${
          mobileMenuOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="space-y-1 px-5 pb-5 pt-3">
          <NavLink
            to="/"
            end
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-3 text-sm font-semibold ${
                isActive
                  ? "bg-white/10 text-[#e8c77d]"
                  : "text-white hover:bg-white/10 hover:text-[#e8c77d]"
              }`
            }
          >
            Home
          </NavLink>

          <button
            type="button"
            onClick={handleMenuScroll}
            className="block w-full rounded-lg px-4 py-3 text-left text-sm font-semibold text-white transition-colors hover:bg-white/10 hover:text-[#e8c77d]"
          >
            Menu
          </button>

          <NavLink
            to="/allFood"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-3 text-sm font-semibold ${
                isActive
                  ? "bg-white/10 text-[#e8c77d]"
                  : "text-white hover:bg-white/10 hover:text-[#e8c77d]"
              }`
            }
          >
            All Food Items
          </NavLink>

          <NavLink
            to="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-3 text-sm font-semibold ${
                isActive
                  ? "bg-white/10 text-[#e8c77d]"
                  : "text-white hover:bg-white/10 hover:text-[#e8c77d]"
              }`
            }
          >
            Blog
          </NavLink>

          {/* Bangladesh Live Clock */}
          <div className="py-3">
            <BangladeshClock mobile />
          </div>

          {/* Order Now */}
          <Link
            to="/allFood"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-full bg-[#e8c77d] px-5 py-3 text-center text-sm font-bold text-[#10392c] transition-colors hover:bg-white"
          >
            Order Now
          </Link>

          {/* Account Links */}
          {user ? (
            <>
              <div className="mt-3 border-t border-white/10 pt-3">
                <p className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#e8c77d]">
                  My Account
                </p>

                {accountLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-white transition-colors hover:bg-white/10 hover:text-[#e8c77d]"
                  >
                    <span className="text-[#e8c77d]">{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-red-300 transition-colors hover:bg-red-500/10"
              >
                <FiLogOut />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-[#e8c77d]/50 px-4 py-3 text-sm font-semibold text-[#e8c77d] transition-colors hover:bg-white/10"
            >
              <FiUserCheck />
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
