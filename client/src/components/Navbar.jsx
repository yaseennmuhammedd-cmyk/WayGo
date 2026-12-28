import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    // { name: "Home", href: "/", type: "route" },
    { name: "About", href: "/about", type: "route" },
    { name: "Trips", href: "/trips", type: "route",   },
    { name: "Plan", href: "/subscription", type: "route" },
    { name: "Blog", href: "/blog", type: "route" },
    { name: "Contact Us", href: "/contact", type: "route" },
  ];

  const handleNavigation = (link) => {
    setMenuOpen(false);

    if (link.type === "route") {
      navigate(link.href);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const sectionId = link.href.split("#")[1];

    if (location.pathname !== "/") {
      navigate("/", {
        state: { scrollTo: sectionId },
      });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const isActive = (link) => {
    if (link.type !== "route") return false;

    if (link.href === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === link.href ||
      location.pathname.startsWith(`${link.href}/`)
    );
  };

  return (
    <header className="sticky top-0 z-50 pt-4 pb-2">
      <div className="mx-auto max-w-[1350px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between rounded-full border border-white/15 bg-[#030712]/95 px-6 shadow-2xl backdrop-blur-xl sm:px-8 lg:px-10">

          {/* LOGO */}
          <Link
            to="/"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex shrink-0 items-center gap-3"
          >
            <svg width="44" height="44" viewBox="0 0 36 36" fill="none">
              <rect width="36" height="36" rx="10" fill="#030712" />
              <rect
                x="0.75"
                y="0.75"
                width="34.5"
                height="34.5"
                rx="9.25"
                stroke="#38BDF8"
                strokeWidth="1.5"
              />
              <path
                d="M8.5 14L13 24L18 15L23 24L27.5 12"
                stroke="white"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="8.5" cy="14" r="1.8" fill="#38BDF8" />
              <circle cx="27.5" cy="12" r="3" fill="#38BDF8" />
            </svg>

            <span className="text-3xl font-bold tracking-tight text-white">
              way<span className="text-sky-400">go</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => handleNavigation(link)}
                className={`relative whitespace-nowrap text-base font-semibold transition-colors ${
                  isActive(link)
                    ? "text-sky-400"
                    : "text-white/85 hover:text-sky-400"
                }`}
              >
                {link.badge && (
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-sky-400 px-2.5 py-0.5 text-[10px] font-bold uppercase text-slate-950">
                    {link.badge}
                  </span>
                )}

                {link.name}
              </button>
            ))}
          </nav>

          {/* LOGIN AND SIGN UP */}
          <div className="hidden shrink-0 items-center gap-4 sm:flex">
            <Link
              to="/login"
              className="rounded-full border border-white/30 px-6 py-3.5 text-base font-bold text-white transition hover:border-sky-400 hover:text-sky-400"
            >
              Login
            </Link>

            {/* <Link
              to="/register"
              className="rounded-full bg-sky-400 px-6 py-3.5 text-base font-bold text-slate-950 shadow-lg shadow-sky-400/20 transition-all hover:-translate-y-0.5 hover:bg-sky-300"
            >
              Sign Up 
            </Link> */}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span className="text-2xl">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="mt-3 rounded-2xl border border-white/15 bg-[#030712] p-5 shadow-2xl lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => handleNavigation(link)}
                  className={`rounded-lg px-4 py-3.5 text-left text-base font-medium transition hover:bg-white/10 hover:text-sky-400 ${
                    isActive(link)
                      ? "bg-white/10 text-sky-400"
                      : "text-white/90"
                  }`}
                >
                  {link.name}

                  {link.badge && (
                    <span className="ml-2 rounded-full bg-sky-400 px-2 py-0.5 text-[10px] font-bold text-slate-950">
                      {link.badge}
                    </span>
                  )}
                </button>
              ))}

              {/* MOBILE LOGIN */}
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="mt-3 rounded-full border border-white/30 py-3.5 text-center text-base font-bold text-white transition hover:border-sky-400 hover:text-sky-400"
              >
                Login
              </Link>

              {/* MOBILE SIGN UP */}
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-sky-400 py-3.5 text-center text-base font-bold text-slate-950 transition hover:bg-sky-300"
              >
                Create Account →
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}