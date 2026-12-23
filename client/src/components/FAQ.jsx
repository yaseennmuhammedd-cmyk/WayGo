import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Plus, Minus, MessageCircle, ArrowUpRight } from "lucide-react";

const faqs = [
  {
    question: "What is WAYGO?",
    answer:
      "WAYGO is a smart group travel planning platform that helps you plan trips, organize itineraries, manage budgets, and split expenses with friends — all in one place.",
  },
  {
    question: "How can I create a group trip?",
    answer:
      "Simply create an account, start a new trip, add your destination and travel dates, and invite your friends to join your travel group.",
  },
  {
    question: "How does expense splitting work?",
    answer:
      "Add your group expenses to WAYGO and the platform automatically calculates each member's share, making it easy to track who owes whom.",
  },
  {
    question: "Can we split expenses unequally?",
    answer:
      "Yes! You can divide expenses equally or assign custom amounts to different members based on their participation.",
  },
  {
    question: "Can I track our group budget?",
    answer:
      "Yes. WAYGO helps you monitor total trip expenses, individual contributions, and remaining budgets so everyone stays informed.",
  },
  {
    question: "Is WAYGO free to use?",
    answer:
      "WAYGO is designed to make group travel easier and more affordable. You can explore its available features after creating your account.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);
  const location = useLocation();

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const isContactActive = location.pathname === "/contact";

  return (
    <section id="faq" className="bg-white px-5 py-20 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block rounded-full bg-sky-50 px-5 py-2 text-sm font-semibold text-[#38BDF8]">
            Got Questions?
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Frequently Asked{" "}
            <span className="text-[#38BDF8]">Questions</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Everything you need to know about planning trips and sharing
            expenses with WAYGO.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left Contact Card */}
          <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#38BDF8] to-sky-600 p-8 text-white sm:p-10">
            <div>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <MessageCircle size={28} />
              </div>

              <h3 className="text-3xl font-bold">
                Still have questions?
              </h3>

              <p className="mt-4 leading-7 text-sky-50">
                Can't find the answer you're looking for? Our team is here
                to help you plan your next unforgettable journey.
              </p>
            </div>

            <Link
              to="/contact"
              className={`mt-10 inline-flex w-fit items-center gap-3 rounded-full px-6 py-3 font-semibold transition duration-300 ${
                isContactActive
                  ? "bg-slate-950 text-white"
                  : "bg-white text-[#0284C7] hover:bg-sky-50"
              }`}
            >
              Contact Us
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-sky-200 bg-sky-50/60 shadow-md shadow-sky-100/50"
                      : "border-slate-200 bg-white hover:border-sky-200"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span
                      className={`text-base font-semibold sm:text-lg ${
                        isOpen ? "text-[#0284C7]" : "text-slate-800"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                        isOpen
                          ? "bg-[#38BDF8] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 leading-7 text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;