import { Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PricingCards from "../components/PricingCards";
import SubscriptionFAQ from "../components/SubscriptionFAQ";

function Subscription() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

     <section className="px-5 pb-16 pt-20 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-600">
          
            WAYGO Membership
          </span>

          <h1 className="mt-4 text-4xl font-extrabold text-[#111827] sm:text-5xl">
            Travel More. Experience More.
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            Choose a plan that fits your travel needs. Plan trips, manage
            expenses and enjoy more adventures with WAYGO.
          </p>

          <PricingCards />

          <SubscriptionFAQ />
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Subscription;