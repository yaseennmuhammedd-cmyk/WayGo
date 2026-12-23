import {
  CalendarDays,
  Split,
  Wallet,
  Users,
} from "lucide-react";

const advantages = [
  {
    title: "Easy trip organization",
    description:
      "Keep destinations, dates, and daily schedules structured in one shared hub.",
    icon: CalendarDays,
  },
  {
    title: "Transparent expense sharing",
    description:
      "Automatic per-member split calculations remove guesswork and money friction.",
    icon: Split,
  },
  {
    title: "Smart budget tracking",
    description:
      "Monitor total trip spend and remaining budget at any moment during the journey.",
    icon: Wallet,
  },
  {
    title: "Hassle-free group collaboration",
    description:
      "Invite friends effortlessly and keep every trip detail accessible from any device.",
    icon: Users,
  },
];

export default function WhyChooseWaygo() {
  return (
    <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-sky-400">
          The WAYGO Advantage
        </p>

        <h2 className="mb-10 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Why Choose WAYGO?
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {advantages.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 transition duration-300 hover:border-sky-400/40 hover:bg-white/[0.10]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-400 text-slate-950">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/65">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}