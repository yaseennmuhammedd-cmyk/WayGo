import { useNavigate } from "react-router-dom";
import { ArrowLeft, Crown } from "lucide-react";
import SubscriptionStats from "../components/SubscriptionStats";
import SubscriptionTable from "../components/SubscriptionTable";

function AdminSubscriptions() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 px-5 pb-12 pt-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-7 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#38BDF8]"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mb-9">
          <div className="flex items-center gap-2 text-[#38BDF8]">
            <Crown size={22} />
            <span className="font-semibold">WAYGO Admin</span>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold text-[#111827]">
            Subscription Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Monitor premium memberships and subscription activity.
          </p>
        </div>

        <SubscriptionStats />
        <SubscriptionTable />
      </div>
    </div>
  );
}

export default AdminSubscriptions;