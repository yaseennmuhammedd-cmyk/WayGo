import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Can I use WAYGO for free?",
    answer:
      "Yes! WAYGO offers a Free plan that allows you to create one trip, join group trips, explore destinations and manage basic shared expenses.",
  },
  {
    question: "Can I upgrade my subscription?",
    answer:
      "Yes. You can upgrade from Starter to Standard or Premium whenever you need more features.",
  },
  {
    question: "What happens when my subscription expires?",
    answer:
      "Your account can return to the Free plan. Premium features will no longer be available, but your existing trip data should remain accessible according to your account's data policy.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes. You can cancel your subscription according to the cancellation terms. Your paid features remain available until the end of the active subscription period.",
  },
  {
    question: "Which plan is best for group travel?",
    answer:
      "The Standard plan is suitable for users who organize larger group trips and need unlimited trips, expense reports and group budget management.",
  },
];

function SubscriptionFAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="mx-auto mt-20 max-w-3xl text-left">
      <div className="mb-10 text-center">
        <span className="text-sm font-bold uppercase tracking-wider text-sky-500">
          Have Questions?
        </span>

        <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
          Frequently Asked Questions
        </h2>

        <p className="mt-3 text-sm text-slate-500 sm:text-base">
          Everything you need to know about WAYGO subscriptions.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = activeIndex === index;

          return (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <button
                onClick={() =>
                  setActiveIndex(isOpen ? null : index)
                }
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
              >
                <span className="text-sm font-bold text-[#111827] sm:text-base">
                  {faq.question}
                </span>

                <span className="shrink-0 text-sky-500">
                  {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 px-5 py-5 text-sm leading-7 text-slate-500 sm:px-6">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SubscriptionFAQ;