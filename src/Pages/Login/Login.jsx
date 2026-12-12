import { useContext, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase/firebase.config";
import { FcGoogle } from "react-icons/fc";
import {
  FiCoffee,
  FiLock,
  FiMail,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiShield,
  FiCheckCircle,
  FiLoader,
} from "react-icons/fi";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";

const Login = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();
  const emailRef = useRef(null);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const getFirebaseErrorMessage = (error) => {
    const messages = {
      "auth/invalid-credential": "Invalid email or password. Please try again.",
      "auth/user-not-found": "No account found with this email address.",
      "auth/wrong-password": "Incorrect password. Please try again.",
      "auth/too-many-requests": "Too many attempts. Please try again later.",
      "auth/network-request-failed":
        "Network error. Please check your internet connection.",
      "auth/invalid-email": "Please enter a valid email address.",
      "auth/user-disabled": "This account has been disabled.",
      "auth/popup-closed-by-user": "Google sign-in was cancelled.",
      "auth/popup-blocked": "Your browser blocked the Google sign-in popup.",
      "auth/operation-not-allowed":
        "This sign-in method is not enabled in Firebase.",
    };

    return messages[error?.code] || "Something went wrong. Please try again.";
  };

  // Email and Password Login
  const handleLogin = async (e) => {
    e.preventDefault();

    const email = emailRef.current?.value.trim();
    const password = e.currentTarget.password.value;

    if (!email || !password) {
      setLoginError("Please enter your email and password.");
      return;
    }

    if (!signInUser) {
      setLoginError("Email login is currently unavailable.");
      return;
    }

    setLoading(true);
    setLoginError("");

    try {
      await signInUser(email, password);

      await Swal.fire({
        icon: "success",
        title: "Welcome Back!",
        text: "You have successfully logged in.",
        confirmButtonColor: "#174C3A",
        timer: 1800,
        timerProgressBar: true,
        showConfirmButton: false,
      });

      navigate("/", { replace: true });
    } catch (error) {
      console.error("Email Login Error:", error);

      const message = getFirebaseErrorMessage(error);
      setLoginError(message);

      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: message,
        confirmButtonColor: "#174C3A",
      });
    } finally {
      setLoading(false);
    }
  };

  // Forgot Password
  const handleForgetPassword = async () => {
    const email = emailRef.current?.value.trim();

    if (!email) {
      await Swal.fire({
        icon: "info",
        title: "Email Required",
        text: "Please enter your registered email address first.",
        confirmButtonColor: "#174C3A",
      });

      emailRef.current?.focus();
      return;
    }

    setResetLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);

      await Swal.fire({
        icon: "success",
        title: "Reset Email Sent!",
        text: "Please check your inbox for the password reset link.",
        confirmButtonColor: "#174C3A",
      });
    } catch (error) {
      console.error("Password Reset Error:", error);

      await Swal.fire({
        icon: "error",
        title: "Unable to Send Email",
        text: getFirebaseErrorMessage(error),
        confirmButtonColor: "#174C3A",
      });
    } finally {
      setResetLoading(false);
    }
  };

  // Google Sign-in
  const handleGoogleSignIn = async () => {
    if (!signInWithGoogle) {
      Swal.fire({
        icon: "error",
        title: "Google Login Unavailable",
        text: "Google authentication is not configured correctly.",
        confirmButtonColor: "#174C3A",
      });

      return;
    }

    setGoogleLoading(true);
    setLoginError("");

    try {
      await signInWithGoogle();

      await Swal.fire({
        icon: "success",
        title: "Welcome!",
        text: "Google sign-in successful.",
        confirmButtonColor: "#174C3A",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/", { replace: true });
    } catch (error) {
      console.error("Google Login Error:", error);

      const message = getFirebaseErrorMessage(error);
      setLoginError(message);

      Swal.fire({
        icon: "error",
        title: "Google Sign-in Failed",
        text: message,
        confirmButtonColor: "#174C3A",
      });
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F5F1E8] px-4 py-10 sm:px-6 lg:px-8">
      <Helmet>
        <title>Abrar's Dine | Login</title>
        <meta
          name="description"
          content="Sign in to Abrar's Dine and enjoy a delightful dining experience."
        />
      </Helmet>

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#D4A853]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#174C3A]/10 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-6xl overflow-hidden rounded-[30px] border border-[#E8E0D1] bg-white shadow-[0_25px_80px_rgba(23,76,58,0.12)]">
        <div className="grid min-h-[680px] grid-cols-1 lg:grid-cols-2">
          {/* LEFT: BRAND EXPERIENCE */}
          <section className="relative flex flex-col justify-between overflow-hidden bg-[#10392C] p-7 sm:p-10 lg:p-12">
            <div className="absolute inset-0">
              <img
                src="https://i.ibb.co/gwJzscB/login.jpg"
                alt="Restaurant dining experience"
                className="h-full w-full object-cover opacity-60"
              />

              <div className="absolute inset-0 bg-gradient-to-br from-[#08251C]/95 via-[#10392C]/80 to-[#10392C]/90" />
            </div>

            <div className="relative z-10">
              <Link
                to="/"
                className="inline-flex items-center gap-3"
                aria-label="Abrar's Dine home"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F1D69A] to-[#B58A42] text-[#10392C] shadow-lg">
                  <FiCoffee size={25} />
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-extrabold tracking-wide text-white">
                    Abrar's <span className="text-[#E8C77D]">Dine</span>
                  </h2>

                  <p className="text-[9px] font-semibold uppercase tracking-[3px] text-white/60">
                    Taste Beyond Expectations
                  </p>
                </div>
              </Link>
            </div>

            <div className="relative z-10 my-16 lg:my-0">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8C77D]/30 bg-white/10 px-4 py-2 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#E8C77D]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F1D69A]">
                  Welcome to Abrar's Dine
                </span>
              </div>

              <h1 className="max-w-lg font-serif text-4xl font-black leading-tight text-white sm:text-5xl lg:text-[54px]">
                Good Food.
                <br />
                Great Moments.
                <br />
                <span className="text-[#E8C77D]">Better Together.</span>
              </h1>

              <p className="mt-6 max-w-md text-sm leading-8 text-white/70 sm:text-base">
                Your favourite flavours are just a login away. Sign in and
                discover a wonderful dining experience crafted with care and
                passion.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-6">
                <div className="flex items-center gap-2 text-sm font-medium text-white/85">
                  <FiCheckCircle className="text-[#E8C77D]" />
                  Fresh & Delicious
                </div>

                <div className="flex items-center gap-2 text-sm font-medium text-white/85">
                  <FiCheckCircle className="text-[#E8C77D]" />
                  Made With Passion
                </div>
              </div>
            </div>

            <div className="relative z-10 border-t border-white/15 pt-5">
              <p className="text-xs text-white/50">
                © {new Date().getFullYear()} Abrar's Dine. All rights reserved.
              </p>
            </div>
          </section>

          {/* RIGHT: LOGIN FORM */}
          <section className="flex items-center justify-center bg-white px-6 py-12 sm:px-10 lg:px-14">
            <div className="w-full max-w-md">
              {/* Heading */}
              <div className="mb-9">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF1ED] text-[#174C3A]">
                  <FiLock size={25} />
                </div>

                <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#B58A42]">
                  Secure Member Access
                </p>

                <h2 className="font-serif text-3xl font-black tracking-tight text-[#183D30] sm:text-4xl">
                  Welcome Back!
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#879188]">
                  Sign in to continue your delicious journey with us.
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email */}
                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-2 block text-sm font-bold text-[#344B3E]"
                  >
                    Email Address
                  </label>

                  <div className="group relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#9AA49C] transition group-focus-within:text-[#174C3A]" />

                    <input
                      ref={emailRef}
                      id="login-email"
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      autoComplete="email"
                      required
                      className="w-full rounded-xl border border-[#E5E8E3] bg-[#FAFBF9] py-4 pl-12 pr-4 text-sm text-[#183D30] outline-none transition placeholder:text-[#B2BAB3] focus:border-[#174C3A] focus:bg-white focus:ring-4 focus:ring-[#174C3A]/10"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label
                      htmlFor="login-password"
                      className="text-sm font-bold text-[#344B3E]"
                    >
                      Password
                    </label>

                    <button
                      type="button"
                      onClick={handleForgetPassword}
                      disabled={resetLoading}
                      className="text-xs font-bold text-[#174C3A] transition hover:text-[#B58A42] disabled:opacity-50"
                    >
                      {resetLoading ? "Sending..." : "Forgot Password?"}
                    </button>
                  </div>

                  <div className="group relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#9AA49C] transition group-focus-within:text-[#174C3A]" />

                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      className="w-full rounded-xl border border-[#E5E8E3] bg-[#FAFBF9] py-4 pl-12 pr-12 text-sm text-[#183D30] outline-none transition placeholder:text-[#B2BAB3] focus:border-[#174C3A] focus:bg-white focus:ring-4 focus:ring-[#174C3A]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-[#929B93] transition hover:text-[#174C3A]"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>

                {/* Error */}
                {loginError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-600"
                  >
                    {loginError}
                  </div>
                )}

                {/* Sign In */}
                <button
                  type="submit"
                  disabled={loading || googleLoading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#174C3A] to-[#216448] px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#174C3A]/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#174C3A]/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <FiLoader className="animate-spin text-lg" />
                      Signing In...
                    </>
                  ) : (
                    <>
                      Sign In
                      <FiArrowRight className="text-lg transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>

              {/* Register */}
              <div className="mt-7 text-center">
                <p className="text-sm text-[#879188]">
                  Don't have an account?{" "}
                  <Link
                    to="/register"
                    className="font-extrabold text-[#174C3A] transition hover:text-[#B58A42]"
                  >
                    Create Account
                  </Link>
                </p>
              </div>

              {/* Divider */}
              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-[#E9ECE7]" />

                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#A5AEA6]">
                  Or Continue With
                </span>

                <div className="h-px flex-1 bg-[#E9ECE7]" />
              </div>

              {/* Google Sign-in */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={googleLoading || loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#E5E8E3] bg-white px-5 py-4 text-sm font-bold text-[#344B3E] shadow-sm transition duration-300 hover:border-[#174C3A]/30 hover:bg-[#FAFBF9] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
              >
                {googleLoading ? (
                  <FiLoader className="animate-spin text-lg" />
                ) : (
                  <FcGoogle size={22} />
                )}

                {googleLoading ? "Connecting..." : "Continue with Google"}
              </button>

              {/* Security Note */}
              <div className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-[#F5F8F5] px-4 py-3">
                <FiShield className="shrink-0 text-[#174C3A]" size={16} />

                <p className="text-center text-[11px] font-medium text-[#879188]">
                  Your account information is securely protected.
                </p>
              </div>

              {/* Back Home */}
              <div className="mt-6 text-center">
                <Link
                  to="/"
                  className="text-xs font-bold text-[#9AA49C] transition hover:text-[#174C3A]"
                >
                  ← Back to Home
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Login;
