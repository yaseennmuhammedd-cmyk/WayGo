import { useState } from "react";
import {
  Search,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";

import heroImage from "../assets/young-tourists-couple-with-equipment.png";

function Hero() {
  const [destination, setDestination] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    document
      .getElementById("destinations-carousel")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white px-5 pb-16 pt-32 sm:px-8 lg:min-h-[760px] lg:px-16 lg:pb-24"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-32 top-20 h-[550px] w-[550px] rounded-full bg-[#38BDF8]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#38BDF8]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-4">
        {/* Left Content */}
        <div className="relative z-10 max-w-[570px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-4 py-2.5 text-xs font-bold tracking-wide text-[#0284C7]">
            <Sparkles size={15} />
            YOUR JOURNEY, YOUR WAY
          </div>

          <h1 className="mt-7 text-[40px] font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[61px]">
            Travel Together.
            <br />
            <span className="text-[#38BDF8]">Explore More.</span>
            <br />
            Create Memories.
          </h1>

          <p className="mt-6 max-w-[490px] text-base leading-8 text-slate-500">
            Discover amazing destinations, plan unforgettable group trips,
            and manage shared expenses effortlessly. Everything your next
            adventure needs, all in one place.
          </p>

          {/* Search Form */}
          <form
            onSubmit={handleSearch}
            className="mt-8 flex max-w-[510px] items-center rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_12px_40px_rgba(15,23,42,0.08)] transition focus-within:border-[#38BDF8]"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
              <MapPin size={21} className="shrink-0 text-[#38BDF8]" />

              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where do you want to explore?"
                className="w-full min-w-0 bg-transparent py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>

            <button
              type="submit"
              aria-label="Search destinations"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8] text-white transition hover:bg-sky-500"
            >
              <Search size={21} />
            </button>
          </form>

          {/* Popular Destinations */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-slate-500">Popular:</span>

            {["Goa", "Manali", "Kerala", "Ladakh"].map((place) => (
              <button
                key={place}
                type="button"
                onClick={() => setDestination(place)}
                className="rounded-full bg-slate-100 px-3 py-1.5 font-medium text-slate-600 transition hover:bg-[#38BDF8]/10 hover:text-[#0284C7]"
              >
                {place}
              </button>
            ))}
          </div>

          {/* Trust Section */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <div className="flex -space-x-3">
              {[
                "photo-1535713875002-d1d0cf377fde",
                "photo-1494790108377-be9c29b29330",
                "photo-1500648767791-00dcc994a43e",
                "photo-1534528741775-53994a69daeb",
              ].map((photo) => (
                <img
                  key={photo}
                  src={`https://images.unsplash.com/${photo}?w=100`}
                  alt="WAYGO traveler"
                  className="h-11 w-11 rounded-full border-[3px] border-white object-cover shadow-sm"
                />
              ))}
            </div>

            <div>
              <div className="flex items-center gap-1">
                <span className="text-xl font-extrabold text-slate-900">
                  15K+
                </span>

                <CheckCircle2
                  size={16}
                  className="fill-[#38BDF8] text-white"
                />
              </div>

              <p className="text-xs font-medium text-slate-500">
                Travelers trust WAYGO
              </p>
            </div>
          </div>
        </div>

        {/* Right Image - Original Circle Design */}
        <div className="relative flex min-h-[360px] items-center justify-center sm:min-h-[480px] lg:min-h-[590px]">
          {/* Original Circle */}
          <div className="absolute right-4 top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full border border-[#38BDF8]/20 sm:h-[420px] sm:w-[420px] lg:right-0 lg:h-[510px] lg:w-[510px]" />

          {/* Circle Glow */}
          <div className="absolute right-10 top-1/2 h-[260px] w-[260px] -translate-y-1/2 rounded-full bg-[#38BDF8]/15 blur-2xl sm:h-[370px] sm:w-[370px] lg:right-10 lg:h-[440px] lg:w-[440px]" />

          {/* Traveler Image */}
          <img
            src={heroImage}
            alt="Travelers exploring their next adventure"
            className="relative z-10 h-auto w-full max-w-[470px] object-contain drop-shadow-[0_25px_30px_rgba(15,23,42,0.12)] sm:max-w-[550px] lg:max-w-[600px] lg:translate-x-6"
          />
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() =>
          document
            .getElementById("destinations-carousel")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="relative mx-auto mt-8 hidden items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-[#38BDF8] lg:flex"
      >
        Explore destinations
        <ArrowRight size={15} className="rotate-90" />
      </button>
    </section>
  );
}

export default Hero;