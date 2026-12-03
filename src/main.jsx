import React from "react";
import ReactDOM from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AuthProvider from "./AuthProvider/AuthProvider";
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

// Vercel Backend API
const API_URL = "https://abrars-dine-server.vercel.app";

// Common API response handler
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

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HelmetProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </HelmetProvider>
  </React.StrictMode>,
);
