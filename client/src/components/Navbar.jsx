import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { UserCircle, LogOut } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("waygoUser") || "null");
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const syncUser = () => {
      try {
        setCurrentUser(
          JSON.parse(localStorage.getItem("waygoUser") || "null")
        );
      } catch {
        setCurrentUser(null);
      }
    };

    syncUser();

    window.addEventListener("storage", syncUser);
    window.addEventListener("waygoAuthChanged", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("waygoAuthChanged", syncUser);
    };
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Destinations", href: "/trips" },
    { name: "Plan", href: "/subscription" },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ];

  const handleNavigation = (link) => {
    setMenuOpen(false);
    navigate(link.href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    localStorage.removeItem("waygoUser");
    localStorage.removeItem("waygoRememberMe");

    setCurrentUser(null);
    setMenuOpen(false);

    window.dispatchEvent(new Event("waygoAuthChanged"));

    navigate("/", { replace: true });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isActive = (link) => {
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
                {link.name}
              </button>
            ))}
          </nav>

          {/* DESKTOP AUTH BUTTONS */}
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            {currentUser ? (
              <>
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:border-sky-400 hover:text-sky-400"
                >
                  <UserCircle size={19} />
                  My Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="rounded-full border border-white/30 px-6 py-3.5 text-base font-bold text-white transition hover:border-sky-400 hover:text-sky-400"
              >
                Login
              </Link>
            )}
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
                </button>
              ))}

              {currentUser ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/30 py-3.5 text-center font-bold text-white transition hover:border-sky-400 hover:text-sky-400"
                  >
                    <UserCircle size={18} />
                    My Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 rounded-full bg-sky-400 py-3.5 font-bold text-slate-950 transition hover:bg-sky-300"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="mt-3 rounded-full border border-white/30 py-3.5 text-center font-bold text-white transition hover:border-sky-400 hover:text-sky-400"
                >
                  Login
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}