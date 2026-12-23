import { Search } from "lucide-react";

const categories = [
  "All Stories",
  "Itineraries",
  "Budget Hacks",
  "Kerala & South",
  "Heritage",
];

export default function BlogCategories({
  activeCategory,
  onSelect,
  searchQuery,
  onSearchChange,
}) {
  return (
    <section className="bg-[#f8fafc] px-5 py-3 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-[20px] border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onSelect(category)}
              className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                activeCategory === category
                  ? "bg-[#111827] text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex min-w-0 items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 sm:w-[270px]">
          <Search size={15} className="shrink-0 text-slate-400" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Jaipur, Kerala, budget..."
            className="w-full min-w-0 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
          />
        </div>
      </div>
    </section>
  );
}