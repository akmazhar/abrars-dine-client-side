import { Helmet } from "react-helmet-async";

import Banner from "../Shared/Banner/Banner";
import Service from "../Service/Service";
import Ratio from "../TwoParts/Ratio";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Abrar's Dine | Home</title>

        <meta
          name="description"
          content="Discover delicious food, explore our featured menu and enjoy a memorable dining experience at Abrar's Dine."
        />

        <meta
          name="keywords"
          content="Abrar's Dine, restaurant, food, featured menu, fresh food, online food ordering"
        />
      </Helmet>

      <main className="min-h-screen w-full overflow-hidden bg-[#F5F1E8]">
        {/* Hero Banner */}
        <section aria-label="Welcome to Abrar's Dine">
          <Banner />
        </section>

        {/* Featured Food Items */}
        <section aria-label="Featured food items">
          <Service />
        </section>

        {/* Restaurant Performance Dashboard */}
        <section aria-label="Restaurant performance overview">
          <Ratio />
        </section>
      </main>
    </>
  );
};

export default Home;
