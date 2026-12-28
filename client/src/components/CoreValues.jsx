import simplicityIcon from "../assets/simplicity.svg";
import transparencyIcon from "../assets/transparency.svg";
import collaborationIcon from "../assets/collaboration.svg";
import explorationIcon from "../assets/exploration.svg";

const values = [
  {
    number: "01",
    title: "Simplicity",
    description:
      "Clean workflows that turn complex group logistics into effortless steps.",
    icon: simplicityIcon,
  },
  {
    number: "02",
    title: "Transparency",
    description:
      "Every shared expense and member balance is visible and crystal clear.",
    icon: transparencyIcon,
  },
  {
    number: "03",
    title: "Collaboration",
    description:
      "Everyone in the group has a voice in shaping plans and tracking costs.",
    icon: collaborationIcon,
  },
  {
    number: "04",
    title: "Exploration",
    description:
      "Built to inspire more adventures with the people who matter most.",
    icon: explorationIcon,
  },
];

export default function CoreValues() {
  return (
    <section id="our-values" className="bg-white px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-sky-600">
          What Guides Us
        </p>

        <h2 className="mb-10 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          Our Core Values
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.number}
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 ring-1 ring-slate-800 transition duration-300 group-hover:scale-110">
                  <img
                    src={value.icon}
                    alt={value.title}
                    className="h-7 w-7 object-contain"
                  />
                </div>

                <span className="text-xs font-bold text-slate-400">
                  {value.number}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                {value.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}