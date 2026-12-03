import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLoaderData, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FiArrowRight,
  FiCheckCircle,
  FiImage,
  FiMapPin,
  FiTag,
  FiUser,
  FiRefreshCw,
} from "react-icons/fi";
import "./UpdateFood.css";

const API_URL = "https://abrars-dine-server.vercel.app";

const UpdateFood = () => {
  const dish = useLoaderData();
  const navigate = useNavigate();

  const { _id, name, category, origin, price, image } = dish || {};

  const [imageUrl, setImageUrl] = useState(image || "");
  const [imageError, setImageError] = useState(false);
  const [updating, setUpdating] = useState(false);

  const escapeHtml = (value = "") =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#039;",
        })[char],
    );

  const inputClass =
    "w-full rounded-xl border border-[#D9E4D9] bg-[#FAFCF9] px-4 py-3.5 text-sm font-medium text-[#24382E] outline-none transition-all duration-300 placeholder:text-[#A6B2A8] hover:border-[#B58A42] focus:border-[#174C3A] focus:bg-white focus:ring-4 focus:ring-[#174C3A]/10";

  const labelClass =
    "mb-2.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#40594A]";

  const handleUpdateFood = async (event) => {
    event.preventDefault();

    if (!_id) {
      await Swal.fire({
        title: "Food Not Found",
        text: "Unable to identify the food item.",
        icon: "error",
        confirmButtonColor: "#174C3A",
      });
      return;
    }

    const form = event.currentTarget;

    const updatedFood = {
      name: form.elements.name.value.trim(),
      category: form.elements.category.value.trim(),
      origin: form.elements.origin.value.trim(),
      price: form.elements.price.value.trim(),
      image: form.elements.image.value.trim(),
    };

    if (
      !updatedFood.name ||
      !updatedFood.category ||
      !updatedFood.origin ||
      !updatedFood.price ||
      !updatedFood.image
    ) {
      await Swal.fire({
        title: "Incomplete Information",
        text: "Please complete all fields before updating.",
        icon: "warning",
        confirmButtonColor: "#174C3A",
      });
      return;
    }

    if (
      !Number.isFinite(Number(updatedFood.price)) ||
      Number(updatedFood.price) < 0
    ) {
      await Swal.fire({
        title: "Invalid Price",
        text: "Please enter a valid non-negative price.",
        icon: "warning",
        confirmButtonColor: "#174C3A",
      });
      return;
    }

    try {
      setUpdating(true);

      const response = await fetch(
        `${API_URL}/updateFood/${encodeURIComponent(_id)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedFood),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to update food information.");
      }

      if (result.modifiedCount > 0) {
        const safeName = escapeHtml(updatedFood.name);
        const safeCategory = escapeHtml(updatedFood.category);
        const safeOrigin = escapeHtml(updatedFood.origin);
        const safePrice = Number(updatedFood.price).toLocaleString("en-BD");

        const alertResult = await Swal.fire({
          width: 470,
          padding: "28px 24px",
          background: "#FFFEFA",
          color: "#24382E",
          html: `
            <div class="premium-alert-content">

              <div class="premium-alert-icon">
                <svg viewBox="0 0 24 24" width="42" height="42"
                  fill="none" stroke="currentColor"
                  stroke-width="2.5" stroke-linecap="round"
                  stroke-linejoin="round">
                  <path d="M20 6L9 17l-5-5"></path>
                </svg>
              </div>

              <span class="premium-alert-eyebrow">
                ABRAR'S DINE MANAGEMENT
              </span>

              <h2>Successfully Updated!</h2>

              <p class="premium-alert-description">
                Your food information has been updated successfully.
                Your culinary collection is now up to date.
              </p>

              <div class="premium-food-summary">

                <div class="premium-food-summary-row">
                  <span>Food Name</span>
                  <strong>${safeName}</strong>
                </div>

                <div class="premium-food-summary-row">
                  <span>Category</span>
                  <strong>${safeCategory}</strong>
                </div>

                <div class="premium-food-summary-row">
                  <span>Origin</span>
                  <strong>${safeOrigin}</strong>
                </div>

                <div class="premium-food-summary-row">
                  <span>Price</span>
                  <strong>৳ ${safePrice}</strong>
                </div>

              </div>

              <p class="premium-alert-footer">
                Excellence is in every detail.
              </p>

            </div>
          `,
          showCancelButton: true,
          confirmButtonText: "Go to Home →",
          cancelButtonText: "Explore All Foods",
          confirmButtonColor: "#174C3A",
          cancelButtonColor: "#B58A42",
          customClass: {
            popup: "premium-purchase-popup",
            confirmButton: "premium-home-button",
            cancelButton: "premium-food-button",
          },
          buttonsStyling: true,
          allowOutsideClick: false,
          allowEscapeKey: false,
          reverseButtons: true,
        });

        if (alertResult.isConfirmed) {
          navigate("/", { replace: true });
        } else if (alertResult.dismiss === Swal.DismissReason.cancel) {
          navigate("/allFood", { replace: true });
        }
      } else if (result.matchedCount > 0) {
        await Swal.fire({
          title: "No Changes Detected",
          text: "The food information remains unchanged.",
          icon: "info",
          confirmButtonColor: "#174C3A",
          background: "#F5F1E8",
          color: "#24382E",
        });
      } else {
        throw new Error("Food item was not found.");
      }
    } catch (error) {
      console.error("Update Food Error:", error);

      await Swal.fire({
        title: "Update Failed",
        text: error.message || "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonColor: "#174C3A",
        background: "#F5F1E8",
        color: "#24382E",
      });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Abrar's Dine | Update Food</title>
        <meta
          name="description"
          content="Update and manage your food information at Abrar's Dine."
        />
      </Helmet>

      <main className="min-h-screen bg-gradient-to-br from-[#F5F1E8] via-[#F8FAF5] to-[#E7F0E9] pb-16">
        {/* HERO SECTION */}
        <section className="relative min-h-[330px] overflow-hidden bg-[#10392C] sm:min-h-[380px]">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          >
            <source src="/2.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-gradient-to-r from-[#10392C]/95 via-[#10392C]/85 to-[#174C3A]/65" />

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
          <div className="absolute bottom-0 right-20 h-48 w-48 rounded-full bg-[#B58A42]/10 blur-3xl" />

          <div className="relative mx-auto flex min-h-[330px] max-w-7xl items-center px-5 py-14 sm:min-h-[380px] sm:px-8 lg:px-12">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D8B56D]/40 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-[#E8C77D] opacity-50" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-[#E8C77D]" />
                </span>

                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E8C77D] sm:text-xs">
                  Abrar's Dine Management
                </span>
              </div>

              <h1 className="font-serif text-4xl font-bold leading-tight text-[#F5F1E8] sm:text-5xl md:text-6xl">
                Refine Your
                <span className="mt-1 block bg-gradient-to-r from-[#F1D69A] via-[#D4A853] to-[#F8E5B5] bg-clip-text italic text-transparent">
                  Culinary Creation
                </span>
              </h1>

              <div className="my-6 flex items-center gap-2">
                <span className="h-[2px] w-14 bg-[#B58A42]" />
                <span className="h-2 w-2 rotate-45 bg-[#E8C77D]" />
                <span className="h-[2px] w-8 bg-[#B58A42]/50" />
              </div>

              <p className="max-w-lg text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                Update your food collection with care. Refine the details,
                enhance the presentation, and maintain your culinary standards.
              </p>
            </div>
          </div>
        </section>

        {/* UPDATE FORM */}
        <section className="mx-auto -mt-9 max-w-5xl px-4 sm:px-8">
          <div className="relative z-10 overflow-hidden rounded-[26px] border border-[#B58A42]/25 bg-white shadow-[0_25px_70px_rgba(36,56,46,0.12)] sm:rounded-[32px]">
            {/* FORM HEADER */}
            <div className="relative overflow-hidden border-b border-[#B58A42]/20 bg-gradient-to-r from-[#F9F7F0] via-[#FFFFFF] to-[#EAF3EC] px-5 py-7 sm:px-9 sm:py-9">
              <div className="absolute -right-8 -top-14 h-40 w-40 rounded-full bg-[#B58A42]/10 blur-2xl" />

              <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-1.5 w-7 rounded-full bg-[#B58A42]" />

                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#A18A60] sm:text-xs">
                      Food Information
                    </p>
                  </div>

                  <h2 className="font-serif text-2xl font-bold text-[#24382E] sm:text-3xl">
                    Update Food Details
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-[#829087]">
                    Edit the information below to update your food item.
                  </p>
                </div>

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#B58A42]/25 bg-white text-3xl shadow-lg shadow-[#B58A42]/10">
                  🍽️
                </div>
              </div>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleUpdateFood}
              className="space-y-7 p-5 sm:p-9 lg:p-10"
            >
              {/* NAME & CATEGORY */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="food-name" className={labelClass}>
                    <FiTag className="text-[#B58A42]" />
                    Food Name
                  </label>

                  <input
                    id="food-name"
                    type="text"
                    name="name"
                    defaultValue={name}
                    placeholder="Enter food name"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="food-category" className={labelClass}>
                    <FiTag className="text-[#B58A42]" />
                    Food Category
                  </label>

                  <input
                    id="food-category"
                    type="text"
                    name="category"
                    defaultValue={category}
                    placeholder="e.g. Italian, Thai, Bengali"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* PRICE & ORIGIN */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="food-price" className={labelClass}>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF1D6] font-serif text-sm font-bold text-[#A87925]">
                      ৳
                    </span>
                    Price (BDT)
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-[#A18A60]">
                      ৳
                    </span>

                    <input
                      id="food-price"
                      type="number"
                      name="price"
                      min="0"
                      step="0.01"
                      defaultValue={price}
                      placeholder="Enter food price"
                      className={`${inputClass} pl-10`}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="food-origin" className={labelClass}>
                    <FiMapPin className="text-[#B58A42]" />
                    Food Origin
                  </label>

                  <input
                    id="food-origin"
                    type="text"
                    name="origin"
                    defaultValue={origin}
                    placeholder="Enter food origin"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* IMAGE URL */}
              <div>
                <label htmlFor="food-image" className={labelClass}>
                  <FiImage className="text-[#B58A42]" />
                  Food Image URL
                </label>

                <input
                  id="food-image"
                  type="url"
                  name="image"
                  defaultValue={image}
                  placeholder="https://example.com/food-image.jpg"
                  className={inputClass}
                  onChange={(event) => {
                    setImageUrl(event.target.value.trim());
                    setImageError(false);
                  }}
                  required
                />

                <p className="mt-2 text-xs leading-5 text-[#829087]">
                  Provide a valid, publicly accessible image URL.
                </p>
              </div>

              {/* IMAGE PREVIEW */}
              {imageUrl && (
                <div className="overflow-hidden rounded-2xl border border-[#B58A42]/25 bg-gradient-to-br from-[#F5F1E8] to-[#EAF3EC] p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#40594A]">
                        Image Preview
                      </p>

                      <p className="mt-1 text-xs text-[#829087]">
                        Review your updated food image
                      </p>
                    </div>

                    <span className="rounded-full border border-[#174C3A]/10 bg-white px-3 py-1.5 text-[10px] font-bold text-[#174C3A]">
                      Preview
                    </span>
                  </div>

                  {imageError ? (
                    <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-red-300 bg-white/70 px-4 text-center">
                      <FiImage className="text-3xl text-red-400" />

                      <p className="mt-3 text-sm font-bold text-red-600">
                        Image could not be loaded
                      </p>

                      <p className="mt-1 text-xs text-[#829087]">
                        Please check the image URL.
                      </p>
                    </div>
                  ) : (
                    <img
                      src={imageUrl}
                      alt="Food preview"
                      className="h-52 w-full rounded-xl object-cover shadow-md sm:h-72"
                      onError={() => setImageError(true)}
                    />
                  )}
                </div>
              )}

              {/* FORM FOOTER */}
              <div className="h-px bg-gradient-to-r from-transparent via-[#B58A42]/40 to-transparent" />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF3EC] text-[#174C3A]">
                    <FiCheckCircle />
                  </span>

                  <p className="max-w-xs text-xs leading-6 text-[#829087]">
                    Review all information carefully before submitting your
                    changes.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={updating}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#174C3A] via-[#1D6047] to-[#216448] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.13em] text-white shadow-lg shadow-[#174C3A]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#174C3A]/30 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[230px]"
                >
                  {updating ? (
                    <>
                      <FiRefreshCw className="animate-spin text-base" />
                      Updating...
                    </>
                  ) : (
                    <>
                      Update Food Details
                      <FiArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* BOTTOM COLOR STRIP */}
            <div className="h-1.5 bg-gradient-to-r from-[#174C3A] via-[#B58A42] to-[#174C3A]" />
          </div>

          {/* FOOTER */}
          <div className="mt-9 text-center">
            <p className="font-serif text-lg italic text-[#947039] sm:text-xl">
              "Excellence is in every detail."
            </p>

            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#829087]">
              The Abrar's Dine Experience
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default UpdateFood;
