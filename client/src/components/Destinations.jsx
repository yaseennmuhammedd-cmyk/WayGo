
import { useState, useMemo, useEffect } from "react";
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
  PlusCircle,
  Users,
  ArrowRight,
  CalendarDays,
  Wallet,
  Eye,
  Clock,
  Plane,
} from "lucide-react";

import goaImage from "../assets/destinations/goa.jpeg";
import gokarnaImage from "../assets/destinations/gokarnabeach.jpg";
import hampiImage from "../assets/destinations/hampi.jpg";
import jaipurImage from "../assets/destinations/jaipur.jpeg";
import jodhpurImage from "../assets/destinations/jodhpurfort.jpg";
import keralaImage from "../assets/destinations/kerala.jpeg";
import manaliImage from "../assets/destinations/manali.jpeg";
import munnarImage from "../assets/destinations/munnar.jpeg";
import udaipurImage from "../assets/destinations/udaipur.jpeg";
import wayanadImage from "../assets/destinations/wayanad.jpg";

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
    image: jaipurImage,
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
    image: goaImage,
  },
  {
    id: 4,
    name: "Alleppey",
    state: "Kerala",
    category: "Nature",
    duration: "3 Days",
    price: "₹8,500",
    image: keralaImage,
  },
  {
    id: 5,
    name: "Udaipur",
    state: "Rajasthan",
    category: "Heritage",
    duration: "4 Days",
    price: "₹11,500",
    image: udaipurImage,
  },
  {
    id: 6,
    name: "Manali",
    state: "Himachal Pradesh",
    category: "Mountains",
    duration: "5 Days",
    price: "₹14,000",
    image: manaliImage,
  },
  {
    id: 7,
    name: "Munnar",
    state: "Kerala",
    category: "Nature",
    duration: "3 Days",
    price: "₹7,500",
    image: munnarImage,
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
      "https://images.unsplash.com/photo-1507525428034-b723cf961d1e?auto=format&fit=crop&w=900&q=80",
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
    image: jodhpurImage,
  },
  {
    id: 18,
    name: "Wayanad",
    state: "Kerala",
    category: "Nature",
    duration: "3 Days",
    price: "₹8,500",
    image: wayanadImage,
  },
  {
    id: 19,
    name: "Gokarna",
    state: "Karnataka",
    category: "Beaches",
    duration: "3 Days",
    price: "₹8,000",
    image: gokarnaImage,
  },
  {
    id: 20,
    name: "Hampi",
    state: "Karnataka",
    category: "Heritage",
    duration: "3 Days",
    price: "₹7,500",
    image: hampiImage,
  },
  {
    id: 21,
    name: "Jodhpur",
    state: "Rajasthan",
    category: "Heritage",
    duration: "3 Days",
    price: "₹9,500",
    image: jodhpurImage,
  },
];

const categories = [
  { name: "All", icon: null },
  { name: "Mountains", icon: Mountain },
  { name: "Beaches", icon: Waves },
  { name: "Heritage", icon: Landmark },
  { name: "Nature", icon: Trees },
];

const getCreatedTrips = () => {
  try {
    const savedTrips = JSON.parse(
      localStorage.getItem("waygoCreatedTrips") || "[]"
    );

    return Array.isArray(savedTrips) ? savedTrips : [];
  } catch {
    return [];
  }
};

const formatDate = (date) => {
  if (!date) return "Date not selected";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date not selected";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatBudget = (amount) => {
  return Number(amount || 0).toLocaleString("en-IN");
};

