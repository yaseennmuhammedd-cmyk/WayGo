import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="bg-slate-50 px-5 py-14 sm:px-8 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-500">
            Start Exploring
          </p>

          <h2 className="mt-3 max-w-xl text-3xl font-extrabold leading-tight text-[#111827] sm:text-4xl">
            Your Journey Starts With a Conversation.
          </h2>

          <p className="mt-3 text-sm text-slate-500">
            Plan Together. Explore More. Spend Smarter.
          </p>
        </div>

        <Link
          to="/register"
          className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#38BDF8] px-7 py-3.5 text-sm font-bold text-[#071827] shadow-lg shadow-sky-400/25 transition hover:-translate-y-1 hover:bg-sky-300"
        >
          Explore Destinations
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}