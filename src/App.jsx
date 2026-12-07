import { createBrowserRouter, RouterProvider } from "react-router-dom";

import MainLayout from "./MainLayout/MainLayout";
import ErrorPage from "./Pages/ErrorPage/ErrorPage";
import Home from "./Pages/Home/Home";
import Register from "./Pages/Register/Register";
import Login from "./Pages/Login/Login";
import Blog from "./Pages/Blog/Blog";
import AllFood from "./Pages/AllFood/AllFood";
import MyOrder from "./Pages/MyOrder/MyOrder";
import UpdateFood from "./Pages/UpdateFood/UpdateFood";
import MyAddedFood from "./Pages/MyAddedFood/MyAddedFood";
import Details from "./Pages/AllFood/Details";
import PrivetRoute from "./Router/PrivetRoute";
import FoodPurchase from "./Pages/FoodPurchase/FoodPurchase";
import AddFood from "./Pages/AddFood/AddFood";
import UserProfile from "./Pages/UserProfile/UserProfile";
import SearchFunctionality from "./Pages/SearchFunctionality/SearchFunctionality";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const fetchData = async (url, errorMessage) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Response(errorMessage, {
      status: response.status,
      statusText: response.statusText,
    });
  }

  return response.json();
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "allFood",
        element: <AllFood />,
        loader: () =>
          fetchData(`${API_URL}/allfood`, "Failed to load food data"),
      },
      {
        path: "search",
        element: <SearchFunctionality />,
        loader: () =>
          fetchData(
            `${API_URL}/allfood`,
            "Failed to load food data for search",
          ),
      },
      {
        path: "blog",
        element: <Blog />,
      },
      {
        path: "myOrder",
        element: (
          <PrivetRoute>
            <MyOrder />
          </PrivetRoute>
        ),
      },
      {
        path: "userProfile",
        element: (
          <PrivetRoute>
            <UserProfile />
          </PrivetRoute>
        ),
      },
      {
        path: "UpdateFood/:id",
        element: (
          <PrivetRoute>
            <UpdateFood />
          </PrivetRoute>
        ),
        loader: ({ params }) =>
          fetchData(
            `${API_URL}/updateFood/${encodeURIComponent(params.id)}`,
            "Failed to load food details",
          ),
      },
      {
        path: "myAddedFood",
        element: (
          <PrivetRoute>
            <MyAddedFood />
          </PrivetRoute>
        ),
      },
      {
        path: "details/:id",
        element: <Details />,
      },
      {
        path: "foodPurchase/:id",
        element: (
          <PrivetRoute>
            <FoodPurchase />
          </PrivetRoute>
        ),
        loader: ({ params }) =>
          fetchData(
            `${API_URL}/foodPurchase/${encodeURIComponent(params.id)}`,
            "Failed to load purchase details",
          ),
      },
      {
        path: "addFood",
        element: (
          <PrivetRoute>
            <AddFood />
          </PrivetRoute>
        ),
      },
    ],
  },
]);

const App = () => {
  return (
    <RouterProvider
      router={router}
      future={{
        v7_startTransition: true,
      }}
    />
  );
};

export default App;
