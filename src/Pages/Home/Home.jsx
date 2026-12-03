import { Helmet } from "react-helmet-async";
import Service from "../Service/Service";
import Banner from "../Shared/Banner/Banner";
import Ratio from "../TwoParts/Ratio";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Abrar's Dine | Home</title>
        <meta
          name="description"
          content="Welcome to Abrar's Dine. Explore delicious food and our restaurant services."
        />
      </Helmet>

      <Banner />
      <Service />
      <Ratio />
    </>
  );
};

export default Home;
