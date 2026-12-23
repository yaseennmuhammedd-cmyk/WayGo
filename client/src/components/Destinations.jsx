import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  ArrowLeft,
  ArrowRight,
  Mountain,
  Waves,
  Landmark,
} from "lucide-react";

const destinations = [
  {
    id: 1,
    name: "Jaipur",
    state: "Rajasthan",
    category: "Heritage",
    duration: "3 Days · Royal",
    price: "₹9,000",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
  },
  {
    id: 2,
    name: "Leh Ladakh",
    state: "Ladakh",
    category: "Mountains",
    duration: "6 Days · Himalayas",
    price: "₹24,500",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=900",
  },
  {
    id: 3,
    name: "Goa",
    state: "Goa",
    category: "Beaches",
    duration: "4 Days · Coast",
    price: "₹12,000",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900",
  },
  {
    id: 4,
    name: "Alleppey",
    state: "Kerala",
    category: "Beaches",
    duration: "3 Days · Backwaters",
    price: "₹8,500",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900",
  },
  {
    id: 5,
    name: "Udaipur",
    state: "Rajasthan",
    category: "Heritage",
    duration: "4 Days · Royal",
    price: "₹11,500",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900",
  },
  {
    id: 6,
    name: "Manali",
    state: "Himachal Pradesh",
    category: "Mountains",
    duration: "5 Days · Adventure",
    price: "₹14,000",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900",
  },
];

const categories = [
  { name: "All", icon: null },
  { name: "Mountains", icon: Mountain },
  { name: "Beaches", icon: Waves },
  { name: "Heritage", icon: Landmark },
];

function Destinations() {
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("All");
  const [startIndex, setStartIndex] = useState(0);

  const filteredDestinations =
    activeCategory === "All"
      ? destinations
      : destinations.filter(
          (destination) => destination.category === activeCategory
        );

  const visibleDestinations = Array.from(
    { length: Math.min(3, filteredDestinations.length) },
    (_, index) =>
      filteredDestinations[
        (startIndex + index) % filteredDestinations.length
      ]
  );

  const nextSlide = () => {
    setStartIndex(
      (prev) => (prev + 1) % filteredDestinations.length
    );
  };

  const previousSlide = () => {
    setStartIndex(
      (prev) =>
        (prev - 1 + filteredDestinations.length) %
        filteredDestinations.length
    );
  };

  const changeCategory = (category) => {
    setActiveCategory(category);
    setStartIndex(0);
  };

  return (
    <section
      id="destinations-carousel"
      className="scroll-mt-20 bg-white px-5 py-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-sky-600">
            Incredible India Destinations
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
            Explore India's Most Iconic Places,
            <br className="hidden sm:block" />
            Tailored For Every Traveler
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-sky-400" />

          <p className="mt-5 text-sm text-slate-500">
            Discover amazing destinations and find your perfect travel crew.
          </p>
        </div>

        {/* Filters and Navigation */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  onClick={() => changeCategory(category.name)}
                  className={`flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold transition ${
                    activeCategory === category.name
                      ? "border-[#111827] bg-[#111827] text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-sky-600"
                  }`}
                >
                  {Icon && <Icon size={14} />}
                  {category.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={previousSlide}
              disabled={filteredDestinations.length <= 3}
              aria-label="Previous destinations"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-sky-400 hover:text-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              onClick={nextSlide}
              disabled={filteredDestinations.length <= 3}
              aria-label="Next destinations"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-400 text-[#071426] transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Destination Cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDestinations.map((destination) => (
            <article
              key={destination.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden rounded-xl">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                <span className="absolute left-3 top-3 rounded-full bg-[#111827]/80 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur">
                  {destination.duration}
                </span>

                <span className="absolute bottom-3 left-3 flex items-center gap-1 text-xs font-medium text-white">
                  <MapPin size={13} />
                  {destination.state}
                </span>
              </div>

              {/* Content */}
              <div className="flex items-center justify-between gap-3 px-2 py-4">
                <div>
                  <h3 className="text-base font-bold text-[#111827]">
                    {destination.name}
                  </h3>

                  <p className="mt-1 text-[11px] text-slate-500">
                    Avg budget per traveler
                  </p>
                </div>

                <span className="whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-bold text-sky-700">
                  {destination.price}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {filteredDestinations.map((destination, index) => (
            <button
              key={destination.id}
              onClick={() => setStartIndex(index)}
              aria-label={`Show destinations starting from ${destination.name}`}
              className={`h-1.5 rounded-full transition-all ${
                startIndex === index
                  ? "w-7 bg-[#111827]"
                  : "w-2 bg-slate-300 hover:bg-sky-400"
              }`}
            />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-sky-100 bg-sky-50/70 p-6 sm:flex-row">
          <div>
            <h3 className="text-base font-bold text-[#111827]">
              Your next adventure starts here.
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Find your destination and make memories with your people.
            </p>
          </div>

          <button
            onClick={() => {
              navigate("/trips");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="rounded-full bg-sky-400 px-6 py-3 text-xs font-bold text-[#071426] transition hover:bg-sky-500"
          >
            Explore Group Trips →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Destinations;