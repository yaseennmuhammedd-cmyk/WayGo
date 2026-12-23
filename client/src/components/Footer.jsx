import { Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSectionNavigation = (sectionId) => {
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

  const linkClass = (path) =>
    `transition-colors duration-200 ${
      location.pathname === path
        ? "font-semibold text-[#38BDF8]"
        : "text-slate-300 hover:text-[#38BDF8]"
    }`;

  return (
    <footer
      id="contact"
      className="bg-[#111827] px-6 pb-8 pt-12 text-white sm:px-10 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.8fr_0.8fr_0.8fr_1fr] lg:gap-16">

          {/* Brand */}
          <div>
            <Link to="/" className="mb-5 inline-flex items-center gap-3">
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

            <p className="max-w-sm text-sm leading-7 text-slate-300">
              WAYGO simplifies group travel planning and expense sharing for
              friends. Plan itineraries, track budgets, and settle up
              fairly—all in one place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className={linkClass("/")}>
                  Home
                </Link>
              </li>

              <li>
                <Link to="/blog" className={linkClass("/blog")}>
                  Blog
                </Link>
              </li>

              <li>
                <button
                  onClick={() =>
                    handleSectionNavigation("group-trips-carousel")
                  }
                  className="text-slate-300 transition-colors hover:text-[#38BDF8]"
                >
                  Group Trips
                </button>
              </li>

              <li>
                <button
                  onClick={() => handleSectionNavigation("faq")}
                  className="text-slate-300 transition-colors hover:text-[#38BDF8]"
                >
                  FAQ's
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Company
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className={linkClass("/about")}>
                  About
                </Link>
              </li>

              <li>
                <Link to="/contact" className={linkClass("/contact")}>
                  Contact Us
                </Link>
              </li>

              <li>
                <a
                  href="#"
                  className="text-slate-300 transition-colors hover:text-[#38BDF8]"
                >
                  Privacy Policy
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-slate-300 transition-colors hover:text-[#38BDF8]"
                >
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Plan Smarter */}
          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Plan Smarter
            </h3>

            <p className="max-w-xs text-sm leading-7 text-slate-300">
              Plan Together. Explore More. Spend Smarter.
            </p>

            <button
              onClick={() =>
                handleSectionNavigation("group-trips-carousel")
              }
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-bold text-[#071827] shadow-lg shadow-sky-500/20 transition hover:-translate-y-1 hover:bg-sky-300"
            >
              Create a Trip
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 WAYGO. All rights reserved.</p>
          <p>Trip Planning & Expense Sharing</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;