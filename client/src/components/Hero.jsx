import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";

import backgroundImage from "../assets/person-traveling-enjoying-their-vacation.webp";

function Hero() {
  const [destination, setDestination] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (!destination.trim()) {
      document
        .getElementById("destinations-carousel")
        ?.scrollIntoView({ behavior: "smooth" });

      return;
    }

    navigate(
      `/trips?destination=${encodeURIComponent(destination.trim())}`
    );
  };

  return (
    <section
      id="top"
      className="relative isolate -mt-26 min-h-[570px] overflow-hidden px-5 pb-6 pt-36 sm:px-8 lg:min-h-[650px] lg:px-16"
    >
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt="Traveler enjoying a vacation"
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/10" />
      </div>

      <div className="pointer-events-none absolute -right-32 top-20 h-[550px] w-[550px] rounded-full bg-[#38BDF8]/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-[480px] max-w-[1200px] items-center px-6 py-10 lg:min-h-[540px] lg:px-0 lg:py-12">
        <div className="relative z-10 max-w-[650px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-white/70 px-4 py-2 text-xs font-bold tracking-wide text-[#0284C7] backdrop-blur-sm">
           
            YOUR JOURNEY, YOUR WAY
          </div>

          <h1 className="mt-5 text-[40px] font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[61px]">
            Travel Together.
            <br />
            <span className="text-[#38BDF8]">Explore More.</span>
            <br />
            Create Memories.
          </h1>

          <p className="mt-4 max-w-[490px] text-base leading-7 text-slate-600">
            Discover amazing destinations, plan unforgettable group trips,
            and manage shared expenses effortlessly. Everything your next
            adventure needs, all in one place.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-6 flex max-w-[510px] items-center rounded-2xl border border-white/70 bg-white/85 p-2 shadow-[0_12px_40px_rgba(15,23,42,0.12)] backdrop-blur-md transition focus-within:border-[#38BDF8]"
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

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-slate-600">Popular:</span>

            {["Goa", "Manali", "Kerala", "Ladakh"].map((place) => (
              <button
                key={place}
                type="button"
                onClick={() => setDestination(place)}
                className="rounded-full border border-white/60 bg-white/65 px-3 py-1.5 font-medium text-slate-700 backdrop-blur-sm transition hover:bg-[#38BDF8]/15 hover:text-[#0284C7]"
              >
                {place}
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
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
                  className="h-10 w-10 rounded-full border-[3px] border-white object-cover shadow-sm"
                />
              ))}
            </div>

            <div>
              <div className="flex items-center gap-1">
                <span className="text-xl font-extrabold text-slate-950">
                  15K+
                </span>

                <CheckCircle2
                  size={16}
                  className="fill-[#38BDF8] text-white"
                />
              </div>

              <p className="text-xs font-medium text-slate-600">
                Travelers trust WAYGO
              </p>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() =>
          document
            .getElementById("destinations-carousel")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="relative mx-auto mt-2 hidden items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-[#38BDF8] lg:flex"
      >
        Explore destinations
        <ArrowRight size={15} className="rotate-90" />
      </button>
    </section>
  );
}

export default Hero;