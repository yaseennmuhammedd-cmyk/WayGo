
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";

import heroImage from "../assets/tourist-taking-photos-nature-landscape-using-his-smartphone.jpg";
import waygoIcon from "../assets/waygo-icon.svg";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    if (!email.trim()) {
      setError("Email address is required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);

    // Backend password reset API will be connected later.
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1000);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-5 py-10">
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Beautiful travel destination"
        className="fixed inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="fixed inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/55 to-slate-950/75" />

      {/* Header */}
      <header className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-6 sm:px-10 lg:px-16">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={waygoIcon}
            alt="WAYGO"
            className="h-12 w-12 object-contain"
          />

          <span className="text-3xl font-bold text-white">
            way<span className="text-sky-400">go</span>
          </span>
        </Link>

        <Link
          to="/login"
          className="flex items-center gap-2 rounded-full border border-white/30 bg-slate-950/30 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-sky-400 hover:text-sky-400"
        >
          <ArrowLeft size={17} />
          Back to Login
        </Link>
      </header>

      {/* Forgot Password Card */}
      <main className="relative z-10 w-full max-w-[500px] pt-16">
        <div className="rounded-[30px] border border-white/25 bg-slate-950/45 px-6 py-10 shadow-2xl backdrop-blur-2xl sm:px-10">
          {/* Icon */}
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-400/10">
              <LockKeyhole size={32} className="text-sky-400" />
            </div>
          </div>

          {/* Heading */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
              Forgot Password?
            </h1>

            <p className="mx-auto mt-4 max-w-sm text-base leading-7 text-white/70">
              Don't worry! Enter your registered email address and we'll help
              you reset your password.
            </p>
          </div>

          {success ? (
            /* Success Message */
            <div className="rounded-2xl border border-green-400/30 bg-green-400/10 p-6 text-center">
              <CheckCircle2
                size={45}
                className="mx-auto mb-4 text-green-400"
              />

              <h2 className="text-xl font-bold text-white">
                Request Submitted!
              </h2>

              <p className="mt-3 text-sm leading-6 text-white/75">
                If an account exists for{" "}
                <span className="font-semibold text-sky-400">{email}</span>,
                password reset instructions will be sent to that address once
                backend email functionality is connected.
              </p>

              <Link
                to="/login"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-sky-400 transition hover:text-sky-300"
              >
                <ArrowLeft size={18} />
                Back to Login
              </Link>
            </div>
          ) : (
            /* Form */
            <form onSubmit={handleSubmit} className="space-y-7">
              <div>
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  Registered Email Address
                </label>

                <div
                  className={`flex items-center gap-4 border-b ${
                    error
                      ? "border-red-400"
                      : "border-white/40 focus-within:border-sky-400"
                  } px-4 py-4 transition`}
                >
                  <Mail size={22} className="shrink-0 text-white/70" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    className="w-full bg-transparent text-white outline-none placeholder:text-white/50"
                  />
                </div>

                {error && (
                  <p className="mt-2 text-sm text-red-300">{error}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-sky-400 py-4 text-base font-bold text-slate-950 shadow-lg shadow-sky-400/20 transition hover:-translate-y-1 hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Sending..." : "Send Reset Link"}
                {!loading && <ArrowRight size={21} />}
              </button>
            </form>
          )}

          {/* Footer */}
          <p className="mt-9 text-center text-xs text-white/50">
            © {new Date().getFullYear()} WAYGO. All rights reserved.
          </p>
        </div>
      </main>
    </div>
  );
}