function Destinations() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("destination") || ""
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [createdTrips, setCreatedTrips] = useState(getCreatedTrips);

  useEffect(() => {
    const updateTrips = () => {
      setCreatedTrips(getCreatedTrips());
    };

    window.addEventListener("waygoDataChanged", updateTrips);
    window.addEventListener("storage", updateTrips);

    return () => {
      window.removeEventListener("waygoDataChanged", updateTrips);
      window.removeEventListener("storage", updateTrips);
    };
  }, []);

  const filteredDestinations = useMemo(() => {
    let result = destinations.filter((destination) => {
      const searchText = (
        destination.name +
        " " +
        destination.state +
        " " +
        destination.category
      ).toLowerCase();

      const searchMatch = searchText.includes(
        search.toLowerCase().trim()
      );

      const categoryMatch =
        activeCategory === "All" ||
        destination.category === activeCategory;

      return searchMatch && categoryMatch;
    });

    if (sortOrder === "low") {
      result = [...result].sort((a, b) => {
        const priceA = Number(a.price.replace(/[₹,]/g, ""));
        const priceB = Number(b.price.replace(/[₹,]/g, ""));
        return priceA - priceB;
      });
    }

    if (sortOrder === "high") {
      result = [...result].sort((a, b) => {
        const priceA = Number(a.price.replace(/[₹,]/g, ""));
        const priceB = Number(b.price.replace(/[₹,]/g, ""));
        return priceB - priceA;
      });
    }

    return result;
  }, [search, activeCategory, sortOrder]);

  const clearSearch = () => {
    setSearch("");
    navigate("/trips", { replace: true });
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(
        "/trips?destination=" + encodeURIComponent(search.trim()),
        { replace: true }
      );
    } else {
      navigate("/trips", { replace: true });
    }
  };

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setSortOrder("default");
    navigate("/trips", { replace: true });
  };

  const handleCreateTrip = () => {
    let currentUser = null;

    try {
      currentUser = JSON.parse(
        localStorage.getItem("waygoUser") || "null"
      );
    } catch {
      currentUser = null;
    }

    navigate(currentUser ? "/create-trip" : "/login");
  };

  const handleFindTrips = () => {
    navigate("/#group-trips-carousel");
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
          className="mx-auto mt-14 flex max-w-2xl items-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm focus-within:border-sky-400"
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

              const categoryButtonClass =
                "flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition " +
                (activeCategory === category.name
                  ? "border-[#111827] bg-[#111827] text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-sky-600");

              return (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={categoryButtonClass}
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
                        navigate("/destinations/" + destination.id)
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

        <div className="mt-16 overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm">
          <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[3px] text-sky-600">
                Your Journey Starts Here
              </span>

              <h3 className="mt-3 text-2xl font-extrabold leading-tight text-[#111827] sm:text-3xl">
                Where do you want to go next?
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
                Create your own travel plan or discover trips created by other
                travellers. Connect with people, explore new destinations and
                make unforgettable memories with WAYGO.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <button
                onClick={handleCreateTrip}
                className="flex items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-slate-800"
              >
                <PlusCircle size={18} />
                Create a Trip
                <ArrowRight size={17} />
              </button>

              <button
                onClick={handleFindTrips}
                className="flex items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-6 py-4 text-sm font-bold text-[#071426] transition hover:-translate-y-1 hover:bg-sky-400"
              >
                <Users size={18} />
                Find Trips to Join
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-slate-200 pt-16">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[3px] text-sky-600">
                Community Adventures
              </span>

              <h2 className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-3xl">
                Trips Created by Travellers
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Discover trips planned by other travellers and explore
                their itineraries.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full bg-sky-50 px-4 py-2 text-xs font-bold text-sky-700 sm:self-auto">
              <Plane size={15} />
              {createdTrips.length}{" "}
              {createdTrips.length === 1 ? "Trip" : "Trips"} Created
            </div>
          </div>

          {createdTrips.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {createdTrips
                .slice()
                .reverse()
                .map((trip) => {
                  const tripImage =
                    trip.image ||
                    trip.customDestination?.image ||
                    fallbackImage;

                  const joinedMembers = trip.joinedMembers || 1;
                  const maxMembers = trip.maxMembers || 5;

                  return (
                    <article
                      key={trip.id}
                      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="relative h-52 overflow-hidden bg-slate-200">
                        <img
                          src={tripImage}
                          alt={trip.title || trip.destination}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = fallbackImage;
                          }}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-sky-700 backdrop-blur">
                          Created Trip
                        </span>

                        <div className="absolute bottom-4 left-4 right-4">
                          <p className="flex items-center gap-1.5 text-xs font-medium text-white/90">
                            <MapPin size={13} />
                            {trip.destination || "Destination not specified"}
                          </p>

                          <h3 className="mt-1 text-xl font-extrabold text-white">
                            {trip.title || "Untitled Trip"}
                          </h3>
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-xl bg-slate-50 p-3">
                            <div className="flex items-center gap-2 text-slate-400">
                              <CalendarDays size={15} />
                              <span className="text-[10px] font-semibold">
                                Start Date
                              </span>
                            </div>

                            <p className="mt-2 text-xs font-bold text-slate-700">
                              {formatDate(trip.startDate)}
                            </p>
                          </div>

                          <div className="rounded-xl bg-slate-50 p-3">
                            <div className="flex items-center gap-2 text-slate-400">
                              <Clock size={15} />
                              <span className="text-[10px] font-semibold">
                                Duration
                              </span>
                            </div>

                            <p className="mt-2 text-xs font-bold text-slate-700">
                              {trip.duration
                                ? trip.duration + " Days"
                                : "Not specified"}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[10px] font-medium text-slate-400">
                              Budget per person
                            </p>

                            <p className="mt-1 flex items-center gap-1 text-lg font-extrabold text-[#111827]">
                              <Wallet
                                size={16}
                                className="text-sky-500"
                              />
                              ₹{formatBudget(trip.budget)}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-[10px] font-medium text-slate-400">
                              Travellers
                            </p>

                            <p className="mt-1 flex items-center justify-end gap-1 text-sm font-bold text-slate-700">
                              <Users
                                size={15}
                                className="text-sky-500"
                              />
                              {joinedMembers}/{maxMembers}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 border-t border-slate-100 pt-4">
                          <button
                            onClick={() =>
                              navigate("/my-created-trips/" + trip.id)
                            }
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-50 px-4 py-3 text-sm font-bold text-sky-700 transition hover:bg-sky-500 hover:text-white"
                          >
                            <Eye size={17} />
                            View Trip Details
                            <ArrowRight size={16} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-sky-200 bg-white px-5 py-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
                <Plane size={28} />
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-[#111827]">
                No trips created yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Be the first to create an adventure! Plan your destination,
                add your itinerary and invite other travellers.
              </p>

              <button
                onClick={handleCreateTrip}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-600"
              >
                <PlusCircle size={17} />
                Create Your First Trip
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Destinations;
