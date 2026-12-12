import { Outlet } from "react-router-dom";

import Navbar from "../Pages/Shared/Header/Navbar/Navbar";
import Footer from "../Pages/Shared/Footer/Footer";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F1E8]">
      {/* Skip Navigation - Accessibility */}
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-md bg-[#E8C77D] px-4 py-3 font-semibold text-[#10392C] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      {/* Global Website Header */}
      <Navbar />

      {/* Dynamic Page Content */}
      <div id="main-content" className="min-h-[60vh] flex-grow" tabIndex="-1">
        <Outlet />
      </div>

      {/* Global Website Footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;
