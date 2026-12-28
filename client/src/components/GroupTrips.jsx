import { useState, useRef } from "react";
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
  const carouselRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index) => {
    const container = carouselRef.current;

    if (!container) return;

    const card = container.children[index];

    if (card) {
      container.scrollTo({
        left: card.offsetLeft - container.offsetLeft,
        behavior: "smooth",
      });
    }

    setActiveIndex(index);
  };

  const handleScroll = () => {
    const container = carouselRef.current;

    if (!container) return;

    const cards = Array.from(container.children);

    if (!cards.length) return;

    const containerLeft = container.getBoundingClientRect().left;

    let closestIndex = 0;
    let minDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(
        card.getBoundingClientRect().left - containerLeft
      );

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  const nextSlide = () => {
    const nextIndex = (activeIndex + 1) % groupTrips.length;
    scrollToCard(nextIndex);
  };

  const previousSlide = () => {
    const previousIndex =
      (activeIndex - 1 + groupTrips.length) % groupTrips.length;

    scrollToCard(previousIndex);
  };

  return (
    <section
      id="group-trips-carousel"
      className="scroll-mt-20 bg-white px-4 py-16 sm:px-8 lg:px-16 lg:py-20"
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

          <div className="flex items-center justify-between gap-4">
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

            {/* Mobile Carousel Arrows */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={previousSlide}
                aria-label="Previous trip"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-sky-400 hover:text-sky-500"
              >
                <ArrowLeft size={17} />
              </button>

              <button
                onClick={nextSlide}
                aria-label="Next trip"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-400 text-[#071426] transition hover:bg-sky-500"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Swipe Carousel */}
        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 scrollbar-hide md:hidden"
        >
          {groupTrips.map((trip) => (
            <article
              key={trip.id}
              className="group w-[88%] max-w-[380px] shrink-0 snap-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-md transition duration-300 hover:shadow-xl sm:w-[70%]"
            >
              {/* Image */}
              <div className="relative h-44 w-full overflow-hidden rounded-xl sm:h-52">
                <img
                  src={trip.image}
                  alt={trip.destination}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-slate-800">
                  {trip.category}
                </span>

                <span
                  className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-[9px] font-bold ${
                    trip.status === "Almost Full"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {trip.status}
                </span>

                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                    {trip.title}
                  </h3>

                  <p className="mt-1 flex items-center gap-1.5 text-xs text-white/90">
                    <MapPin size={13} className="shrink-0" />
                    {trip.destination}
                  </p>
                </div>
              </div>

              {/* Trip Details */}
              <div className="p-3 sm:p-4">
                <div className="grid grid-cols-2 gap-x-3 gap-y-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                      <CalendarDays
                        size={13}
                        className="shrink-0 text-sky-500"
                      />
                      Travel Date
                    </div>

                    <p className="mt-1 text-xs font-semibold leading-5 text-slate-700">
                      {trip.date}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                      <Clock size={13} className="shrink-0 text-sky-500" />
                      Duration
                    </div>

                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {trip.duration}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                      <Users size={13} className="shrink-0 text-sky-500" />
                      Members
                    </div>

                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {trip.members}
                    </p>
                  </div>
                </div>

                {/* Price and Button */}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-[10px] text-slate-400">
                      Starting from
                    </p>

                    <p className="mt-1 text-lg font-extrabold text-[#111827]">
                      {trip.price}
                      <span className="text-[10px] font-medium text-slate-400">
                        /person
                      </span>
                    </p>
                  </div>

                  <button
                    onClick={() => navigate("/register")}
                    className="flex items-center justify-center gap-2 rounded-full bg-sky-400 px-5 py-3 text-xs font-bold text-[#071426] transition hover:bg-sky-500"
                  >
                    Join Trip
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Pagination */}
        <div className="mt-5 flex justify-center gap-2 md:hidden">
          {groupTrips.map((trip, index) => (
            <button
              key={trip.id}
              onClick={() => scrollToCard(index)}
              aria-label={`Show ${trip.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-7 bg-[#111827]"
                  : "w-2 bg-slate-300 hover:bg-sky-400"
              }`}
            />
          ))}
        </div>

        {/* Desktop Trip Cards */}
        <div className="mt-10 hidden gap-5 md:grid md:grid-cols-2 md:gap-7 lg:grid-cols-3">
          {groupTrips.map((trip) => (
            <article
              key={trip.id}
              className="group flex overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl md:flex-col lg:hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={trip.image}
                  alt={trip.destination}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold text-slate-800">
                  {trip.category}
                </span>

                <span
                  className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold ${
                    trip.status === "Almost Full"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {trip.status}
                </span>

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">
                    {trip.title}
                  </h3>

                  <p className="mt-1 flex items-center gap-1 text-xs text-white/90">
                    <MapPin size={13} />
                    {trip.destination}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
                <div className="space-y-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <CalendarDays
                        size={14}
                        className="shrink-0 text-sky-500"
                      />
                      Travel Date
                    </div>

                    <span className="text-xs font-semibold text-slate-700 sm:text-right">
                      {trip.date}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock size={14} className="shrink-0 text-sky-500" />
                      Duration
                    </div>

                    <span className="text-xs font-semibold text-slate-700">
                      {trip.duration}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Users size={14} className="shrink-0 text-sky-500" />
                      Members
                    </div>

                    <span className="text-xs font-semibold text-slate-700">
                      {trip.members}
                    </span>
                  </div>
                </div>

                {/* Price and Button */}
                <div className="mt-5 border-t border-slate-100 pt-5 sm:flex sm:items-center sm:justify-between">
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
                    className="mt-3 flex w-full items-center justify-center gap-1 rounded-full bg-sky-400 px-5 py-3 text-xs font-bold text-[#071426] transition hover:bg-sky-500 sm:mt-0 sm:w-fit"
                  >
                    Join Trip
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-sky-100 bg-sky-50 p-5 text-center sm:mt-12 sm:flex-row sm:p-7 sm:text-left">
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
            className="w-full rounded-full bg-[#111827] px-7 py-3.5 text-xs font-bold text-white transition hover:bg-sky-500 hover:text-[#071426] sm:w-fit"
          >
            Create Your Trip
          </button>
        </div>
      </div>
    </section>
  );
}

export default GroupTrips;