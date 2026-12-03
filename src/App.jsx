import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AllFood from "./Pages/AllFood";
import UpdateFood from "./Pages/UpdateFood/UpdateFood";
import Home from "./Pages/Home/Home";

const API_URL = "https://abrars-dine-server.vercel.app";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },

  // All Food Items
  {
    path: "/allFood",
    element: <AllFood />,
    loader: async () => {
      const response = await fetch(`${API_URL}/allfood`);

      if (!response.ok) {
        throw new Response("Unable to load food collection.", {
          status: response.status,
          statusText: "Food collection loading failed",
        });
      }

      return response.json();
    },
  },

  // Update Food
  {
    path: "/UpdateFood/:id",
    element: <UpdateFood />,
    loader: async ({ params }) => {
      if (!params.id) {
        throw new Response("Food ID is missing.", {
          status: 400,
          statusText: "Invalid Food ID",
        });
      }

      const response = await fetch(
        `${API_URL}/updateFood/${encodeURIComponent(params.id)}`,
      );

      if (!response.ok) {
        throw new Response("Food not found.", {
          status: response.status,
          statusText: "Food loading failed",
        });
      }

      return response.json();
    },
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
