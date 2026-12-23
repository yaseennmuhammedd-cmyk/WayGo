import { ArrowUpRight } from "lucide-react";
import heroImage from "../assets/traveling-with-off-road-car.jpg";

export default function OurStory() {
  return (
    <section id="our-story" className="bg-white px-6 py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2">
        <div className="group relative">
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl bg-sky-100" />

          <div className="relative overflow-hidden rounded-2xl shadow-xl">
            <img
              src={heroImage}
              alt="Traveling with an off-road car"
              className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[370px]"
            />
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-sky-600">
            Our Story
          </p>

          <h2 className="max-w-lg text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Built for friends who love exploring together
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            WAYGO was created to simplify group travel. We bring trip
            planning, group collaboration, budget management and expense
            sharing together in one convenient platform.
          </p>

          <a
            href="#our-values"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-sky-600 transition hover:gap-3"
          >
            What guides us <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}