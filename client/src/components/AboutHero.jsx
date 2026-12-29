import { Users, MoveRight } from "lucide-react";
import heroImage from "../assets/man-holding-map-guiding-his-friends-road-trip.webp";

export default function AboutHero() {
  return (
   <section className="relative isolate -mt-26 min-h-[650px] overflow-hidden px-5 pb-16 pt-40 sm:px-8 lg:min-h-[760px] lg:px-16">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Friends planning a group trip"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/10" />
      </div>

      <div className="relative mx-auto flex min-h-[540px] max-w-[1200px] items-center px-6 py-20 lg:px-0">
        <div className="max-w-[650px]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-bold tracking-widest text-sky-700">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            ABOUT WAYGO
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
            MAKING EVERY JOURNEY
            <br />
            BETTER, TOGETHER.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            Travel should be about creating memories, not worrying about
            plans and expenses.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-400 text-slate-950 shadow-lg shadow-sky-400/30">
              <Users size={23} />
            </div>

            <div>
              <p className="font-bold text-slate-900">
                15,000+ Group Trips Planned
              </p>
              <p className="text-sm text-slate-500">
                Shared itineraries & fair expense splits worldwide
              </p>
            </div>
          </div>

          <a
            href="#our-story"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-sky-600 transition hover:gap-4"
          >
            Discover our story <MoveRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}