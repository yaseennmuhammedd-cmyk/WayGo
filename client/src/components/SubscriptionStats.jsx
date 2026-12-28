import {
  Users,
  Crown,
  TrendingUp,
  UserCheck,
} from "lucide-react";

const stats = [
  {
    title: "Total Subscribers",
    value: "120",
    icon: Users,
    color: "bg-sky-100 text-sky-600",
  },
  {
    title: "Premium Users",
    value: "85",
    icon: Crown,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Free Users",
    value: "35",
    icon: UserCheck,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Monthly Revenue",
    value: "₹8,415",
    icon: TrendingUp,
    color: "bg-orange-100 text-orange-600",
  },
];

function SubscriptionStats() {
  return (
    <div className="mb-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon size={21} />
              </div>
            </div>

            <h2 className="mt-5 text-3xl font-extrabold text-[#111827]">
              {stat.value}
            </h2>
          </div>
        );
      })}
    </div>
  );
}

export default SubscriptionStats;