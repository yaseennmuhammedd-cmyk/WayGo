import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  UserPlus,
  Users,
  MapPin,
  CalendarDays,
  Crown,
  Clock,
  CheckCircle2,
  XCircle,
  UserRound,
} from "lucide-react";

import { sampleTrips, sampleUsers } from "../data/invitationData";

function TripMembers() {
  const navigate = useNavigate();
  const { tripId } = useParams();

  const currentUserId = 1;

  const trip = sampleTrips.find(
    (item) => item.id === Number(tripId)
  );

  const [invitations, setInvitations] = useState([]);

  useEffect(() => {
    const savedInvitations = JSON.parse(
      localStorage.getItem("waygoInvitations") || "[]"
    );

    setInvitations(
      savedInvitations.filter(
        (invitation) => invitation.tripId === Number(tripId)
      )
    );
  }, [tripId]);

  const updateInvitation = (invitationId, status) => {
    const allInvitations = JSON.parse(
      localStorage.getItem("waygoInvitations") || "[]"
    );

    const updatedInvitations = allInvitations.map((invitation) =>
      invitation.id === invitationId
        ? { ...invitation, status }
        : invitation
    );

    localStorage.setItem(
      "waygoInvitations",
      JSON.stringify(updatedInvitations)
    );

    setInvitations(
      updatedInvitations.filter(
        (invitation) => invitation.tripId === Number(tripId)
      )
    );
  };

  if (!trip) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 px-5 text-center">
        <Users size={45} className="mb-5 text-sky-500" />

        <h1 className="text-3xl font-black text-slate-900">
          Trip Not Found
        </h1>

        <p className="mt-3 text-slate-500">
          We couldn't find this trip.
        </p>

        <button
          onClick={() => navigate("/trips")}
          className="mt-7 rounded-full bg-sky-500 px-6 py-3 font-bold text-white transition hover:bg-sky-600"
        >
          Explore Trips
        </button>
      </div>
    );
  }

  const creator = sampleUsers.find(
    (user) => user.id === trip.creatorId
  );

  const acceptedInvitations = invitations.filter(
    (invitation) => invitation.status === "accepted"
  );

  const pendingInvitations = invitations.filter(
    (invitation) => invitation.status === "pending"
  );

  const declinedInvitations = invitations.filter(
    (invitation) => invitation.status === "declined"
  );

  const isCreator = trip.creatorId === currentUserId;

  return (
    <main className="min-h-screen bg-[#F4F7FB] px-5 py-8 text-slate-900 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-sky-300 hover:text-sky-600"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Users size={15} />
              Trip Community
            </span>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-[#030712] sm:text-4xl">
              Trip Members
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
              View the people joining this adventure and manage your invitations.
            </p>
          </div>

          {isCreator && (
            <button
              onClick={() => navigate(`/trips/${trip.id}/invite`)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-sky-100 transition hover:bg-sky-600"
            >
              <UserPlus size={18} />
              Invite Friends
            </button>
          )}
        </div>

        {/* Trip Information */}
        <div className="mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid md:grid-cols-[240px_1fr]">
            <img
              src={trip.image}
              alt={trip.name}
              className="h-48 w-full object-cover md:h-full"
            />

            <div className="p-6 sm:p-8">
              <h2 className="text-2xl font-black text-slate-900">
                {trip.name}
              </h2>

              <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <MapPin size={16} className="text-sky-500" />
                  {trip.destination}
                </span>

                <span className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-sky-500" />
                  {new Date(trip.startDate).toLocaleDateString("en-IN")} –{" "}
                  {new Date(trip.endDate).toLocaleDateString("en-IN")}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="rounded-xl bg-sky-50 px-4 py-3">
                  <p className="text-xs text-slate-500">
                    Maximum members
                  </p>

                  <p className="mt-1 font-bold text-slate-900">
                    {trip.maxMembers}
                  </p>
                </div>

                <div className="rounded-xl bg-green-50 px-4 py-3">
                  <p className="text-xs text-slate-500">
                    Accepted invitations
                  </p>

                  <p className="mt-1 font-bold text-green-700">
                    {acceptedInvitations.length}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50 px-4 py-3">
                  <p className="text-xs text-slate-500">
                    Pending invitations
                  </p>

                  <p className="mt-1 font-bold text-amber-700">
                    {pendingInvitations.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trip Creator */}
        <section className="mb-8">
          <h2 className="mb-4 text-xl font-black text-slate-900">
            Trip organizer
          </h2>

          {creator && (
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-4">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-slate-900">
                    {creator.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {creator.username}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
                <Crown size={15} />
                Organizer
              </span>
            </div>
          )}
        </section>

        {/* Accepted Members */}
        <section className="mb-8">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-900">
                Accepted members
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Friends who accepted your trip invitation.
              </p>
            </div>

            <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-700">
              {acceptedInvitations.length} Members
            </span>
          </div>

          {acceptedInvitations.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {acceptedInvitations.map((invitation) => (
                <div
                  key={invitation.id}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <img
                    src={invitation.to.avatar}
                    alt={invitation.to.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-bold text-slate-900">
                      {invitation.to.name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {invitation.to.username}
                    </p>
                  </div>

                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-green-500"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <UserRound
                size={30}
                className="mx-auto mb-3 text-slate-300"
              />

              <p className="text-sm text-slate-500">
                No friends have accepted this invitation yet.
              </p>
            </div>
          )}
        </section>

        {/* Pending Invitations */}
        <section className="mb-8">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-900">
                Pending invitations
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Invitations waiting for a response.
              </p>
            </div>

            <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-700">
              {pendingInvitations.length} Pending
            </span>
          </div>

          {pendingInvitations.length > 0 ? (
            <div className="space-y-3">
              {pendingInvitations.map((invitation) => (
                <div
                  key={invitation.id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={invitation.to.avatar}
                      alt={invitation.to.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />

                    <div>
                      <h3 className="font-bold text-slate-900">
                        {invitation.to.name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {invitation.to.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
                      <Clock size={14} />
                      Waiting for response
                    </span>

                    {isCreator && (
                      <button
                        onClick={() =>
                          updateInvitation(invitation.id, "cancelled")
                        }
                        className="rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-500 transition hover:bg-red-50"
                      >
                        Cancel Invitation
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Clock
                size={28}
                className="mx-auto mb-3 text-slate-300"
              />

              <p className="text-sm text-slate-500">
                No pending invitations.
              </p>
            </div>
          )}
        </section>

        {/* Declined Invitations */}
        {isCreator && declinedInvitations.length > 0 && (
          <section className="mb-8">
            <div className="mb-5">
              <h2 className="text-xl font-black text-slate-900">
                Declined invitations
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Invitations that were declined.
              </p>
            </div>

            <div className="space-y-3">
              {declinedInvitations.map((invitation) => (
                <div
                  key={invitation.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={invitation.to.avatar}
                      alt={invitation.to.name}
                      className="h-11 w-11 rounded-full object-cover"
                    />

                    <div>
                      <h3 className="font-bold text-slate-900">
                        {invitation.to.name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {invitation.to.email}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-2 text-xs font-bold text-red-600">
                    <XCircle size={14} />
                    Declined
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Invite Button */}
        {isCreator && (
          <div className="rounded-3xl bg-[#030712] p-7 text-white sm:p-9">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-black">
                  More friends, more memories.
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  Invite more friends to join this adventure.
                </p>
              </div>

              <button
                onClick={() => navigate(`/trips/${trip.id}/invite`)}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-400"
              >
                <UserPlus size={17} />
                Invite Friends
              </button>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}

export default TripMembers;