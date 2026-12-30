import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  Users,
  ArrowRight,
  Clock,
  ArrowUpRight,
  ArrowLeft,
} from "lucide-react";

const groupTrips = [
  {
    id: 1,
    title: "Himalayan Escape",
    destination: "Manali, Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900",
    date: "Jan 15 – Jan 20, 2027",
    duration: "6 Days",
    members: "4/8",
    joinedMembers: 4,
    maxMembers: 8,
    price: "₹8,500",
    budget: 8500,
    category: "Adventure",
    status: "Almost Full",
    description:
      "Explore beautiful mountain landscapes and enjoy an unforgettable Himalayan adventure.",
  },
  {
    id: 2,
    title: "Beachside Getaway",
    destination: "Goa, India",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900",
    date: "Feb 05 – Feb 09, 2027",
    duration: "5 Days",
    members: "3/10",
    joinedMembers: 3,
    maxMembers: 10,
    price: "₹6,999",
    budget: 6999,
    category: "Relaxation",
    status: "Open",
    description:
      "Enjoy beautiful beaches, sunsets, local food, and a relaxing group getaway.",
  },
  {
    id: 3,
    title: "Royal Rajasthan Tour",
    destination: "Jaipur & Udaipur",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
    date: "Feb 18 – Feb 24, 2027",
    duration: "7 Days",
    members: "6/8",
    joinedMembers: 6,
    maxMembers: 8,
    price: "₹11,500",
    budget: 11500,
    category: "Heritage",
    status: "Almost Full",
    description:
      "Discover magnificent forts, royal palaces, traditional markets, and Rajasthan's culture.",
  },
];

export default function GroupTrips() {
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const handleJoinTrip = (trip) => {
    let currentUser = null;

    try {
      currentUser = JSON.parse(
        localStorage.getItem("waygoUser") || "null"
      );
    } catch {
      currentUser = null;
    }

    if (!currentUser) {
      navigate("/login");
      return;
    }

    navigate(`/trips/${trip.id}/join-request`, {
      state: { trip },
    });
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

    if (!currentUser) {
      navigate("/login");
      return;
    }

    navigate("/create-trip");
  };

  const scrollTrips = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "right" ? 340 : -340,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="group-trips-carousel"
      className="overflow-hidden bg-white px-4 py-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-500">
              Travel Together
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Explore Group Trips
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
              Find your next adventure, meet new people, and explore
              incredible destinations together.
            </p>
          </div>

          <div className="hidden gap-3 md:flex">
            <button
              onClick={() => scrollTrips("left")}
              aria-label="Previous trips"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-sky-400 hover:bg-sky-400 hover:text-slate-900"
            >
              <ArrowLeft size={19} />
            </button>

            <button
              onClick={() => scrollTrips("right")}
              aria-label="Next trips"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-sky-400 hover:bg-sky-400 hover:text-slate-900"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-5"
          style={{ scrollbarWidth: "none" }}
        >
          {groupTrips.map((trip) => (
            <article
              key={trip.id}
              className="w-[290px] flex-shrink-0 snap-start overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:w-[340px]"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={trip.image}
                  alt={trip.destination}
                  className="h-full w-full object-cover transition duration-500 hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-800">
                  {trip.category}
                </span>

                <span
                  className={`absolute right-4 top-4 rounded-full px-3 py-2 text-xs font-bold ${
                    trip.status === "Open"
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {trip.status}
                </span>

                <div className="absolute bottom-5 left-5">
                  <h3 className="text-xl font-extrabold text-white">
                    {trip.title}
                  </h3>

                  <p className="mt-1 flex items-center gap-1 text-xs text-white/90">
                    <MapPin size={14} />
                    {trip.destination}
                  </p>
                </div>
              </div>

              <div className="p-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <CalendarDays size={16} className="text-sky-500" />
                    {trip.date}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock size={16} className="text-sky-500" />
                    {trip.duration}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Users size={16} className="text-sky-500" />
                    {trip.members} Members
                  </div>

                  <div className="text-xs font-bold text-slate-800">
                    {trip.price}
                    <span className="ml-1 font-normal text-slate-400">
                      / person
                    </span>
                  </div>
                </div>

                <p className="mt-5 line-clamp-2 text-sm leading-6 text-slate-500">
                  {trip.description}
                </p>

                <button
                  onClick={() => handleJoinTrip(trip)}
                  disabled={trip.joinedMembers >= trip.maxMembers}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-sky-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
                >
                  {trip.joinedMembers >= trip.maxMembers
                    ? "Trip Full"
                    : "Join Trip"}
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2 md:hidden">
          {groupTrips.map((trip) => (
            <span
              key={trip.id}
              className="h-2 w-2 rounded-full bg-sky-400"
            />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#030712] p-7 sm:flex-row sm:p-10">
          <div>
            <h3 className="text-2xl font-extrabold text-white">
              Have your own travel plan?
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Create a trip and invite other travellers to join you.
            </p>
          </div>

          <button
            onClick={handleCreateTrip}
            className="flex items-center gap-2 rounded-full bg-sky-400 px-7 py-4 text-sm font-extrabold text-slate-950 transition hover:bg-sky-500"
          >
            Create Your Trip
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}