import { useNavigate } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  Users,
  ArrowRight,
  Clock,
  ArrowUpRight,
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
    members: "4 / 8 joined",
    price: "₹8,500",
    category: "Adventure",
    status: "Almost Full",
  },
  {
    id: 2,
    title: "Beachside Getaway",
    destination: "Goa, India",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900",
    date: "Feb 05 – Feb 09, 2027",
    duration: "5 Days",
    members: "3 / 10 joined",
    price: "₹6,999",
    category: "Relaxation",
    status: "Open",
  },
  {
    id: 3,
    title: "Royal Rajasthan Tour",
    destination: "Jaipur & Udaipur",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
    date: "Feb 18 – Feb 24, 2027",
    duration: "7 Days",
    members: "6 / 8 joined",
    price: "₹11,500",
    category: "Heritage",
    status: "Almost Full",
  },
];

function GroupTrips() {
  const navigate = useNavigate();

  return (
    <section
      id="group-trips-carousel"
      className="scroll-mt-20 bg-white px-5 py-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-sky-600">
              Find Your Travel Crew
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Featured Group Trips
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
              Join amazing travel experiences, meet new people, and explore
              incredible destinations together.
            </p>
          </div>

          <button
            onClick={() => {
              navigate("/trips");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex w-fit items-center gap-2 text-sm font-bold text-sky-600 transition hover:text-sky-700"
          >
            Explore destinations
            <ArrowUpRight size={17} />
          </button>
        </div>

        {/* Trip Cards */}
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {groupTrips.map((trip) => (
            <article
              key={trip.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={trip.image}
                  alt={trip.destination}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-slate-800">
                  {trip.category}
                </span>

                <span
                  className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-[10px] font-bold ${
                    trip.status === "Almost Full"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {trip.status}
                </span>

                <div className="absolute bottom-4 left-5">
                  <h3 className="text-xl font-bold text-white">
                    {trip.title}
                  </h3>

                  <p className="mt-1 flex items-center gap-1.5 text-xs text-white/90">
                    <MapPin size={13} />
                    {trip.destination}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <CalendarDays size={16} className="text-sky-500" />
                      Travel Date
                    </div>

                    <span className="text-right text-xs font-semibold text-slate-700">
                      {trip.date}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock size={16} className="text-sky-500" />
                      Duration
                    </div>

                    <span className="text-xs font-semibold text-slate-700">
                      {trip.duration}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Users size={16} className="text-sky-500" />
                      Group Members
                    </div>

                    <span className="text-xs font-semibold text-slate-700">
                      {trip.members}
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
                  <div>
                    <p className="text-[10px] text-slate-400">
                      Starting from
                    </p>

                    <p className="mt-1 text-xl font-extrabold text-[#111827]">
                      {trip.price}
                      <span className="text-xs font-medium text-slate-400">
                        /person
                      </span>
                    </p>
                  </div>

                  <button
                    onClick={() => navigate("/register")}
                    className="flex items-center gap-2 rounded-full bg-sky-400 px-5 py-3 text-xs font-bold text-[#071426] transition hover:bg-sky-500"
                  >
                    Join Trip
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-sky-100 bg-sky-50 p-7 sm:flex-row">
          <div>
            <h3 className="text-lg font-bold text-[#111827]">
              Have a trip idea of your own?
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Create your own group trip and invite friends to join.
            </p>
          </div>

          <button
            onClick={() => navigate("/register")}
            className="rounded-full bg-[#111827] px-7 py-3.5 text-xs font-bold text-white transition hover:bg-sky-500 hover:text-[#071426]"
          >
            Create Your Trip
          </button>
        </div>
      </div>
    </section>
  );
}

export default GroupTrips;