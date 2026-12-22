import {
  Route,
  Split,
  Wallet,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Route,
    title: "Shared Itineraries",
    description:
      "Every stay, flight, and activity organized in one collaborative timeline.",
  },
  {
    icon: Split,
    title: "Instant Fair Splits",
    description:
      "Zero hidden math — split bills evenly or by custom shares in one tap.",
  },
  {
    icon: Wallet,
    title: "Live Budget Tracking",
    description:
      "Watch your remaining group funds update automatically as expenses are logged.",
  },
  {
    icon: ShieldCheck,
    title: "One-Tap Settlements",
    description:
      "Clear summaries of who owes whom, with minimal transfers at trip end.",
  },
];

function Features() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-gradient-to-br from-[#101827] to-[#142b40] px-5 py-20 text-white sm:px-8 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* Left Content */}
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-sky-400">
            Why Go With WAYGO
          </span>

          <h2 className="mt-5 max-w-xl text-3xl font-extrabold leading-tight sm:text-4xl">
            Experience Stress-Free,
            <br />
            Unforgettable Group Journeys
            <br />
            With Smart Planning
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
            We handle every detail of your shared itinerary and group expense
            tracking, ensuring a smooth and fair trip from start to settlement.
          </p>

          {/* Feature Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-lg transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-white/[0.11]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-400 text-[#071426] shadow-lg shadow-sky-400/20 transition group-hover:scale-110">
                    <Icon size={21} />
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-300">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
              alt="Friends planning a group trip together"
              className="h-[350px] w-full object-cover sm:h-[430px]"
            />

            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#071426]/70 via-transparent to-transparent" />

            {/* Image Bottom Info */}
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-white/20 bg-[#111827]/80 p-4 backdrop-blur-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-sky-400" />
                <span className="text-xs font-semibold text-white">
                  Real-time group sync
                </span>
              </div>

              <span className="text-xs font-bold text-sky-400">
                100% Transparent
              </span>
            </div>
          </div>

          {/* Decorative Glow */}
          <div className="absolute -right-5 -top-5 -z-0 h-28 w-28 rounded-full bg-sky-400/20 blur-3xl" />
        </div>
      </div>
    </section>
  );
}

export default Features;