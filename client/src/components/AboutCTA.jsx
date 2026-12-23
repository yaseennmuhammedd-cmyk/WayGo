import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function AboutCTA() {
  return (
    <section className="bg-slate-50 px-6 py-16 lg:py-20">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-8 rounded-2xl border border-slate-200 bg-white p-7 shadow-xl sm:p-10 md:flex-row">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-sky-600">
            Ready To Go?
          </p>

          <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Let's Make Your Next Journey Unforgettable.
          </h2>

          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Plan Together. Explore More. Spend Smarter.
          </p>
        </div>

        <Link
          to="/register"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sky-400 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition hover:-translate-y-1 hover:bg-sky-300"
        >
          Explore WAYGO <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}