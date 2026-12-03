import { Outlet } from "react-router-dom";

import Navbar from "../Pages/Shared/Header/Navbar/Navbar";
import Footer from "../Pages/Shared/Footer/Footer";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F1E8]">
      {/* Website Header */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Website Footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;
