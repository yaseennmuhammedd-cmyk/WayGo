import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";

export default function BlogGrid({ posts }) {
  return (
    <section
      id="latest-dispatches"
      className="bg-[#f8fafc] px-4 pb-16 pt-8 sm:px-8 lg:px-12 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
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

        {/* Blog Cards */}
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
            <h3 className="font-bold text-slate-800">No stories found</h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another category or search term.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group flex overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:shadow-xl md:flex-col md:hover:-translate-y-1"
              >
                {/* Image */}
                <Link
                  to={`/blog/${post.id}`}
                  className="relative block h-auto min-h-[175px] w-[38%] shrink-0 overflow-hidden sm:min-h-[190px] sm:w-[40%] md:h-52 md:min-h-0 md:w-full"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-1 text-[8px] font-bold text-slate-800 shadow-sm sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[10px]">
                    {post.category}
                  </span>
                </Link>

                {/* Content */}
                <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-5 md:p-5">
                  <div>
                    {/* Meta Information */}
                    <div className="flex flex-col gap-1 text-[9px] text-slate-500 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:text-[11px]">
                      <span className="flex items-center gap-1">
                        <MapPin
                          size={12}
                          className="shrink-0 text-sky-500"
                        />
                        <span className="truncate">{post.location}</span>
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock3
                          size={12}
                          className="shrink-0 text-sky-500"
                        />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <Link to={`/blog/${post.id}`}>
                      <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-snug text-[#111827] transition group-hover:text-sky-600 sm:mt-4 sm:text-lg">
                        {post.title}
                      </h3>
                    </Link>

                    {/* Description */}
                    <p className="mt-2 line-clamp-2 text-[10px] leading-5 text-slate-500 sm:line-clamp-3 sm:text-sm sm:leading-6">
                      {post.description}
                    </p>
                  </div>

                  {/* Author and Read More */}
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 sm:mt-5 sm:pt-4">
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-semibold text-slate-800 sm:text-xs">
                        {post.author}
                      </p>

                      <p className="mt-1 text-[9px] text-slate-400 sm:text-[10px]">
                        {post.date}
                      </p>
                    </div>

                    <Link
                      to={`/blog/${post.id}`}
                      aria-label={`Read ${post.title}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-sky-400 hover:text-slate-950 sm:h-9 sm:w-9"
                    >
                      <ArrowUpRight size={16} />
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