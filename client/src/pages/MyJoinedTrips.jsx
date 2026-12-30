import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Users,
  Plane,
  Clock,
  CheckCircle2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MyJoinedTrips() {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [joinedTrips, setJoinedTrips] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("waygoUser") || "null");

    if (!user) {
      navigate("/login");
      return;
    }

    setCurrentUser(user);

    const isSameUser = (person) => {
      if (!person) return false;

      const userId = user.id || user._id;
      const personId = person.id || person._id;

      const sameId =
        userId &&
        personId &&
        String(userId) === String(personId);

      const sameEmail =
        user.email &&
        person.email &&
        user.email.toLowerCase() === person.email.toLowerCase();

      return Boolean(sameId || sameEmail);
    };

    const loadJoinedTrips = () => {
      const createdTrips = JSON.parse(
        localStorage.getItem("waygoCreatedTrips") || "[]"
      );

      const invitations = JSON.parse(
        localStorage.getItem("waygoInvitations") || "[]"
      );

      const requests = JSON.parse(
        localStorage.getItem("waygoJoinRequests") || "[]"
      );

      const acceptedInvitations = invitations.filter(
        (invitation) =>
          invitation.status === "accepted" &&
          isSameUser(invitation.to)
      );

      const acceptedRequests = requests.filter(
        (request) =>
          request.status === "accepted" &&
          isSameUser(request.from || request.requester || request.user)
      );

      const joinedTripsMap = new Map();

      acceptedInvitations.forEach((invitation) => {
        const tripId = String(
          invitation.tripId ||
            invitation.trip?.id ||
            invitation.trip?._id ||
            ""
        );

        if (!tripId) return;

        const createdTrip = createdTrips.find(
          (trip) => String(trip.id || trip._id) === tripId
        );

        const tripData = createdTrip || invitation.trip;

        if (tripData) {
          joinedTripsMap.set(tripId, {
            ...tripData,
            id: tripData.id || tripData._id || tripId,
          });
        }
      });

      acceptedRequests.forEach((request) => {
        const tripId = String(
          request.tripId ||
            request.trip?.id ||
            request.trip?._id ||
            ""
        );

        if (!tripId) return;

        const createdTrip = createdTrips.find(
          (trip) => String(trip.id || trip._id) === tripId
        );

        const tripData = createdTrip || request.trip;

        if (tripData) {
          joinedTripsMap.set(tripId, {
            ...tripData,
            id: tripData.id || tripData._id || tripId,
          });
        }
      });

      const finalTrips = Array.from(joinedTripsMap.values()).filter(
        (trip) => {
          const isOwner =
            isSameUser(trip.owner) ||
            isSameUser(trip.createdBy);

          return !isOwner;
        }
      );

      setJoinedTrips(finalTrips);
    };

    loadJoinedTrips();

    window.addEventListener("storage", loadJoinedTrips);
    window.addEventListener("waygoDataChanged", loadJoinedTrips);

    return () => {
      window.removeEventListener("storage", loadJoinedTrips);
      window.removeEventListener("waygoDataChanged", loadJoinedTrips);
    };
  }, [navigate]);

  if (!currentUser) return null;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F4F7FB] px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/profile"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#38BDF8]"
          >
            <ArrowLeft size={18} />
            Back to Profile
          </Link>

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                My Joined Trips
              </h1>

              <p className="mt-2 text-gray-500">
                Explore and manage the trips you are participating in.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-sky-100 bg-white px-5 py-3 shadow-sm">
              <div className="rounded-lg bg-sky-50 p-2 text-[#38BDF8]">
                <Plane size={21} />
              </div>

              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {joinedTrips.length}
                </p>

                <p className="text-xs text-gray-500">Joined Trips</p>
              </div>
            </div>
          </div>

          {joinedTrips.length === 0 ? (
            <div className="rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-[#38BDF8]">
                <Plane size={30} />
              </div>

              <h2 className="text-xl font-bold text-gray-900">
                No joined trips yet
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                You haven't joined any trips yet. Explore available trips
                and send a join request or accept an invitation. Approved
                trips will appear here.
              </p>

              <Link
                to="/trips"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3 font-semibold text-white transition hover:bg-sky-500"
              >
                Explore Trips
                <Plane size={17} />
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {joinedTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-52 overflow-hidden bg-sky-50">
                    {trip.image ? (
                      <img
                        src={trip.image}
                        alt={trip.title || "Trip"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#38BDF8]">
                        <Plane size={45} />
                      </div>
                    )}

                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-green-600 shadow">
                      <CheckCircle2 size={14} />
                      Joined
                    </span>
                  </div>

                  <div className="p-5">
                    <h2 className="text-xl font-bold text-gray-900">
                      {trip.title || trip.name || "Untitled Trip"}
                    </h2>

                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                      <MapPin size={16} className="text-[#38BDF8]" />
                      {trip.destination || "Destination not set"}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} className="text-[#38BDF8]" />
                        {trip.startDate || trip.date || "Date not set"}
                      </span>

                      <span className="flex items-center gap-2">
                        <Users size={16} className="text-[#38BDF8]" />
                        {trip.joinedMembers || trip.members?.length || 1}/
                        {trip.maxMembers || "—"}
                      </span>
                    </div>

                    {(trip.budget || trip.price) && (
                      <p className="mt-4 font-bold text-gray-900">
                        ₹
                        {Number(trip.budget || trip.price).toLocaleString("en-IN")}

                        <span className="ml-1 text-xs font-normal text-gray-500">
                          Estimated budget
                        </span>
                      </p>
                    )}

                    <button
                      onClick={() => navigate("/trips")}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-50 py-3 font-semibold text-[#38BDF8] transition hover:bg-[#38BDF8] hover:text-white"
                    >
                      Explore Trips
                      <Clock size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}