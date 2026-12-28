import { useState } from "react";
import { Search, Crown } from "lucide-react";

const initialUsers = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    plan: "Premium",
    date: "Dec 10, 2026",
    expiry: "Jan 10, 2027",
    status: "Active",
  },
  {
    id: 2,
    name: "Ali Khan",
    email: "ali@gmail.com",
    plan: "Free",
    date: "Dec 12, 2026",
    expiry: "-",
    status: "Active",
  },
  {
    id: 3,
    name: "John Mathew",
    email: "john@gmail.com",
    plan: "Premium",
    date: "Nov 20, 2026",
    expiry: "Dec 20, 2026",
    status: "Expired",
  },
  {
    id: 4,
    name: "Arun Kumar",
    email: "arun@gmail.com",
    plan: "Premium",
    date: "Dec 15, 2026",
    expiry: "Jan 15, 2027",
    status: "Active",
  },
];

function SubscriptionTable() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");

  const toggleStatus = (id) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active" ? "Expired" : "Active",
            }
          : user
      )
    );
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            Subscription Users
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            View and manage user membership details.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3">
          <Search size={18} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm outline-none sm:w-48"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Plan</th>
              <th className="px-6 py-4">Start Date</th>
              <th className="px-6 py-4">Expiry Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50">
                <td className="px-6 py-5">
                  <p className="font-semibold text-[#111827]">
                    {user.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {user.email}
                  </p>
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      user.plan === "Premium"
                        ? "bg-sky-100 text-sky-600"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {user.plan === "Premium" && <Crown size={13} />}
                    {user.plan}
                  </span>
                </td>

                <td className="px-6 py-5 text-sm text-slate-500">
                  {user.date}
                </td>

                <td className="px-6 py-5 text-sm text-slate-500">
                  {user.expiry}
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-500"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                <td className="px-6 py-5">
                  {user.plan === "Premium" && (
                    <button
                      onClick={() => toggleStatus(user.id)}
                      className="text-xs font-semibold text-[#38BDF8] hover:text-sky-600"
                    >
                      {user.status === "Active"
                        ? "Deactivate"
                        : "Activate"}
                    </button>
                  )}
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="px-6 py-10 text-center text-sm text-slate-400"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SubscriptionTable;