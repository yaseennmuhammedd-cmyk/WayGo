import { useEffect, useState } from "react";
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

function InviteMembers() {
  const navigate = useNavigate();
  const { tripId } = useParams();

  const [trip, setTrip] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);

  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [emailWarning, setEmailWarning] = useState("");

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("waygoUser") || "null"
    );

    const trips = JSON.parse(
      localStorage.getItem("waygoCreatedTrips") || "[]"
    );

    const users = JSON.parse(
      localStorage.getItem("waygoUsers") || "[]"
    );

    if (!user) {
      navigate("/login");
      return;
    }

    const foundTrip = trips.find(
      (item) => String(item.id) === String(tripId)
    );

    if (!foundTrip) {
      setLoading(false);
      return;
    }

    const isOwner =
      String(foundTrip.owner?.id) === String(user.id || user.email) ||
      foundTrip.owner?.email?.toLowerCase() ===
        user.email?.toLowerCase();

    if (!isOwner) {
      setLoading(false);
      return;
    }

    setCurrentUser(user);
    setTrip(foundTrip);
    setRegisteredUsers(users);
    setLoading(false);
  }, [tripId, navigate]);

  const existingInvitations = JSON.parse(
    localStorage.getItem("waygoInvitations") || "[]"
  );

  const alreadyInvitedEmails = existingInvitations
    .filter(
      (invitation) =>
        String(invitation.tripId) === String(tripId) &&
        ["pending", "accepted"].includes(invitation.status)
    )
    .map((invitation) =>
      invitation.to?.email?.toLowerCase()
    );

  const availableUsers = registeredUsers.filter((user) => {
    const email = user.email?.toLowerCase() || "";
    const name = user.name?.toLowerCase() || "";
    const username = user.username?.toLowerCase() || "";
    const searchValue = search.toLowerCase();

    const isCurrentUser =
      email === currentUser?.email?.toLowerCase() ||
      String(user.id) === String(currentUser?.id);

    const isAlreadyInvited = alreadyInvitedEmails.includes(email);

    const isSelected = selectedUsers.some(
      (selected) =>
        String(selected.id || selected.email) ===
        String(user.id || user.email)
    );

    const matchesSearch =
      name.includes(searchValue) ||
      email.includes(searchValue) ||
      username.includes(searchValue);

    return (
      !isCurrentUser &&
      !isAlreadyInvited &&
      !isSelected &&
      matchesSearch
    );
  });

  const handleSelect = (user) => {
    setSelectedUsers((previous) => [...previous, user]);
    setSuccess(false);
    setErrorMessage("");
  };

  const handleRemove = (id) => {
    setSelectedUsers((previous) =>
      previous.filter(
        (user) => String(user.id || user.email) !== String(id)
      )
    );
  };

  const handleSend = async () => {
    if (!selectedUsers.length || sending) return;

    setSending(true);
    setSuccess(false);
    setErrorMessage("");
    setEmailWarning("");

    const sender = {
      id: currentUser.id || currentUser.email,
      name: currentUser.name,
      email: currentUser.email,
      image: currentUser.image || "",
    };

    const savedInvitations = JSON.parse(
      localStorage.getItem("waygoInvitations") || "[]"
    );

    const newInvitations = selectedUsers
      .filter(
        (user) =>
          !savedInvitations.some(
            (invitation) =>
              String(invitation.tripId) === String(trip.id) &&
              invitation.to?.email?.toLowerCase() ===
                user.email?.toLowerCase() &&
              ["pending", "accepted"].includes(invitation.status)
          )
      )
      .map((user, index) => ({
        id: Date.now() + index,
        tripId: trip.id,
        trip: {
          id: trip.id,
          name: trip.title,
          title: trip.title,
          destination: trip.destination,
          image: trip.image || "",
          startDate: trip.startDate,
          endDate: trip.endDate,
        },
        from: sender,
        to: {
          id: user.id || user.email,
          name: user.name,
          email: user.email,
          image: user.image || user.avatar || "",
        },
        message: message.trim() || "Let's travel together!",
        status: "pending",
        createdAt: new Date().toISOString(),
      }));

    if (newInvitations.length === 0) {
      setErrorMessage("These users have already been invited.");
      setSending(false);
      return;
    }

    localStorage.setItem(
      "waygoInvitations",
      JSON.stringify([...savedInvitations, ...newInvitations])
    );

    window.dispatchEvent(new Event("waygoDataChanged"));

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    let emailFailed = false;

    if (serviceId && templateId && publicKey) {
      for (let index = 0; index < newInvitations.length; index++) {
        const invitation = newInvitations[index];
        const user = invitation.to;

        try {
          await emailjs.send(
            serviceId,
            templateId,
            {
              to_email: user.email,
              to_name: user.name,
              from_name: sender.name,
              from_email: sender.email,
              trip_name: trip.title,
              destination: trip.destination,
              start_date: trip.startDate,
              end_date: trip.endDate,
              personal_message:
                message.trim() || "Let's travel together!",
            },
            {
              publicKey,
            }
          );

          if (index < newInvitations.length - 1) {
            await new Promise((resolve) =>
              setTimeout(resolve, 1100)
            );
          }
        } catch (error) {
          console.error("EmailJS error:", error);
          emailFailed = true;
        }
      }
    } else {
      emailFailed = true;
    }

    setSending(false);
    setSuccess(true);

    if (emailFailed) {
      setEmailWarning(
        "Invitations have been saved in WAYGO, but some or all emails could not be sent. Check your EmailJS configuration."
      );
    }

    setSelectedUsers([]);
    setMessage("");
    setSearch("");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7FAFC]">
        <p className="font-semibold text-slate-500">
          Loading trip...
        </p>
      </div>
    );
  }

  if (!trip || !currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-slate-900">
            Trip Not Found
          </h2>

          <p className="mb-5 text-sm text-slate-500">
            This trip does not exist or you are not its creator.
          </p>

          <button
            onClick={() => navigate("/my-created-trips")}
            className="rounded-full bg-sky-400 px-6 py-3 font-bold text-slate-950"
          >
            Back to My Trips
          </button>
        </div>
      </div>
    );
  }

  const memberCount =
    trip.joinedMembers ??
    (Array.isArray(trip.members)
      ? trip.members.length
      : Number(trip.members) || 1);

  const maxMembers = Number(trip.maxMembers) || 1;

  const availableSpots = Math.max(
    0,
    maxMembers - memberCount
  );

  return (
    <div className="min-h-screen overflow-hidden bg-[#F7FAFC]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-sky-200/30 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-blue-100/40 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate("/my-created-trips")}
          className="mb-9 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-sky-300 hover:text-sky-500"
        >
          <ArrowLeft size={17} />
          Back to Created Trips
        </button>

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

        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <div className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-xl shadow-slate-200/40">
              <div className="relative h-72 overflow-hidden">
                {trip.image ? (
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full bg-sky-100" />
                )}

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
                    {trip.title}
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
                      {new Date(trip.startDate).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }
                      )}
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
                      {memberCount}/{maxMembers} People
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">
                      Available Spots
                    </span>

                    <span className="font-bold text-sky-500">
                      {availableSpots} Spots
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-sky-400"
                      style={{
                        width: `${Math.min(
                          100,
                          (memberCount / maxMembers) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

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

          <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-8">
            <div className="mb-7">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-sky-500">
                INVITATION FORM
              </span>

              <h2 className="mt-2 text-2xl font-black text-slate-900">
                Invite your friends
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Find registered WAYGO users and add them to your trip.
              </p>
            </div>

            <label className="mb-3 block text-sm font-bold text-slate-800">
              Search registered users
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
                placeholder="Enter name or email..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
              />
            </div>

            <div className="mt-5 space-y-2">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Registered people
                </p>

                <span className="text-xs text-slate-400">
                  {availableUsers.length} people
                </span>
              </div>

              {availableUsers.length > 0 ? (
                availableUsers.map((user) => (
                  <div
                    key={user.id || user.email}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-transparent p-3 transition hover:border-sky-100 hover:bg-sky-50/60"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {user.image || user.avatar ? (
                        <img
                          src={user.image || user.avatar}
                          alt={user.name}
                          className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-sm"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-600">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                      )}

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
                    {registeredUsers.length === 0
                      ? "No registered users found."
                      : "No available users found."}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Users must register before they can receive invitations.
                  </p>
                </div>
              )}
            </div>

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
                      key={user.id || user.email}
                      className="flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 py-1.5 pl-2 pr-3"
                    >
                      {user.image || user.avatar ? (
                        <img
                          src={user.image || user.avatar}
                          alt={user.name}
                          className="h-7 w-7 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-200 text-xs font-bold text-sky-700">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                      )}

                      <span className="text-xs font-bold text-slate-700">
                        {user.name}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          handleRemove(user.id || user.email)
                        }
                        className="ml-1 text-slate-400 hover:text-red-500"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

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

            {success && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
                <CheckCircle2 size={20} className="shrink-0" />
                <span>
                  Invitations saved successfully! Your selected friends
                  can now see them in My Invitations.
                </span>
              </div>
            )}

            {emailWarning && (
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
                {emailWarning}
              </div>
            )}

            {errorMessage && (
              <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-600">
                {errorMessage}
              </div>
            )}

            <div className="mt-7">
              <button
                onClick={handleSend}
                disabled={selectedUsers.length === 0 || sending}
                className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-sky-400 px-6 py-4 font-bold text-slate-950 shadow-lg shadow-sky-200/50 transition hover:-translate-y-0.5 hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
              >
                <Send size={19} />

                {sending
                  ? "Sending Invitations..."
                  : "Send Invitations"}

                {!sending && (
                  <ArrowUpRight
                    size={18}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                )}
              </button>

              <p className="mt-4 text-center text-xs leading-5 text-slate-400">
                Invitations will appear in the selected users' WAYGO inbox.
              </p>
            </div>
          </div>
        </div>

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