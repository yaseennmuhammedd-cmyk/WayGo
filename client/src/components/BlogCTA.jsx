import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function BlogCTA() {
  return (
    <section className="bg-[#f8fafc] px-5 pb-20 sm:px-8 lg:px-16">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#030712] px-7 py-14 sm:px-12 lg:px-16 lg:py-16">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute -bottom-32 left-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400">
              <Mail size={18} />
              Stay inspired
            </span>

            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Your next adventure starts with a story.
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Ready to stop dreaming and start exploring? Find your travel
              companions and plan your next journey with WAYGO.
            </p>
          </div>

          <Link
            to="/register"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-sky-400 px-7 py-4 font-bold text-[#030712] transition hover:bg-sky-300"
          >
            Start your journey
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}