import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiGlobe,
  FiPackage,
  FiShoppingBag,
  FiTag,
  FiUser,
  FiCoffee,
  FiAward,
} from "react-icons/fi";
import "./Details.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState(false);

  // Fetch Food Details
  useEffect(() => {
    const controller = new AbortController();

    const fetchFood = async () => {
      try {
        setLoading(true);
        setError("");
        setFood(null);
        setImageError(false);

        const response = await fetch(`${API_URL}/allfood/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "This food item could not be found."
              : "Unable to load food details. Please try again.",
          );
        }

        const data = await response.json();

        if (!data || !data._id) {
          throw new Error("Food item not found.");
        }

        setFood(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    if (id) {
      fetchFood();
    } else {
      setError("Invalid food item ID.");
      setLoading(false);
    }

    return () => controller.abort();
  }, [id]);

  // Navigate to Food Purchase Page
  const handlePurchase = () => {
    if (!food?._id) return;

    navigate(`/foodPurchase/${food._id}`);
  };

  // Loading State
  if (loading) {
    return (
      <main className="details-state-page">
        <div className="details-loading-card">
          <div className="details-loader">
            <FiCoffee />
          </div>

          <h2>Preparing Your Experience</h2>

          <p>We're bringing something delicious to your table...</p>

          <div className="details-loading-line">
            <span></span>
          </div>
        </div>
      </main>
    );
  }

  // Error State
  if (error || !food) {
    return (
      <main className="details-state-page px-4">
        <div className="details-error-card">
          <div className="details-error-icon">
            <FiCoffee />
          </div>

          <span className="details-eyebrow">ABRAR'S DINE</span>

          <h2>Food Not Found</h2>

          <p>
            {error || "Sorry, this delicious item is currently unavailable."}
          </p>

          <Link to="/AllFood" className="details-primary-link">
            <FiArrowLeft />
            Explore Our Menu
          </Link>
        </div>
      </main>
    );
  }

  const hasQuantity =
    food.quantity !== undefined &&
    food.quantity !== null &&
    food.quantity !== "";

  const availableQuantity = Number(food.quantity);
  const isOutOfStock =
    hasQuantity && Number.isFinite(availableQuantity) && availableQuantity <= 0;

  const formattedPrice = Number(food.price || 0).toLocaleString("en-BD");

  return (
    <>
      <Helmet>
        <title>{food.name} | Abrar's Dine - Food Details</title>

        <meta
          name="description"
          content={food.description || `Discover ${food.name} at Abrar's Dine.`}
        />
      </Helmet>

      <main className="details-page">
        {/* DECORATIVE BACKGROUND */}
        <div className="details-decoration details-decoration-one"></div>
        <div className="details-decoration details-decoration-two"></div>

        <div className="details-container">
          {/* BREADCRUMB */}
          <nav className="details-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/AllFood">Our Menu</Link>
            <span>/</span>
            <span className="breadcrumb-current">{food.name}</span>
          </nav>

          {/* BACK LINK */}
          <Link to="/AllFood" className="details-back-link">
            <FiArrowLeft />
            Back to Our Collection
          </Link>

          {/* MAIN SHOWCASE */}
          <section className="details-showcase">
            {/* LEFT: FOOD IMAGE */}
            <div className="details-image-section">
              {!imageError && food.image ? (
                <img
                  src={food.image}
                  alt={food.name}
                  className="details-food-image"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="details-image-fallback">
                  <FiCoffee />
                  <p>Image Unavailable</p>
                </div>
              )}

              <div className="details-image-overlay"></div>

              <div className="details-image-badge">
                <span className="badge-dot"></span>
                Signature Selection
              </div>

              <div className="details-image-content">
                <span className="image-caption">A TASTE WORTH REMEMBERING</span>

                <h2>{food.name}</h2>

                <div className="image-gold-line"></div>

                <p>Crafted with passion. Served with excellence.</p>
              </div>

              <div className="image-corner-decoration"></div>
            </div>

            {/* RIGHT: FOOD INFORMATION */}
            <div className="details-information">
              <div className="details-section-label">
                <span></span>
                DISCOVER THE EXPERIENCE
              </div>

              <div className="details-title-area">
                <span className="details-category">
                  <FiTag />
                  {food.category || "Special Selection"}
                </span>

                <h1>{food.name}</h1>

                <p>
                  {food.description ||
                    "A delicious selection prepared with care and attention to flavor."}
                </p>
              </div>

              <div className="details-gold-divider">
                <span></span>
                <i></i>
                <span></span>
              </div>

              {/* FOOD FEATURES */}
              <div className="details-features">
                <div className="details-feature-card">
                  <div className="feature-icon">
                    <FiGlobe />
                  </div>

                  <div>
                    <span>FOOD ORIGIN</span>
                    <h3>{food.origin || "Not specified"}</h3>
                  </div>
                </div>

                <div className="details-feature-card">
                  <div className="feature-icon">
                    <FiPackage />
                  </div>

                  <div>
                    <span>QUANTITY</span>
                    <h3>{hasQuantity ? food.quantity : "Not specified"}</h3>
                  </div>
                </div>

                <div className="details-feature-card full-feature">
                  <div className="feature-icon">
                    <FiUser />
                  </div>

                  <div>
                    <span>PREPARED BY</span>
                    <h3>{food.chef || "Abrar's Dine Kitchen"}</h3>
                  </div>
                </div>
              </div>

              {/* PRICE */}
              <div className="details-price-section">
                <div>
                  <span className="price-caption">EXPERIENCE THIS DELIGHT</span>

                  <div className="details-price">
                    <span className="currency-symbol">৳</span>
                    {formattedPrice}
                    <small>/ Item</small>
                  </div>
                </div>

                <div className="premium-quality-badge">
                  <FiAward />
                  Premium Quality
                </div>
              </div>

              {/* STOCK STATUS */}
              {isOutOfStock && (
                <p className="mb-4 font-semibold text-red-600">
                  Currently Out of Stock
                </p>
              )}

              {/* PURCHASE BUTTON */}
              <button
                type="button"
                onClick={handlePurchase}
                disabled={isOutOfStock}
                className="details-order-button disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiShoppingBag />
                {isOutOfStock ? "Out of Stock" : "Purchase This Delight"}

                <span className="order-arrow">
                  <FiArrowRight />
                </span>
              </button>

              {/* TRUST MESSAGE */}
              <div className="details-trust-message">
                <FiCheckCircle />
                <span>A memorable dining experience awaits you.</span>
              </div>

              {/* BRAND SIGNATURE */}
              <div className="details-brand-signature">
                <span>Abrar's Dine</span>

                <p>
                  TASTE <i>•</i> QUALITY <i>•</i> TRADITION
                </p>
              </div>
            </div>
          </section>

          {/* BOTTOM MESSAGE */}
          <div className="details-bottom-message">
            <span></span>
            <p>Every dish tells a story. Every bite creates a memory.</p>
            <span></span>
          </div>
        </div>
      </main>
    </>
  );
};

export default Details;
