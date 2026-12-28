import itineraryIcon from "../assets/shared-itinerary.svg";
import splitIcon from "../assets/expense-split.svg";
import budgetIcon from "../assets/budget-tracking.svg";
import settlementIcon from "../assets/settlement.svg";

const features = [
  {
    icon: itineraryIcon,
    title: "Shared Itineraries",
    description:
      "Every stay, flight, and activity organized in one collaborative timeline.",
  },
  {
    icon: splitIcon,
    title: "Instant Fair Splits",
    description:
      "Zero hidden math — split bills evenly or by custom shares in one tap.",
  },
  {
    icon: budgetIcon,
    title: "Live Budget Tracking",
    description:
      "Watch your remaining group funds update automatically as expenses are logged.",
  },
  {
    icon: settlementIcon,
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
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-lg transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-white/[0.11]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-400/15 ring-1 ring-sky-400/30 transition duration-300 group-hover:scale-110 group-hover:bg-sky-400/25">
                  <img
                    src={feature.icon}
                    alt=""
                    className="h-7 w-7 object-contain"
                  />
                </div>

                <h3 className="mt-4 text-sm font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-300">
                  {feature.description}
                </p>
              </div>
            ))}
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
          </div>

          {/* Decorative Glow */}
          <div className="absolute -right-5 -top-5 -z-0 h-28 w-28 rounded-full bg-sky-400/20 blur-3xl" />
        </div>
      </div>
    </section>
  );
}

export default Features;