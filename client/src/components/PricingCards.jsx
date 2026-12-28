import { useState, useRef } from "react";
import {
  Check,
  Sparkles,
  Rocket,
  Crown,
  Star,
  Gift,
} from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "/forever",
    description: "Perfect for trying WAYGO and planning simple trips.",
    icon: Gift,
    features: [
      "Create 1 trip",
      "Join group trips",
      "Explore destinations",
      "Add trip dates and details",
      "Basic expense splitting",
    ],
    button: "Get Started",
    popular: false,
    free: true,
  },
  {
    name: "Starter",
    price: "₹99",
    period: "/month",
    description: "For travellers who regularly plan trips with friends.",
    icon: Rocket,
    features: [
      "Create up to 3 trips",
      "Join unlimited group trips",
      "Add up to 5 members per trip",
      "Manage trip itineraries",
      "Track shared expenses",
      "View trip budgets",
    ],
    button: "Choose Starter",
    popular: false,
    free: false,
  },
  {
    name: "Standard",
    price: "₹199",
    period: "/month",
    description: "For users who organize larger group trips.",
    icon: Star,
    features: [
      "Unlimited trip creation",
      "Unlimited group members",
      "Advanced expense tracking",
      "Detailed expense reports",
      "Manage group budgets",
      "Download expense reports",
    ],
    button: "Choose Standard",
    popular: true,
    free: false,
  },
  {
    name: "Premium",
    price: "₹299",
    period: "/month",
    description: "Enjoy additional features for a better travel experience.",
    icon: Crown,
    features: [
      "Everything in Standard",
      "Advanced expense analytics",
      "Custom budget categories",
      "Priority customer support",
      "Ad-free experience",
    ],
    button: "Choose Premium",
    popular: false,
    free: false,
  },
];

function PricingCards() {
  const [activePlan, setActivePlan] = useState(2);
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const cards = container.querySelectorAll(".pricing-card");

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();

      const distance = Math.abs(
        rect.left +
          rect.width / 2 -
          (container.getBoundingClientRect().left +
            container.getBoundingClientRect().width / 2)
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActivePlan(closestIndex);
  };

  const handleChoosePlan = (planName) => {
    if (planName === "Free") {
      alert("You can continue using the Free plan!");
      return;
    }

    alert(
      `${planName} subscription payment integration will be available soon!`
    );
  };

  const renderCard = (plan, index) => {
    const Icon = plan.icon;
    const isActive = activePlan === index;

    const darkCard = !plan.free;

    return (
      <div
        key={plan.name}
        className={`pricing-card relative mt-4 flex flex-col rounded-3xl border p-6 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
          darkCard
            ? "border-slate-700 bg-[#111827] text-white shadow-lg hover:border-[#38BDF8]"
            : "border-slate-200 bg-white text-[#111827] shadow-md hover:border-[#38BDF8]"
        } ${
          isActive && !plan.free
            ? "border-[#38BDF8] shadow-xl shadow-sky-500/10"
            : ""
        }`}
      >
        {plan.popular && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#38BDF8] px-5 py-1.5 text-xs font-bold text-[#071827]">
            MOST POPULAR
          </span>
        )}

        <div
          className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${
            darkCard
              ? "bg-[#38BDF8]/15 text-[#38BDF8]"
              : "bg-sky-100 text-sky-500"
          }`}
        >
          <Icon size={25} />
        </div>

        <h3 className="text-2xl font-bold">{plan.name}</h3>

        <p
          className={`mt-2 min-h-[72px] text-sm leading-6 ${
            darkCard ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {plan.description}
        </p>

        <div className="mb-6 mt-5 flex items-end gap-1">
          <span className="text-4xl font-extrabold">{plan.price}</span>

          <span
            className={`pb-1 text-sm ${
              darkCard ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {plan.period}
          </span>
        </div>

        <div
          className={`mb-6 border-t ${
            darkCard ? "border-white/10" : "border-slate-200"
          }`}
        />

        <p className="mb-4 text-sm font-bold">
          What you can do:
        </p>

        <ul className="mb-8 flex-1 space-y-4">
          {plan.features.map((feature, featureIndex) => (
            <li
              key={featureIndex}
              className="flex items-start gap-3 text-sm"
            >
              <Check
                size={18}
                className="mt-0.5 shrink-0 text-[#38BDF8]"
              />

              <span className={darkCard ? "text-slate-300" : "text-slate-600"}>
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <button
          onClick={() => handleChoosePlan(plan.name)}
          className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
            isActive
              ? "bg-[#38BDF8] text-[#071827] shadow-sky-500/20 hover:bg-sky-300"
              : darkCard
                ? "bg-white text-[#111827] hover:bg-[#38BDF8] hover:text-[#071827]"
                : "bg-[#111827] text-white hover:bg-[#38BDF8] hover:text-[#071827]"
          }`}
        >
          {plan.button}
         
        </button>
      </div>
    );
  };

  return (
    <div className="relative mt-12">
      {/* Mobile Swipe */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-visible px-1 pb-6 scrollbar-hide md:hidden"
      >
        {plans.map((plan, index) => (
          <div
            key={plan.name}
            className="w-[88%] min-w-[88%] snap-center"
          >
            {renderCard(plan, index)}
          </div>
        ))}
      </div>

      {/* Mobile Indicators */}
      <div className="mb-5 flex justify-center gap-2 md:hidden">
        {plans.map((plan, index) => (
          <button
            key={plan.name}
            onClick={() => {
              const card = scrollRef.current?.children[index];

              card?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "center",
              });

              setActivePlan(index);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              activePlan === index
                ? "w-7 bg-[#38BDF8]"
                : "w-2 bg-slate-300"
            }`}
            aria-label={`Show ${plan.name} plan`}
          />
        ))}
      </div>

      <p className="mb-4 text-center text-xs font-medium text-slate-400 md:hidden">
        Swipe to explore all plans →
      </p>

      {/* Desktop Grid */}
      <div className="hidden gap-7 md:grid md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan, index) => renderCard(plan, index))}
      </div>
    </div>
  );
}

export default PricingCards;