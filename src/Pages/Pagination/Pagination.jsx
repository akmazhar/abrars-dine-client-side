import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

import { FiChevronLeft, FiChevronRight, FiRefreshCw } from "react-icons/fi";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Pagination = () => {
  const loaderData = useLoaderData();

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(9);
  const [data, setData] = useState([]);
  const [totalCount, setTotalCount] = useState(Number(loaderData?.count) || 0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const numberOfPages = Math.ceil(totalCount / itemsPerPage);

  const pages = Array.from({ length: numberOfPages }, (_, index) => index + 1);

  // Fetch paginated food items
  useEffect(() => {
    const controller = new AbortController();

    const fetchFoods = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/allfood?page=${currentPage}&limit=${itemsPerPage}`,
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Failed to load food items.");
        }

        const result = await response.json();

        // Supports paginated API response
        const foods = Array.isArray(result)
          ? result
          : Array.isArray(result.foods)
            ? result.foods
            : Array.isArray(result.data)
              ? result.data
              : [];

        setData(foods);

        if (typeof result.count === "number") {
          setTotalCount(result.count);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Pagination error:", error);
          setError("Unable to load food items. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFoods();

    return () => controller.abort();
  }, [currentPage, itemsPerPage]);

  // Change items per page
  const handleItemsPerPage = (event) => {
    const value = Number(event.target.value);

    if (!Number.isInteger(value) || value < 1) return;

    setItemsPerPage(value);
    setCurrentPage(1);
  };

  // Previous page
  const handlePrevPage = () => {
    setCurrentPage((previous) => Math.max(1, previous - 1));
  };

  // Next page
  const handleNextPage = () => {
    setCurrentPage((previous) => Math.min(numberOfPages, previous + 1));
  };

  // Retry
  const handleRetry = () => {
    setCurrentPage((previous) => previous);
    setError("");
    setLoading(true);
    // Changing the page is not required; reload the current data.
    fetch(`${API_URL}/allfood?page=${currentPage}&limit=${itemsPerPage}`)
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((result) => {
        const foods = Array.isArray(result)
          ? result
          : Array.isArray(result.foods)
            ? result.foods
            : Array.isArray(result.data)
              ? result.data
              : [];

        setData(foods);

        if (typeof result.count === "number") {
          setTotalCount(result.count);
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load food items. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <section className="w-full py-6">
      {/* Pagination Controls */}
      <div className="pagination flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1 || loading}
          aria-label="Previous page"
          className="flex items-center gap-1 rounded-lg border border-[#174C3A] px-4 py-2 text-sm font-semibold text-[#174C3A] transition hover:bg-[#174C3A] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronLeft />
          Prev
        </button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            disabled={loading}
            aria-current={currentPage === page ? "page" : undefined}
            className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
              currentPage === page
                ? "border-[#174C3A] bg-[#174C3A] text-white"
                : "border-[#174C3A] bg-white text-[#174C3A] hover:bg-[#174C3A] hover:text-white"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={handleNextPage}
          disabled={
            currentPage >= numberOfPages || numberOfPages === 0 || loading
          }
          aria-label="Next page"
          className="flex items-center gap-1 rounded-lg border border-[#174C3A] px-4 py-2 text-sm font-semibold text-[#174C3A] transition hover:bg-[#174C3A] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <FiChevronRight />
        </button>

        {/* Items Per Page */}
        <select
          value={itemsPerPage}
          onChange={handleItemsPerPage}
          aria-label="Items per page"
          className="rounded-lg border border-[#174C3A] bg-white px-3 py-2 text-sm font-medium text-[#174C3A] outline-none focus:ring-2 focus:ring-[#B58A42]"
        >
          <option value={5}>5 per page</option>
          <option value={9}>9 per page</option>
          <option value={10}>10 per page</option>
          <option value={15}>15 per page</option>
        </select>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center gap-3 py-8 text-[#174C3A]">
          <span className="loading loading-spinner loading-md"></span>
          <span className="text-sm font-medium">Loading food items...</span>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="py-8 text-center">
          <p className="mb-3 text-sm text-red-600">{error}</p>

          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-2 rounded-lg bg-[#174C3A] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#10392C]"
          >
            <FiRefreshCw />
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && data.length === 0 && (
        <p className="py-8 text-center text-sm text-gray-500">
          No food items found.
        </p>
      )}

      {/* Results Information */}
      {!loading && !error && data.length > 0 && (
        <p className="mt-5 text-center text-sm text-gray-500">
          Showing {data.length} items on page {currentPage} of {numberOfPages}.
          Total: {totalCount} items.
        </p>
      )}
    </section>
  );
};

export default Pagination;
