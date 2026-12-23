import { Mail, Phone, MapPin } from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Support",
    description: "We reply within 24 hours",
    value: "support@waygo.app",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Mon–Fri, 9:00 AM – 6:00 PM",
    value: "+91 80 4568 2910",
  },
  {
    icon: MapPin,
    title: "Location",
    description: "WAYGO India Travel Hub",
    value: "Bengaluru, India",
  },
];

export default function ContactInfo() {
  return (
    <section className="bg-gradient-to-r from-[#111827] to-[#172b40] px-5 py-14 text-white sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
            Direct Support
          </p>

          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Reach Our Travel Team Anytime
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.11]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-400 text-[#071827] shadow-lg shadow-sky-400/20">
                  <Icon size={21} />
                </div>

                <div>
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-300">
                    {item.description}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-sky-400">
                    {item.value}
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