import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  UserRound,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { blogPosts } from "../data/blogPosts";

export default function BlogDetails() {
  const { id } = useParams();

  const post = blogPosts.find((item) => item.id === Number(id));

  if (!post) {
    return (
      <div className="min-h-screen bg-[#f8fafc]">
        <Navbar />

        <div className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Article not found
          </h1>

          <p className="mt-3 text-slate-500">
            This travel story may have been moved or does not exist.
          </p>

          <Link
            to="/blog"
            className="mt-6 rounded-full bg-sky-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-sky-300"
          >
            Back to Blog
          </Link>
        </div>

        <Footer />
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter(
      (item) => item.id !== post.id && item.category === post.category
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />

      <main>
        {/* ARTICLE HEADER */}
        <section className="px-5 pb-12 pt-10 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-5xl">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-sky-500"
            >
              <ArrowLeft size={17} />
              Back to all stories
            </Link>

            <div className="mt-8">
              <span className="rounded-full bg-sky-100 px-4 py-2 text-xs font-bold text-sky-700">
                {post.category}
              </span>

              <h1 className="mt-6 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
                {post.title}
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
                {post.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-slate-200 py-5 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <UserRound size={17} className="text-sky-500" />
                  {post.author}
                </span>

                <span className="flex items-center gap-2">
                  <CalendarDays size={17} className="text-sky-500" />
                  {post.date}
                </span>

                <span className="flex items-center gap-2">
                  <Clock3 size={17} className="text-sky-500" />
                  {post.readTime}
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={17} className="text-sky-500" />
                  {post.location}
                </span>
              </div>
            </div>

            {/* FEATURED IMAGE */}
            <div className="mt-8 h-[280px] overflow-hidden rounded-3xl sm:h-[420px] lg:h-[500px]">
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* ARTICLE BODY */}
        <section className="px-5 pb-20 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1fr_260px]">
            <article className="min-w-0">
              <div className="space-y-10">
                {post.content.map((section, index) => (
                  <div key={index}>
                    <h2 className="text-2xl font-bold text-[#111827]">
                      {section.heading}
                    </h2>

                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph, paragraphIndex) => (
                        <p
                          key={paragraphIndex}
                          className="text-[15px] leading-8 text-slate-600"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* ARTICLE CTA */}
              <div className="mt-12 rounded-2xl bg-[#111827] p-7 text-white sm:p-9">
                <p className="text-sm font-semibold text-sky-400">
                  READY FOR YOUR NEXT ADVENTURE?
                </p>

                <h2 className="mt-3 text-2xl font-bold">
                  Don't just read about adventures. Go live them.
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Find your travel companions and start planning your next
                  journey with WAYGO.
                </p>

                <Link
                  to="/register"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
                >
                  Start Planning
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>

            {/* SIDEBAR */}
            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-slate-900">
                About this story
              </h3>

              <div className="mt-5 space-y-5 text-sm text-slate-600">
                <div>
                  <span className="block text-xs text-slate-400">
                    Category
                  </span>
                  <span className="mt-1 block font-semibold text-slate-800">
                    {post.category}
                  </span>
                </div>

                <div>
                  <span className="block text-xs text-slate-400">
                    Location
                  </span>
                  <span className="mt-1 block font-semibold text-slate-800">
                    {post.location}
                  </span>
                </div>

                <div>
                  <span className="block text-xs text-slate-400">
                    Written by
                  </span>
                  <span className="mt-1 block font-semibold text-slate-800">
                    {post.author}
                  </span>
                </div>
              </div>

              {relatedPosts.length > 0 && (
                <div className="mt-7 border-t border-slate-100 pt-6">
                  <h3 className="font-bold text-slate-900">
                    More in this category
                  </h3>

                  <div className="mt-4 space-y-5">
                    {relatedPosts.map((related) => (
                      <Link
                        key={related.id}
                        to={`/blog/${related.id}`}
                        className="group block"
                      >
                        <p className="text-sm font-semibold leading-6 text-slate-700 transition group-hover:text-sky-500">
                          {related.title}
                        </p>

                        <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-sky-600">
                          Read story
                          <ArrowRight size={13} />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </section>

        {/* MORE STORIES */}
        <section className="border-t border-slate-200 bg-white px-5 py-12 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 sm:flex-row">
            <div>
              <h2 className="text-2xl font-bold text-[#111827]">
                More travel inspiration?
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Explore more stories from the WAYGO community.
              </p>
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-400 hover:text-slate-950"
            >
              Explore All Stories
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}