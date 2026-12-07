import { useContext, useState } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Swal from "sweetalert2";

import {
  FiCalendar,
  FiShoppingBag,
  FiUser,
  FiMail,
  FiArrowLeft,
  FiCheckCircle,
} from "react-icons/fi";

import { AuthContext } from "../../AuthProvider/AuthProvider";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const FALLBACK_IMAGE =
  "https://placehold.co/600x400/F5F1E8/174C3A?text=Abrars+Dine";

const FoodPurchase = () => {
  const food = useLoaderData();
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [buyingDate, setBuyingDate] = useState("");
  const [purchaseQuantity, setPurchaseQuantity] = useState("1");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Local date: YYYY-MM-DD
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];

  // Authentication loading
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F1E8]">
        <span className="loading loading-spinner loading-lg text-[#174C3A]" />
      </div>
    );
  }

  // Food validation
  if (!food || !food._id) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold text-[#174C3A]">Food Not Found</h2>

        <p className="mt-2 text-gray-600">
          The selected food item could not be found.
        </p>

        <button
          type="button"
          onClick={() => navigate("/allFood")}
          className="mt-5 rounded-xl bg-[#174C3A] px-6 py-3 font-semibold text-white transition hover:bg-[#10392C]"
        >
          Browse Foods
        </button>
      </div>
    );
  }

  const { _id, name, price, image, category, origin, quantity } = food;

  // ========================================
  // PRICE VALIDATION
  // ========================================

  const numericPrice =
    price !== undefined &&
    price !== null &&
    price !== "" &&
    Number.isFinite(Number(price)) &&
    Number(price) >= 0
      ? Number(price)
      : null;

  const formattedPrice =
    numericPrice !== null ? numericPrice.toLocaleString("en-BD") : "N/A";

  // ========================================
  // STOCK VALIDATION
  // ========================================

  const rawQuantity = quantity;

  const parsedStock = Number(rawQuantity);

  // Numeric stock values are supported:
  // 10, "10", 0, "0"
  // Missing or text-based values mean stock is not tracked.
  const hasStockLimit =
    rawQuantity !== undefined &&
    rawQuantity !== null &&
    String(rawQuantity).trim() !== "" &&
    Number.isSafeInteger(parsedStock) &&
    parsedStock >= 0;

  const availableQuantity = hasStockLimit ? parsedStock : null;

  const isOutOfStock = hasStockLimit && availableQuantity === 0;

  // ========================================
  // PURCHASE QUANTITY
  // ========================================

  const selectedQuantity = Number(purchaseQuantity);

  const validSelectedQuantity =
    Number.isSafeInteger(selectedQuantity) && selectedQuantity >= 1;

  const totalAmount =
    numericPrice !== null && validSelectedQuantity
      ? numericPrice * selectedQuantity
      : 0;

  const formattedTotal = totalAmount.toLocaleString("en-BD");

  // ========================================
  // SAFE HTML TEXT
  // ========================================

  const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (char) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };

      return entities[char];
    });

  // ========================================
  // PURCHASE HANDLER
  // ========================================

  const handlePurchase = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    // Authentication check
    if (!user) {
      await Swal.fire({
        title: "Login Required",
        text: "Please log in before purchasing this food.",
        icon: "warning",
        confirmButtonColor: "#174C3A",
      });

      navigate("/login", {
        state: {
          from: {
            pathname: window.location.pathname,
          },
        },
      });

      return;
    }

    // Price check
    if (numericPrice === null) {
      await Swal.fire({
        title: "Invalid Price",
        text: "The food price is currently unavailable. Please contact support.",
        icon: "error",
        confirmButtonColor: "#174C3A",
      });

      return;
    }

    // Stock check
    if (isOutOfStock) {
      await Swal.fire({
        title: "Out of Stock",
        text: "Sorry, this food item is currently unavailable.",
        icon: "warning",
        confirmButtonColor: "#174C3A",
      });

      return;
    }

    // Date check
    if (!buyingDate) {
      await Swal.fire({
        title: "Select a Date",
        text: "Please select your preferred buying date.",
        icon: "info",
        confirmButtonColor: "#174C3A",
      });

      return;
    }

    if (buyingDate < today) {
      await Swal.fire({
        title: "Invalid Date",
        text: "Please select today or a future date.",
        icon: "warning",
        confirmButtonColor: "#174C3A",
      });

      return;
    }

    // Quantity check
    if (!validSelectedQuantity) {
      await Swal.fire({
        title: "Invalid Quantity",
        text: "Please enter a valid whole number greater than zero.",
        icon: "warning",
        confirmButtonColor: "#174C3A",
      });

      return;
    }

    // Available stock check
    if (hasStockLimit && selectedQuantity > availableQuantity) {
      await Swal.fire({
        title: "Insufficient Stock",
        text: `Only ${availableQuantity} items are currently available.`,
        icon: "warning",
        confirmButtonColor: "#174C3A",
      });

      return;
    }

    // Email check
    if (!user.email) {
      await Swal.fire({
        title: "Email Unavailable",
        text: "Your account email could not be found. Please log in again.",
        icon: "warning",
        confirmButtonColor: "#174C3A",
      });

      return;
    }

    try {
      setIsSubmitting(true);

      // Firebase ID token
      if (typeof user.getIdToken !== "function") {
        throw new Error(
          "Authentication verification is unavailable. Please log in again.",
        );
      }

      const idToken = await user.getIdToken();

      // Order information
      const orderData = {
        quantity: selectedQuantity,
        buyingDate,
        buyerName: user.displayName || user.email || "Customer",
        buyerEmail: user.email,
      };

      // API request
      const response = await fetch(`${API_URL}/foodPurchase/${_id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Your purchase could not be completed.",
        );
      }

      // Purchase success
      await Swal.fire({
        title: "Your Purchase is Complete!",
        html: `
          <div style="text-align:center; padding: 8px 0;">
            <p style="font-size:17px; color:#174C3A; font-weight:600;">
              Thank You for Your Order!
            </p>

            <p style="font-size:14px; color:#666; margin-top:10px;">
              ${escapeHTML(name || "Food item")} has been successfully added to your orders.
            </p>

            <p style="font-size:14px; color:#666; margin-top:8px;">
              Quantity: ${selectedQuantity}
            </p>

            <p style="font-size:20px; color:#174C3A; font-weight:700; margin-top:12px;">
              Total: ৳${formattedTotal}
            </p>
          </div>
        `,
        icon: "success",
        confirmButtonText: "Continue Shopping",
        confirmButtonColor: "#174C3A",
        allowOutsideClick: false,
        allowEscapeKey: false,
      });

      // Reset form
      setPurchaseQuantity("1");
      setBuyingDate("");
    } catch (error) {
      console.error("Purchase Error:", error);

      await Swal.fire({
        title: "Purchase Failed!",
        text: error.message || "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonColor: "#174C3A",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ========================================
  // COMPONENT UI
  // ========================================

  return (
    <>
      <Helmet>
        <title>Food Purchase | Abrar's Dine</title>

        <meta
          name="description"
          content="Purchase your favourite food from Abrar's Dine."
        />
      </Helmet>

      <section className="min-h-screen bg-[#F5F1E8] px-4 py-12 md:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-8 inline-flex items-center gap-2 font-semibold text-[#174C3A] transition hover:text-[#B58A42]"
          >
            <FiArrowLeft />
            Back
          </button>

          <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">
            {/* Food Preview */}
            <div className="bg-[#174C3A] p-6 text-white md:p-10">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={image || FALLBACK_IMAGE}
                  alt={name || "Food"}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-72 w-full object-cover md:h-96"
                />
              </div>

              <div className="mt-7">
                <span className="rounded-full bg-[#B58A42] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                  {category || "Featured Food"}
                </span>

                <h1 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
                  {name || "Delicious Food"}
                </h1>

                <p className="mt-3 text-sm text-white/75">
                  Origin: {origin || "Not specified"}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-white/20 pt-6">
                  <div>
                    <p className="text-sm text-white/70">Price per item</p>

                    <p className="mt-1 text-3xl font-bold text-[#E7C98C]">
                      ৳{formattedPrice}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-white/70">Available quantity</p>

                    <p className="mt-1 text-xl font-semibold">
                      {hasStockLimit ? availableQuantity : "Not tracked"}
                    </p>
                  </div>
                </div>

                {isOutOfStock && (
                  <p className="mt-5 rounded-xl bg-red-500/20 px-4 py-3 text-sm font-semibold text-red-100">
                    This item is currently out of stock.
                  </p>
                )}
              </div>
            </div>

            {/* Purchase Form */}
            <div className="p-6 md:p-10 lg:p-12">
              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A42]">
                  Complete Your Order
                </span>

                <h2 className="mt-3 text-3xl font-bold text-[#174C3A]">
                  Food Purchase
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Please review your information and confirm your purchase.
                </p>
              </div>

              <form onSubmit={handlePurchase} className="space-y-5">
                {/* Customer Name */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Customer Name
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5">
                    <FiUser className="text-[#174C3A]" />

                    <input
                      type="text"
                      value={user?.displayName || "Customer"}
                      readOnly
                      className="w-full bg-transparent text-gray-600 outline-none"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5">
                    <FiMail className="text-[#174C3A]" />

                    <input
                      type="email"
                      value={user?.email || ""}
                      readOnly
                      className="w-full bg-transparent text-gray-600 outline-none"
                    />
                  </div>
                </div>

                {/* Purchase Quantity */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Purchase Quantity
                  </label>

                  <input
                    type="number"
                    min="1"
                    max={hasStockLimit ? availableQuantity : undefined}
                    step="1"
                    required
                    disabled={isOutOfStock || isSubmitting}
                    value={purchaseQuantity}
                    onChange={(event) =>
                      setPurchaseQuantity(event.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition focus:border-[#174C3A] focus:ring-2 focus:ring-[#174C3A]/10 disabled:cursor-not-allowed disabled:bg-gray-100"
                  />
                </div>

                {/* Buying Date */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Buying Date
                  </label>

                  <div className="relative">
                    <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#174C3A]" />

                    <input
                      type="date"
                      required
                      min={today}
                      value={buyingDate}
                      onChange={(event) => setBuyingDate(event.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 outline-none transition focus:border-[#174C3A] focus:ring-2 focus:ring-[#174C3A]/10"
                    />
                  </div>
                </div>

                {/* Order Summary */}
                <div className="rounded-xl bg-[#F5F1E8] p-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Price per item</span>
                    <span>৳{formattedPrice}</span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
                    <span>Quantity</span>
                    <span>{validSelectedQuantity ? selectedQuantity : 0}</span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#174C3A]/10 pt-4">
                    <span className="font-bold text-[#174C3A]">
                      Total Amount
                    </span>

                    <span className="text-2xl font-bold text-[#174C3A]">
                      ৳{formattedTotal}
                    </span>
                  </div>
                </div>

                {/* Confirm Purchase */}
                <button
                  type="submit"
                  disabled={
                    isSubmitting || isOutOfStock || numericPrice === null
                  }
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#174C3A] px-6 py-4 font-bold text-white shadow-lg transition hover:bg-[#10392C] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <span className="loading loading-spinner loading-sm" />
                      Processing...
                    </>
                  ) : isOutOfStock ? (
                    "Currently Out of Stock"
                  ) : (
                    <>
                      <FiShoppingBag />
                      Confirm Purchase
                      <FiCheckCircle />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FoodPurchase;
