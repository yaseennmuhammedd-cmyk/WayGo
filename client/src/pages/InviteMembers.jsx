import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import emailjs from "@emailjs/browser";
import {
  ArrowLeft,
  Search,
  X,
  UserPlus,
  Send,
  Users,
  CheckCircle2,
  MapPin,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import { sampleUsers, sampleTrips } from "../data/invitationData";

function InviteMembers() {
  const navigate = useNavigate();
  const { tripId } = useParams();

  const trip = sampleTrips.find(
    (item) => item.id === Number(tripId)
  );

  const currentUserId = 1;
  const [customUsers, setCustomUsers] = useState(() => {
  try {
    return JSON.parse(
      localStorage.getItem("waygoCustomInviteUsers") || "[]"
    );
  } catch {
    return [];
  }
});

const [showAddUser, setShowAddUser] = useState(false);
const [newUserName, setNewUserName] = useState("");
const [newUserEmail, setNewUserEmail] = useState("");
const [addUserError, setAddUserError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [sending, setSending] = useState(false);
const [errorMessage, setErrorMessage] = useState("");

  const existingInvitations = JSON.parse(
    localStorage.getItem("waygoInvitations") || "[]"
  );

  const alreadyInvited = existingInvitations
    .filter(
      (invitation) =>
        invitation.tripId === Number(tripId) &&
        invitation.status === "pending"
    )
    .map((invitation) => invitation.to.id);

 const allUsers = [...sampleUsers, ...customUsers];

const availableUsers = allUsers.filter((user) => {
  const matches =
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase()) ||
    user.username.toLowerCase().includes(search.toLowerCase());

  return (
    user.id !== currentUserId &&
    !alreadyInvited.includes(user.id) &&
    !selectedUsers.some((selected) => selected.id === user.id) &&
    matches
  );
});

const handleAddUser = (e) => {
  e.preventDefault();
  setAddUserError("");

  const name = newUserName.trim();
  const email = newUserEmail.trim().toLowerCase();

  if (!name || !email) {
    setAddUserError("Please enter both name and email.");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    setAddUserError("Please enter a valid email address.");
    return;
  }

  const emailExists = [...sampleUsers, ...customUsers].some(
    (user) => user.email.toLowerCase() === email
  );

  if (emailExists) {
    setAddUserError("This email address already exists.");
    return;
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    username: `@${email.split("@")[0]}`,
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name
    )}&background=38BDF8&color=030712`,
  };

  const updatedUsers = [...customUsers, newUser];

  setCustomUsers(updatedUsers);

  localStorage.setItem(
    "waygoCustomInviteUsers",
    JSON.stringify(updatedUsers)
  );

  setNewUserName("");
  setNewUserEmail("");
  setShowAddUser(false);
  setSearch("");
  setSuccess(false);
};

  const handleSelect = (user) => {
    setSelectedUsers((prev) => [...prev, user]);
    setSuccess(false);
  };

  const handleRemove = (id) => {
    setSelectedUsers((prev) =>
      prev.filter((user) => user.id !== id)
    );
  };

  // Save invitations and open SMS app
  const handleSend = async () => {
  if (!selectedUsers.length || sending) return;

  setSending(true);
  setSuccess(false);
  setErrorMessage("");

  const sender = sampleUsers.find(
    (item) => item.id === currentUserId
  );

  const sentInvitations = [];

  try {
    for (const user of selectedUsers) {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          to_email: user.email,
          to_name: user.name,
          from_name: sender.name,
          trip_name: trip.name,
          destination: trip.destination,
          start_date: trip.startDate,
          end_date: trip.endDate,
          personal_message:
            message.trim() || "Let's travel together!",
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      const invitation = {
        id: Date.now() + user.id,
        tripId: Number(tripId),
        trip: trip.name,
        from: sender,
        to: user,
        message,
        status: "sent",
        createdAt: new Date().toISOString(),
      };

      sentInvitations.push(invitation);

      // Save each successfully sent invitation
      const saved = JSON.parse(
        localStorage.getItem("waygoInvitations") || "[]"
      );

      localStorage.setItem(
        "waygoInvitations",
        JSON.stringify([...saved, invitation])
      );

      // EmailJS allows one send request per second
      await new Promise((resolve) =>
        setTimeout(resolve, 1100)
      );
    }

    setSuccess(true);
    setSelectedUsers([]);
    setMessage("");
    setSearch("");

  } catch (error) {
    console.error("Email sending error:", error);

    setErrorMessage(
      `${sentInvitations.length} of ${selectedUsers.length} invitations sent. Please check your EmailJS configuration and try again.`
    );

  } finally {
    setSending(false);
  }
};

  if (!trip) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-slate-900">
            Trip Not Found
          </h2>

          <button
            onClick={() => navigate("/trips")}
            className="rounded-full bg-sky-400 px-6 py-3 font-bold text-slate-950"
          >
            Back to Trips
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#F7FAFC]">
      {/* Background Decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-sky-200/30 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-blue-100/40 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-9 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-sky-300 hover:text-sky-500"
        >
          <ArrowLeft size={17} />
          Back to Trips
        </button>

        {/* Heading */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-sky-500">
            Travel Together
          </div>

          <h1 className="text-4xl font-black tracking-tight text-[#030712] sm:text-5xl">
            Good trips are better
            <br />
            <span className="text-sky-400">
              with good company.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-slate-500">
            Bring your favorite people along. Invite friends and
            start planning your next unforgettable adventure together.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left: Trip Card */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-xl shadow-slate-200/40">
              <div className="relative h-72 overflow-hidden">
                <img
                  src={trip.image}
                  alt={trip.name}
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/20 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
                  YOUR UPCOMING TRIP
                </span>

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80">
                    <MapPin size={16} />
                    {trip.destination}
                  </p>

                  <h2 className="text-3xl font-black text-white">
                    {trip.name}
                  </h2>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <CalendarDays
                      size={20}
                      className="mb-3 text-sky-500"
                    />

                    <p className="text-xs font-medium text-slate-400">
                      Starting Date
                    </p>

                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {new Date(
                        trip.startDate
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <Users
                      size={20}
                      className="mb-3 text-sky-500"
                    />

                    <p className="text-xs font-medium text-slate-400">
                      Trip Members
                    </p>

                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {trip.members}/{trip.maxMembers} People
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">
                      Available Spots
                    </span>

                    <span className="font-bold text-sky-500">
                      {Math.max(
                        0,
                        trip.maxMembers - trip.members
                      )}{" "}
                      Spots
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-sky-400"
                      style={{
                        width: `${Math.min(
                          100,
                          (trip.members / trip.maxMembers) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Small Info Card */}
            <div className="rounded-[24px] border border-sky-100 bg-sky-50/70 p-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-sky-500 shadow-sm">
                  <Users size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Make memories together
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Invite your friends to share the experience,
                    explore new places and enjoy the journey together.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Invitation Form */}
          <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-8">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-sky-500">
                  INVITATION FORM
                </span>

                <h2 className="mt-2 text-2xl font-black text-slate-900">
                  Invite your friends
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Find your friends and add them to your trip.
                </p>
              </div>
<button
  type="button"
  onClick={() => {
    setShowAddUser(!showAddUser);
    setAddUserError("");
  }}
  title="Add a new user"
  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-500 transition hover:bg-sky-400 hover:text-slate-950"
>
  <UserPlus size={23} />
</button>
            </div>
            {showAddUser && (
  <form
    onSubmit={handleAddUser}
    className="mb-6 rounded-2xl border border-sky-100 bg-sky-50/60 p-5"
  >
    <div className="mb-4 flex items-center justify-between">
      <h3 className="font-bold text-slate-900">
        Add a new person
      </h3>

      <button
        type="button"
        onClick={() => setShowAddUser(false)}
        className="text-slate-400 transition hover:text-red-500"
      >
        <X size={19} />
      </button>
    </div>

    <div className="space-y-3">
      <input
        type="text"
        value={newUserName}
        onChange={(e) => setNewUserName(e.target.value)}
        placeholder="Enter person's name"
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
      />

      <input
        type="email"
        value={newUserEmail}
        onChange={(e) => setNewUserEmail(e.target.value)}
        placeholder="Enter email address"
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
      />

      {addUserError && (
        <p className="text-sm font-medium text-red-500">
          {addUserError}
        </p>
      )}

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
      >
        <UserPlus size={17} />
        Add User
      </button>
    </div>
  </form>
)}

            {/* Search */}
            <label className="mb-3 block text-sm font-bold text-slate-800">
              Search people
            </label>

            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Enter name, username or email..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
              />
            </div>

            {/* User List */}
            <div className="mt-5 space-y-2">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Suggested people
                </p>

                <span className="text-xs text-slate-400">
                  {availableUsers.length} people
                </span>
              </div>

              {availableUsers.length > 0 ? (
                availableUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-transparent p-3 transition hover:border-sky-100 hover:bg-sky-50/60"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-sm"
                      />

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-slate-800">
                          {user.name}
                        </h3>

                        <p className="truncate text-xs text-slate-400">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelect(user)}
                      className="flex shrink-0 items-center gap-1.5 rounded-full bg-sky-50 px-4 py-2 text-xs font-bold text-sky-600 transition hover:bg-sky-400 hover:text-slate-950"
                    >
                      <UserPlus size={15} />
                      Add
                    </button>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl bg-slate-50 py-8 text-center">
                  <Users
                    size={28}
                    className="mx-auto mb-2 text-slate-300"
                  />

                  <p className="text-sm font-semibold text-slate-500">
                    No people found
                  </p>
                </div>
              )}
            </div>

            {/* Selected Friends */}
            {selectedUsers.length > 0 && (
              <div className="mt-7 border-t border-slate-100 pt-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-800">
                    Selected friends
                  </h3>

                  <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-600">
                    {selectedUsers.length} Selected
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedUsers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 py-1.5 pl-2 pr-3"
                    >
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-7 w-7 rounded-full object-cover"
                      />

                      <span className="text-xs font-bold text-slate-700">
                        {user.name}
                      </span>

                      <button
                        onClick={() => handleRemove(user.id)}
                        className="ml-1 text-slate-400 hover:text-red-500"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Personal Message */}
            <div className="mt-7 border-t border-slate-100 pt-6">
              <label className="mb-3 block text-sm font-bold text-slate-800">
                Personal message
                <span className="ml-2 text-xs font-normal text-slate-400">
                  Optional
                </span>
              </label>

              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hey! I'm planning an amazing trip. Would you like to join me?"
                className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
              />
            </div>

            {/* Success */}
          {success && (
  <div className="mt-5 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
    <CheckCircle2 size={20} />
    Invitation emails sent successfully!
  </div>
)}

{errorMessage && (
  <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-600">
    {errorMessage}
  </div>
)}

            {/* Send Button */}
            <div className="mt-7">
              <button
  onClick={handleSend}
  disabled={selectedUsers.length === 0 || sending}
  className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-sky-400 px-6 py-4 font-bold text-slate-950 shadow-lg shadow-sky-200/50 transition hover:-translate-y-0.5 hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
>
  <Send size={19} />

  {sending ? "Sending Invitations..." : "Send Invitations"}

  {!sending && (
    <ArrowUpRight
      size={18}
      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
    />
  )}
</button>

             <p className="mt-4 text-center text-xs leading-5 text-slate-400">
  Invitation emails will be delivered to your selected friends.
</p>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 pb-5 text-sm text-slate-400">
          <Send size={15} />
          <span>
            Make your next adventure a shared experience.
          </span>
        </div>
      </div>
    </div>
  );
}

export default InviteMembers;