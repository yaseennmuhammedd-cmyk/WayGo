import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { blogPosts } from "../data/blogPosts";

export default function BlogHero() {
  const featuredPost = blogPosts[0];

  return (
    <section className="bg-[#f8fafc] px-5 pb-8 pt-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 grid items-end gap-5 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">
              WAYGO TRAVEL JOURNAL
            </p>

            <h1 className="mt-2 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-[42px]">
              Routes, real budgets &amp;
              <br className="hidden sm:block" /> group stories across India.
            </h1>
          </div>

          <p className="max-w-md pb-1 text-sm leading-6 text-slate-600 md:ml-auto lg:text-base">
            Tested itineraries, per-person cost breakdowns, and practical tips
            from crews who planned and split every rupee together.
          </p>
        </div>

        <article className="grid overflow-hidden rounded-[22px] border border-slate-800/10 bg-[#111827] shadow-[0_12px_30px_rgba(15,23,42,0.16)] lg:grid-cols-2">
          <div className="relative min-h-[280px] lg:min-h-[350px]">
            <img
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85"
              alt="Himalayan mountain landscape"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-sky-400 px-3 py-1.5 text-[11px] font-bold text-slate-950">
              <Sparkles size={13} />
              Featured Guide
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 text-white sm:p-8 lg:p-7 xl:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-wide text-slate-300">
                <span>Himalayas</span>
                <span>·</span>
                <span>7 min read</span>
                <span>·</span>
                <span className="text-sky-400">₹24,500 / person</span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                The Complete 6-Day Leh Ladakh Group Road Trip &amp; Budget
                Breakdown
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                How five friends mapped Nubra Valley, Pangong Tso, and Khardung
                La while splitting permits, fuel, and cosy homestays without a
                spreadsheet headache.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="Ananya Verma"
                  className="h-10 w-10 rounded-full border border-white/20 object-cover"
                />

                <div>
                  <p className="text-xs font-semibold text-white">
                    Ananya Verma
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Jan 18, 2026
                  </p>
                </div>
              </div>

              <Link
                to={`/blog/${featuredPost.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-3 text-xs font-bold text-slate-950 transition hover:bg-sky-300"
              >
                Read Full Guide
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}