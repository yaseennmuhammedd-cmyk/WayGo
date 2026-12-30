import { Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowRight, Crown } from "lucide-react";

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
      className="bg-[#111827] px-5 pb-4 pt-6 text-white sm:px-8 sm:pb-5 sm:pt-8 lg:px-10 lg:pt-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-6 lg:grid-cols-[1.8fr_0.8fr_0.8fr_1fr] lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link
              to="/"
              className="mb-3 inline-flex items-center gap-2 sm:mb-4 sm:gap-3"
            >
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                className="shrink-0 sm:h-10 sm:w-10"
              >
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

              <span className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                way<span className="text-sky-400">go</span>
              </span>
            </Link>

            <p className="max-w-md text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6">
              WAYGO simplifies group travel planning and expense sharing for
              friends. Plan itineraries, track budgets, and settle up
              fairly—all in one place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-white sm:mb-4 sm:text-base">
              Quick Links
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/" className={linkClass("/")}>
                  Home
                </Link>
              </li>

              <li>
                <Link to="/trips" className={linkClass("/trips")}>
                  Destinations
                </Link>
              </li>

              <li>
                <Link to="/blog" className={linkClass("/blog")}>
                  Blog
                </Link>
              </li>

              <li>
                <Link
                  to="/subscription"
                  className={linkClass("/subscription")}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Crown size={14} />
                    Plan
                  </span>
                </Link>
              </li>

              <li>
                <button
                  onClick={() => handleSectionNavigation("faq")}
                  className="text-left text-slate-300 transition-colors hover:text-[#38BDF8]"
                >
                  FAQ's
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-white sm:mb-4 sm:text-base">
              Company
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm">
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
            </ul>
          </div>

          {/* Plan Smarter */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <h3 className="mb-2 text-sm font-bold text-white sm:mb-3 sm:text-base">
              Plan Smarter
            </h3>

            <p className="max-w-xs text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6">
              Plan Together. Explore More. Spend Smarter.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 text-xs font-bold text-[#071827] shadow-lg shadow-sky-500/20 transition hover:-translate-y-1 hover:bg-sky-300 sm:mt-4 sm:px-6 sm:py-3 sm:text-sm"
            >
              Create a Trip
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 flex flex-col items-center gap-2 border-t border-white/10 pt-4 text-center text-[10px] text-slate-400 sm:mt-8 sm:flex-row sm:justify-between sm:gap-4 sm:text-xs">
          <p>© 2026 WAYGO. All rights reserved.</p>
          <p>Trip Planning & Expense Sharing</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;