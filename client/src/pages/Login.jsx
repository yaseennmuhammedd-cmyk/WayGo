import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Home,
  Globe2,
  Users,
  Mountain,
} from "lucide-react";

import heroImage from "../assets/tourist-taking-photos-nature-landscape-using-his-smartphone.jpg";
import waygoIcon from "../assets/waygo-icon.svg";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      general: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    setTimeout(() => {
      try {
        const users = JSON.parse(
          localStorage.getItem("waygoUsers") || "[]"
        );

        const existingUser = users.find(
          (user) =>
            user.email?.toLowerCase() ===
            formData.email.trim().toLowerCase()
        );

        if (!existingUser) {
          setErrors({
            general: "Account not found. Please register first.",
          });

          setLoading(false);
          return;
        }

        if (existingUser.password !== formData.password) {
          setErrors({
            general: "Incorrect password. Please try again.",
          });

          setLoading(false);
          return;
        }

        // Save all registered details without password
        const loggedInUser = {
          ...existingUser,
          password: undefined,
          avatar:
            existingUser.avatar || existingUser.image || "",
          image:
            existingUser.image || existingUser.avatar || "",
          dob: existingUser.dob || "",
          gender: existingUser.gender || "",
          address: existingUser.address || "",
          bio: existingUser.bio || "",
        };

        localStorage.setItem(
          "waygoUser",
          JSON.stringify(loggedInUser)
        );

        localStorage.setItem(
          "waygoRememberMe",
          JSON.stringify(rememberMe)
        );

        window.dispatchEvent(new Event("waygoAuthChanged"));

        setLoading(false);

        navigate("/", { replace: true });
      } catch (error) {
        console.error("Login error:", error);

        setErrors({
          general: "Something went wrong. Please try again.",
        });

        setLoading(false);
      }
    }, 500);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Traveler capturing a beautiful landscape"
        className="fixed inset-0 h-full w-full object-cover"
      />

      {/* Background Overlay */}
      <div className="fixed inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/35 to-slate-950/60" />

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between px-6 py-6 sm:px-10 lg:px-16">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={waygoIcon}
            alt="WAYGO Logo"
            className="h-12 w-12 object-contain"
          />

          <span className="text-3xl font-bold tracking-tight text-white">
            way<span className="text-sky-400">go</span>
          </span>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 rounded-full border border-white/30 bg-slate-950/20 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-sky-400 hover:text-sky-400"
        >
          <Home size={17} />
          <span>Back to Home</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto grid min-h-[calc(100vh-100px)] max-w-[1400px] items-center gap-10 px-6 pb-12 pt-4 lg:grid-cols-2 lg:px-12">
        {/* Left Content */}
        <section className="flex flex-col justify-center text-white">
          <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-sky-300/40 bg-sky-400/15 px-4 py-2 text-sm font-medium text-sky-200 backdrop-blur-md">
            Your journey starts here
          </div>

          <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl xl:text-7xl">
            Explore the World
            <br />
            with <span className="text-sky-400">WAYGO</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-white/85 sm:text-xl">
            Plan trips, meet travel companions and create unforgettable
            memories. Your next adventure is just one step away.
          </p>

          <div className="mt-7 h-1 w-20 rounded-full bg-sky-400" />

          {/* Travel Highlights */}
          <div className="mt-10 flex flex-wrap gap-8 sm:gap-12">
            {[
              {
                icon: Globe2,
                title: "Discover",
                subtitle: "New Places",
              },
              {
                icon: Users,
                title: "Travel",
                subtitle: "Together",
              },
              {
                icon: Mountain,
                title: "Create",
                subtitle: "Memories",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center text-center"
                >
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-sky-400/50 bg-slate-950/50 text-sky-400 shadow-lg backdrop-blur-md">
                    <Icon size={25} />
                  </div>

                  <p className="font-semibold text-white">
                    {item.title}
                  </p>

                  <p className="text-sm text-white/75">
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Login Card */}
        <section className="flex items-center justify-center lg:justify-end">
          <div className="w-full max-w-[510px] rounded-[30px] border border-white/30 bg-slate-950/40 px-6 py-9 shadow-2xl shadow-slate-950/30 backdrop-blur-2xl sm:px-10 sm:py-11">
            {/* Card Heading */}
            <div className="mb-9 text-center">
              <div className="mb-5 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-400/10">
                  <img
                    src={waygoIcon}
                    alt="WAYGO"
                    className="h-12 w-12 object-contain"
                  />
                </div>
              </div>

              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Welcome Back!
              </h2>

              <p className="mt-3 text-base text-white/75">
                Sign in to continue your journey
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {errors.general && (
                <div className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {errors.general}
                </div>
              )}

              {/* Email */}
              <div>
                <div
                  className={`flex items-center gap-4 border-b ${
                    errors.email
                      ? "border-red-400"
                      : "border-white/40 focus-within:border-sky-400"
                  } bg-transparent px-5 py-4 transition`}
                >
                  <Mail
                    className="shrink-0 text-white/75"
                    size={23}
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    autoComplete="email"
                    className="w-full bg-transparent text-white outline-none placeholder:text-white/65"
                  />
                </div>

                {errors.email && (
                  <p className="mt-2 text-sm text-red-300">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div
                  className={`flex items-center gap-4 border-b ${
                    errors.password
                      ? "border-red-400"
                      : "border-white/40 focus-within:border-sky-400"
                  } bg-transparent px-5 py-4 transition`}
                >
                  <LockKeyhole
                    className="shrink-0 text-white/75"
                    size={23}
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    autoComplete="current-password"
                    className="w-full bg-transparent text-white outline-none placeholder:text-white/65"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-white/70 transition hover:text-sky-400"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={22} />
                    ) : (
                      <Eye size={22} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 text-sm text-red-300">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember Me / Forgot Password */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-white/90">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                    className="h-4 w-4 cursor-pointer accent-sky-400"
                  />
                  Remember me
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-sky-400 transition hover:text-sky-300"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-sky-400 py-4 text-lg font-bold text-slate-950 shadow-lg shadow-sky-400/25 transition hover:-translate-y-1 hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Signing In..." : "Sign In"}

                {!loading && <ArrowRight size={23} />}
              </button>
            </form>

            {/* Divider */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/40" />

              <span className="text-sm font-medium text-white/75">
                or
              </span>

              <div className="h-px flex-1 bg-white/40" />
            </div>

            {/* Register Link */}
            <p className="text-center text-sm text-white/85 sm:text-base">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="ml-1 font-bold text-sky-400 transition hover:text-sky-300"
              >
                Register
              </Link>
            </p>

            {/* Footer */}
            <p className="mt-8 text-center text-xs text-white/50">
              © {new Date().getFullYear()} WAYGO. All rights reserved.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}