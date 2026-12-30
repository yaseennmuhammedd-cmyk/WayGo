import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  UserPlus,
  CheckCircle2,
  Clock,
  XCircle,
  CalendarDays,
  Inbox,
} from "lucide-react";

import InvitationCard from "../components/InvitationCard";

function MyInvitations() {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [invitations, setInvitations] = useState([]);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("waygoUser") || "null"
    );

    if (!user) {
      navigate("/login");
      return;
    }

    setCurrentUser(user);
    loadInvitations(user);

    const handleDataChanged = () => {
      loadInvitations(user);
    };

    window.addEventListener("storage", handleDataChanged);
    window.addEventListener("waygoDataChanged", handleDataChanged);

    return () => {
      window.removeEventListener("storage", handleDataChanged);
      window.removeEventListener("waygoDataChanged", handleDataChanged);
    };
  }, [navigate]);

  const loadInvitations = (user) => {
    const savedInvitations = JSON.parse(
      localStorage.getItem("waygoInvitations") || "[]"
    );

    const userInvitations = savedInvitations.filter(
      (invitation) =>
        String(invitation.to?.id) === String(user.id) ||
        invitation.to?.email?.toLowerCase() ===
          user.email?.toLowerCase()
    );

    setInvitations(userInvitations);
  };

  const updateInvitation = (invitationId, status) => {
    const allInvitations = JSON.parse(
      localStorage.getItem("waygoInvitations") || "[]"
    );

    const updatedInvitations = allInvitations.map((invitation) =>
      String(invitation.id) === String(invitationId)
        ? {
            ...invitation,
            status,
            updatedAt: new Date().toISOString(),
          }
        : invitation
    );

    localStorage.setItem(
      "waygoInvitations",
      JSON.stringify(updatedInvitations)
    );

    window.dispatchEvent(new Event("waygoDataChanged"));

    if (currentUser) {
      loadInvitations(currentUser);
    }
  };

  const pendingInvitations = invitations.filter(
    (invitation) => invitation.status === "pending"
  );

  const acceptedInvitations = invitations.filter(
    (invitation) => invitation.status === "accepted"
  );

  const declinedInvitations = invitations.filter(
    (invitation) =>
      invitation.status === "declined" ||
      invitation.status === "rejected"
  );

  if (!currentUser) return null;

  return (
    <main className="min-h-screen bg-[#F4F7FB] px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <button
          onClick={() => navigate("/profile")}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-sky-300 hover:text-sky-600"
        >
          <ArrowLeft size={17} />
          Back to Profile
        </button>

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
              <Mail size={16} />
              My Invitations
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Trip Invitations
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Check your invitations and join your friends on their next adventure.
            </p>
          </div>

          <button
            onClick={() => navigate("/trips")}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-100 transition hover:bg-sky-500"
          >
            <UserPlus size={18} />
            Explore Trips
          </button>
        </div>

        <div className="mb-8 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-sky-100 font-bold text-sky-600">
            {currentUser.image ? (
              <img
                src={currentUser.image}
                alt={currentUser.name}
                className="h-full w-full object-cover"
              />
            ) : (
              currentUser.name?.charAt(0)?.toUpperCase() || "U"
            )}
          </div>

          <div>
            <p className="text-xs text-slate-400">Logged in as</p>
            <p className="text-sm font-bold text-slate-800">
              {currentUser.name}
            </p>
            <p className="text-xs text-slate-500">
              {currentUser.email}
            </p>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Pending</p>
                <h3 className="mt-2 text-3xl font-bold">
                  {pendingInvitations.length}
                </h3>
              </div>
              <div className="rounded-xl bg-amber-50 p-3 text-amber-500">
                <Clock size={22} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Accepted</p>
                <h3 className="mt-2 text-3xl font-bold">
                  {acceptedInvitations.length}
                </h3>
              </div>
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <CheckCircle2 size={22} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Declined</p>
                <h3 className="mt-2 text-3xl font-bold">
                  {declinedInvitations.length}
                </h3>
              </div>
              <div className="rounded-xl bg-red-50 p-3 text-red-500">
                <XCircle size={22} />
              </div>
            </div>
          </div>
        </div>

        <section className="mb-10">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold">
                Pending Invitations
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Invitations waiting for your response.
              </p>
            </div>

            <span className="w-fit rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-700">
              {pendingInvitations.length} Pending
            </span>
          </div>

          {pendingInvitations.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {pendingInvitations.map((invitation) => (
                <InvitationCard
                  key={invitation.id}
                  invitation={invitation}
                  onAccept={(id) => updateInvitation(id, "accepted")}
                  onDecline={(id) => updateInvitation(id, "declined")}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
                <Inbox size={30} />
              </div>

              <h3 className="text-lg font-bold">
                No pending invitations
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                When someone invites you to a trip, the invitation will appear here.
              </p>

              <button
                onClick={() => navigate("/trips")}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
              >
                <UserPlus size={17} />
                Explore Trips
              </button>
            </div>
          )}
        </section>

        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold">
              Invitation History
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your previously accepted and declined invitations.
            </p>
          </div>

          {acceptedInvitations.length + declinedInvitations.length > 0 ? (
            <div className="space-y-4">
              {[...acceptedInvitations, ...declinedInvitations]
                .sort(
                  (a, b) =>
                    new Date(b.createdAt) - new Date(a.createdAt)
                )
                .map((invitation) => (
                  <div
                    key={invitation.id}
                    className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {invitation.trip?.image ? (
                        <img
                          src={invitation.trip.image}
                          alt={invitation.trip.name || invitation.trip.title}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500">
                          <CalendarDays size={24} />
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="truncate font-bold">
                          {invitation.trip?.name ||
                            invitation.trip?.title ||
                            "Trip Invitation"}
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          {invitation.trip?.destination}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          Invited by {invitation.from?.name || "Trip Creator"}
                        </p>
                      </div>
                    </div>

                    {invitation.status === "accepted" ? (
                      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold text-green-700">
                        <CheckCircle2 size={15} />
                        Accepted
                      </span>
                    ) : (
                      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-xs font-bold text-red-600">
                        <XCircle size={15} />
                        Declined
                      </span>
                    )}
                  </div>
                ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <CalendarDays
                size={28}
                className="mx-auto mb-3 text-slate-300"
              />
              <p className="text-sm text-slate-500">
                Your invitation history will appear here.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default MyInvitations;