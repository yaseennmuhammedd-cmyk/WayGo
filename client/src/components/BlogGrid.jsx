import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";

export default function BlogGrid({ posts }) {
  return (
    <section
      id="latest-dispatches"
      className="bg-[#f8fafc] px-5 pb-20 pt-8 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-[#111827] sm:text-2xl">
              Latest Dispatches
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Stories, routes and travel inspiration from our community.
            </p>
          </div>

          <span className="text-xs font-medium text-slate-500">
            Showing {posts.length} {posts.length === 1 ? "story" : "stories"}
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
            <h3 className="font-bold text-slate-800">No stories found</h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another category or search term.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Link
                  to={`/blog/${post.id}`}
                  className="relative block h-52 overflow-hidden"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-slate-800 shadow-sm">
                    {post.category}
                  </span>
                </Link>

                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin size={13} className="text-sky-500" />
                      {post.location}
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock3 size={13} className="text-sky-500" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link to={`/blog/${post.id}`}>
                    <h3 className="mt-4 text-lg font-bold leading-snug text-[#111827] transition group-hover:text-sky-600">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
                    {post.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-800">
                        {post.author}
                      </p>

                      <p className="mt-1 text-[10px] text-slate-400">
                        {post.date}
                      </p>
                    </div>

                    <Link
                      to={`/blog/${post.id}`}
                      aria-label={`Read ${post.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-sky-400 hover:text-slate-950"
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}