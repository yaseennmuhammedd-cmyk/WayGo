
import visionIcon from "../assets/vision-svgrepo-com.svg";
import missionIcon from "../assets/dart-mission-goal-success-svgrepo-com.svg";

const items = [
  {
    title: "Our Mission",
    description:
      "To make group travel planning simple, transparent and stress-free.",
    icon: missionIcon,
    dark: false,
  },
  {
    title: "Our Vision",
    description:
      "To connect people through memorable journeys and smarter travel experiences.",
    icon:visionIcon,
    dark: true,
  },
];

export default function MissionVision() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 px-6 py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`rounded-2xl border p-7 shadow-lg transition duration-300 hover:-translate-y-1 ${
                item.dark
                  ? "border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 text-white"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-sky-400">
  <img
    src={item.icon}
    alt={`${item.title} icon`}
    className="h-7 w-7 object-contain"
  />
</div>

              <h3 className="text-2xl font-bold">{item.title}</h3>

              <p
                className={`mt-3 max-w-md text-sm leading-7 ${
                  item.dark ? "text-white/70" : "text-slate-600"
                }`}
              >
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}