import { ArrowUpRight, MessageCircle } from "lucide-react";
import heroImage from "../assets/hikers-rock.webp";

export default function ContactHero() {
  return (
<section className="relative isolate -mt-28 min-h-[620px] overflow-hidden px-5 pb-16 pt-40 sm:px-8 lg:min-h-[800px] lg:px-16">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Beautiful travel destination"
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/10" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-widest text-sky-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            Contact WAYGO
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
            LET'S TALK ABOUT YOUR NEXT ADVENTURE.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">
            We're always happy to hear from you. Have questions, ideas or
            suggestions? Get in touch!
          </p>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-400 text-[#071827] shadow-lg shadow-sky-400/30">
              <MessageCircle size={22} />
            </div>

            <div>
              <p className="font-bold text-[#111827]">
                Under 24h Avg Reply
              </p>
              <p className="text-sm text-slate-600">
                Real Indian travel specialists ready to help your group
              </p>
            </div>

            <ArrowUpRight className="ml-2 text-sky-500" size={22} />
          </div>
        </div>
      </div>
    </section>
  );
}