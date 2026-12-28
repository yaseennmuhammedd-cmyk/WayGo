import { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  MapPin,
  Search,
  X,
  Mountain,
  Waves,
  Landmark,
  Trees,
  SlidersHorizontal,
} from "lucide-react";

export const fallbackImage =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80";

export const destinations = [
  {
    id: 1,
    name: "Jaipur",
    state: "Rajasthan",
    category: "Heritage",
    duration: "3 Days",
    price: "₹9,000",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Leh Ladakh",
    state: "Ladakh",
    category: "Mountains",
    duration: "6 Days",
    price: "₹24,500",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Goa",
    state: "Goa",
    category: "Beaches",
    duration: "4 Days",
    price: "₹12,000",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Alleppey",
    state: "Kerala",
    category: "Nature",
    duration: "3 Days",
    price: "₹8,500",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Udaipur",
    state: "Rajasthan",
    category: "Heritage",
    duration: "4 Days",
    price: "₹11,500",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Manali",
    state: "Himachal Pradesh",
    category: "Mountains",
    duration: "5 Days",
    price: "₹14,000",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    name: "Munnar",
    state: "Kerala",
    category: "Nature",
    duration: "3 Days",
    price: "₹7,500",
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    name: "Rishikesh",
    state: "Uttarakhand",
    category: "Mountains",
    duration: "3 Days",
    price: "₹8,000",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    name: "Varanasi",
    state: "Uttar Pradesh",
    category: "Heritage",
    duration: "3 Days",
    price: "₹7,000",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    name: "Andaman",
    state: "Andaman and Nicobar Islands",
    category: "Beaches",
    duration: "5 Days",
    price: "₹22,000",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 11,
    name: "Darjeeling",
    state: "West Bengal",
    category: "Nature",
    duration: "4 Days",
    price: "₹10,000",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 12,
    name: "Ooty",
    state: "Tamil Nadu",
    category: "Nature",
    duration: "3 Days",
    price: "₹8,000",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 13,
    name: "Agra",
    state: "Uttar Pradesh",
    category: "Heritage",
    duration: "2 Days",
    price: "₹6,500",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 14,
    name: "Coorg",
    state: "Karnataka",
    category: "Nature",
    duration: "3 Days",
    price: "₹9,500",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 15,
    name: "Shimla",
    state: "Himachal Pradesh",
    category: "Mountains",
    duration: "4 Days",
    price: "₹12,000",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 16,
    name: "Pondicherry",
    state: "Puducherry",
    category: "Beaches",
    duration: "3 Days",
    price: "₹9,000",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 17,
    name: "Jaisalmer",
    state: "Rajasthan",
    category: "Heritage",
    duration: "3 Days",
    price: "₹10,500",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 18,
    name: "Wayanad",
    state: "Kerala",
    category: "Nature",
    duration: "3 Days",
    price: "₹8,500",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
];

const categories = [
  { name: "All", icon: null },
  { name: "Mountains", icon: Mountain },
  { name: "Beaches", icon: Waves },
  { name: "Heritage", icon: Landmark },
  { name: "Nature", icon: Trees },
];

function Destinations() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("destination") || ""
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  const filteredDestinations = useMemo(() => {
    let result = destinations.filter((destination) => {
      const searchMatch = `${destination.name} ${destination.state} ${destination.category}`
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const categoryMatch =
        activeCategory === "All" ||
        destination.category === activeCategory;

      return searchMatch && categoryMatch;
    });

    if (sortOrder === "low") {
      result = [...result].sort(
        (a, b) =>
          Number(a.price.replace(/[₹,]/g, "")) -
          Number(b.price.replace(/[₹,]/g, ""))
      );
    }

    if (sortOrder === "high") {
      result = [...result].sort(
        (a, b) =>
          Number(b.price.replace(/[₹,]/g, "")) -
          Number(a.price.replace(/[₹,]/g, ""))
      );
    }

    return result;
  }, [search, activeCategory, sortOrder]);

  const clearSearch = () => {
    setSearch("");
    navigate("/trips", { replace: true });
  };

  const handleSearch = (e) => {
    e.preventDefault();

    navigate(
      search.trim()
        ? `/trips?destination=${encodeURIComponent(search.trim())}`
        : "/trips",
      { replace: true }
    );
  };

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setSortOrder("default");
    navigate("/trips", { replace: true });
  };

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-16 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-sky-600">
            Explore the World
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
            Discover Your Next Destination
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Explore beautiful places across India, discover new experiences,
            and find the perfect destination for your next group adventure.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="mx-auto mt-9 flex max-w-2xl items-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm focus-within:border-sky-400"
        >
          <Search className="ml-3 shrink-0 text-sky-500" size={21} />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search destination, state or category..."
            className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />

          {search && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              className="mr-2 rounded-full p-2 text-slate-400 transition hover:text-slate-700"
            >
              <X size={17} />
            </button>
          )}

          <button
            type="submit"
            className="rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-bold text-[#071426] transition hover:bg-sky-500"
          >
            Search
          </button>
        </form>

        <div className="mt-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-[#111827]">
              Explore Destinations
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Choose a destination that matches your travel style.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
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
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-slate-500">
            Showing{" "}
            <span className="font-bold text-[#111827]">
              {filteredDestinations.length}
            </span>{" "}
            destinations
          </p>

          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-slate-500" />

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-sky-400"
            >
              <option value="default">Default order</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filteredDestinations.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDestinations.map((destination) => (
              <article
                key={destination.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden rounded-xl bg-slate-200">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackImage;
                    }}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                  <span className="absolute left-3 top-3 rounded-full bg-[#111827]/80 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur">
                    {destination.duration}
                  </span>

                  <span className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-medium text-white">
                    <MapPin size={13} />
                    {destination.state}
                  </span>
                </div>

                <div className="px-3 pb-3 pt-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">
                    {destination.category}
                  </span>

                  <h3 className="mt-1 text-lg font-extrabold text-[#111827]">
                    {destination.name}
                  </h3>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <div>
                      <p className="text-[10px] text-slate-400">
                        Estimated budget
                      </p>

                      <p className="mt-1 text-base font-extrabold text-[#111827]">
                        {destination.price}
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        navigate(`/destinations/${destination.id}`)
                      }
                      className="rounded-full bg-sky-50 px-4 py-2 text-xs font-bold text-sky-700 transition hover:bg-sky-100"
                    >
                      Explore →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sky-50 text-sky-500">
              <MapPin size={26} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-[#111827]">
              No destinations found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try searching for another destination or category.
            </p>

            <button
              onClick={resetFilters}
              className="mt-6 rounded-full bg-[#38BDF8] px-6 py-3 text-xs font-bold text-[#071426] transition hover:bg-sky-500"
            >
              View All Destinations
            </button>
          </div>
        )}

        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-sky-100 bg-sky-50 p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-lg font-extrabold text-[#111827]">
              Ready for your next adventure?
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Plan your journey and enjoy unforgettable experiences with WAYGO.
            </p>
          </div>

          <button
            onClick={() => navigate("/login")}
            className="rounded-full bg-[#111827] px-6 py-3 text-xs font-bold text-white transition hover:bg-slate-800"
          >
            Start Planning →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Destinations;