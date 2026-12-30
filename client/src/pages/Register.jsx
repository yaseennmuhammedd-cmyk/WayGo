
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home,
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Plane,
  Compass,
} from "lucide-react";

import heroImage from "../assets/beautiful-girl-sitting-sunrise-viewpoint-ja-bo-village-mae-hong-son-province-thailand.jpg";
import waygoIcon from "../assets/waygo-icon.svg";

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dob: "",
    gender: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (
      name === "password" ||
      name === "confirmPassword"
    ) {
      if (!/^[a-zA-Z0-9]*$/.test(value) || value.length > 8) {
        return;
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (formData.name.trim().length < 3) {
      return setError("Name must contain at least 3 characters.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return setError("Please enter a valid email address.");
    }

    if (!formData.dob || new Date(formData.dob) >= new Date()) {
      return setError("Please enter a valid date of birth.");
    }

    if (!formData.gender) {
      return setError("Please select your gender.");
    }

    if (!/^[a-zA-Z0-9]{8}$/.test(formData.password)) {
      return setError(
        "Password must contain exactly 8 letters or numbers."
      );
    }

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match.");
    }

    setLoading(true);

    try {
      // Get existing registered users
      const existingUsers = JSON.parse(
        localStorage.getItem("waygoUsers") || "[]"
      );

      // Check duplicate email
      const emailExists = existingUsers.some(
        (user) =>
          user.email?.toLowerCase() ===
          formData.email.trim().toLowerCase()
      );

      if (emailExists) {
        setLoading(false);
        return setError(
          "This email is already registered. Please login."
        );
      }

      // Create new user
      const newUser = {
        id: Date.now(),
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        dob: formData.dob,
        gender: formData.gender,
        address: formData.address.trim(),
        password: formData.password,
        image: "",
        createdAt: new Date().toISOString(),
      };

      // Save registered user
      const updatedUsers = [...existingUsers, newUser];

      localStorage.setItem(
        "waygoUsers",
        JSON.stringify(updatedUsers)
      );

      setLoading(false);

      alert("Registration successful! Please login.");

      // Redirect to login
      navigate("/login", {
        state: {
          email: newUser.email,
        },
      });
    } catch (err) {
      console.error("Registration error:", err);
      setLoading(false);
      setError("Unable to create account. Please try again.");
    }
  };

  const inputClass =
    "w-full border-b border-white/30 bg-transparent px-4 py-3 pl-11 text-sm text-white outline-none transition placeholder:text-white/50 hover:border-white/60 focus:border-sky-300 focus:ring-0";

  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-white/65";

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Background */}
      <img
        src={heroImage}
        alt="Travel destination"
        className="fixed inset-0 h-full w-full object-cover"
      />

      <div className="fixed inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/35" />

      {/* Header */}
      <header className="relative z-20 mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 lg:px-12">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={waygoIcon}
            alt="WAYGO Logo"
            className="h-9 w-9 object-contain"
          />

          <span className="text-2xl font-bold text-white">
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

      {/* Main */}
      <main className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-12 px-6 pb-12 pt-5 lg:min-h-[calc(100vh-90px)] lg:grid-cols-[1fr_520px] lg:px-12">
        {/* Left Content */}
        <section className="hidden max-w-xl text-white lg:block">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-2 text-sm font-medium text-sky-200 backdrop-blur-md">
            <Compass size={17} />
            THE WORLD IS WAITING
          </div>

          <h1 className="text-6xl font-bold leading-[1.12] xl:text-7xl">
            Don't just
            <br />
            dream about
            <br />
            <span className="text-sky-300">the journey.</span>
            <br />
            Live it.
          </h1>

          <p className="mt-7 max-w-md text-lg leading-8 text-white/75">
            Find your travel people, explore beautiful destinations and
            plan experiences that stay with you forever.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md">
              <Plane size={22} className="text-sky-300" />
            </div>

            <div>
              <p className="font-semibold text-white">
                Travel together
              </p>

              <p className="text-sm text-white/55">
                Discover. Connect. Explore.
              </p>
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <section className="mx-auto w-full max-w-[520px]">
          <div className="rounded-3xl border border-white/20 bg-slate-950/55 p-6 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-9">
            <div className="mb-7">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-sky-300">
                JOIN WAYGO
              </div>

              <h2 className="text-3xl font-bold text-white">
                Create account
              </h2>

              <p className="mt-2 text-sm text-white/55">
                Start your next adventure with us.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-white/80">
                  Full Name*
                </label>

                <div className="relative">
                  <User className={iconClass} size={18} />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-white/80">
                  Email Address*
                </label>

                <div className="relative">
                  <Mail className={iconClass} size={18} />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* DOB + Gender */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-white/80">
                    Date of Birth*
                  </label>

                  <div className="relative">
                    <CalendarDays className={iconClass} size={18} />

                    <input
                      type="date"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      max={new Date().toISOString().split("T")[0]}
                      className={`${inputClass} [color-scheme:dark]`}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-white/80">
                    Gender*
                  </label>

                  <div className="relative">
                    <Users className={iconClass} size={18} />

                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none`}
                      required
                    >
                      <option value="" className="bg-slate-900">
                        Select
                      </option>

                      <option value="Male" className="bg-slate-900">
                        Male
                      </option>

                      <option value="Female" className="bg-slate-900">
                        Female
                      </option>

                      <option value="Other" className="bg-slate-900">
                        Other
                      </option>

                      <option
                        value="Prefer not to say"
                        className="bg-slate-900"
                      >
                        Prefer not to say
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-white/80">
                  Address
                </label>

                <div className="relative">
                  <MapPin className={iconClass} size={18} />

                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Your address"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-white/80">
                  Password*
                </label>

                <div className="relative">
                  <LockKeyhole className={iconClass} size={18} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter exactly 8 letters or numbers"
                    maxLength={8}
                    className={`${inputClass} pr-12`}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-sky-300"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-white/80">
                  Confirm Password*
                </label>

                <div className="relative">
                  <LockKeyhole className={iconClass} size={18} />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    maxLength={8}
                    className={`${inputClass} pr-12`}
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-sky-300"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-2 text-xs leading-5 text-white/55">
                <input
                  type="checkbox"
                  required
                  className="mt-1 accent-sky-400"
                />

                <span>
                  I agree to the{" "}
                  <Link
                    to="/terms"
                    className="font-semibold text-sky-300 hover:underline"
                  >
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="font-semibold text-sky-300 hover:underline"
                  >
                    Privacy Policy
                  </Link>.
                </span>
              </label>

              {/* Error */}
              {error && (
                <p className="rounded-lg border border-red-400/20 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#38BDF8] py-3.5 font-bold text-slate-950 shadow-lg shadow-sky-400/20 transition hover:-translate-y-0.5 hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-white/55">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-sky-300 hover:text-sky-200"
              >
                Login
              </Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
