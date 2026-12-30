import { useState } from "react";
import { useLocation, useNavigate, useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Clock,
  Users,
  Wallet,
  Clock3,
  ShieldCheck,
  Sparkles,
  Send,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const builtInTrips = [
  {
    id: 1,
    title: "Himalayan Escape",
    destination: "Manali, Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900",
    date: "Jan 15 – Jan 20, 2027",
    startDate: "2027-01-15",
    endDate: "2027-01-20",
    duration: "6 Days",
    members: "4/8",
    joinedMembers: 4,
    maxMembers: 8,
    price: "₹8,500",
    budget: 8500,
    category: "Adventure",
    status: "Almost Full",
    description:
      "Experience the beauty of the Himalayas, explore scenic mountain valleys, enjoy local culture, and make unforgettable memories with fellow travellers.",
  },
  {
    id: 2,
    title: "Beachside Getaway",
    destination: "Goa, India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900",
    date: "Feb 05 – Feb 09, 2027",
    startDate: "2027-02-05",
    endDate: "2027-02-09",
    duration: "5 Days",
    members: "3/10",
    joinedMembers: 3,
    maxMembers: 10,
    price: "₹6,999",
    budget: 6999,
    category: "Relaxation",
    status: "Open",
    description:
      "Enjoy beautiful beaches, sunset views, exciting activities, local food, and a relaxing group getaway in Goa.",
  },
  {
    id: 3,
    title: "Royal Rajasthan Tour",
    destination: "Jaipur & Udaipur",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
    date: "Feb 18 – Feb 24, 2027",
    startDate: "2027-02-18",
    endDate: "2027-02-24",
    duration: "7 Days",
    members: "6/8",
    joinedMembers: 6,
    maxMembers: 8,
    price: "₹11,500",
    budget: 11500,
    category: "Heritage",
    status: "Almost Full",
    description:
      "Discover Rajasthan's royal heritage, magnificent forts, beautiful palaces, traditional markets, and colourful culture.",
  },
];

const getStorage = (key, fallback = []) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

const getMemberId = (member) => {
  if (!member) return "";

  if (typeof member === "string" || typeof member === "number") {
    return String(member);
  }

  return String(
    member.id ||
      member._id ||
      member.email ||
      ""
  );
};

const getOwnerId = (trip) => {
  if (!trip) return "";

  return getMemberId(
    trip.owner ||
      trip.createdBy ||
      trip.ownerId ||
      trip.createdById ||
      trip.userId
  );
};

const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("waygoUser") || "null");
  } catch {
    return null;
  }
};

const formatDate = (value) => {
  if (!value) return "Not specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function JoinTripRequest() {
  const navigate = useNavigate();
  const location = useLocation();
  const { tripId } = useParams();

  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const createdTrips = getStorage("waygoCreatedTrips", []);

  const trip =
    createdTrips.find(
      (item) =>
        String(item.id || item._id) === String(tripId)
    ) ||
    location.state?.trip ||
    builtInTrips.find(
      (item) => String(item.id) === String(tripId)
    );

  const actualTripId = String(trip?.id || trip?._id || tripId);

  const currentUser = getCurrentUser();
  const currentUserId = getMemberId(currentUser);
  const ownerId = getOwnerId(trip);

  const isOwner =
    Boolean(currentUserId && ownerId) &&
    currentUserId === ownerId;

  const isAlreadyMember =
    Boolean(
      currentUserId &&
        Array.isArray(trip?.members) &&
        trip.members.some(
          (member) => getMemberId(member) === currentUserId
        )
    );

  const handleSubmitRequest = () => {
    const user = getCurrentUser();

    if (!user) {
      navigate("/login", {
        state: {
          from: location.pathname,
        },
      });
      return;
    }

    if (!trip) {
      alert("This trip could not be found.");
      navigate("/trips");
      return;
    }

    if (isOwner) {
      alert("You cannot send a join request to your own trip.");
      navigate("/trips");
      return;
    }

    if (isAlreadyMember) {
      alert("You are already a member of this trip.");
      navigate("/trips");
      return;
    }

    if (!user.email) {
      alert("Please log in again before submitting a request.");
      return;
    }

    setLoading(true);

    try {
      const requests = getStorage("waygoJoinRequests", []);

      const existingRequest = requests.find(
        (request) =>
          String(request.tripId) === actualTripId &&
          (
            String(request.from?.id) === currentUserId ||
            request.from?.email?.toLowerCase() ===
              user.email.toLowerCase()
          )
      );

      if (
        existingRequest &&
        ["pending", "accepted"].includes(existingRequest.status)
      ) {
        if (existingRequest.status === "accepted") {
          alert("Your request for this trip has already been approved.");
        } else {
          alert("You already have a pending request for this trip.");
        }

        setLoading(false);
        return;
      }

      const newRequest = {
        id: Date.now(),
        tripId: actualTripId,

        trip: {
          id: actualTripId,
          title: trip.title || trip.name || "Group Trip",
          destination: trip.destination || trip.location || "",
          image: trip.image || "",
          startDate: trip.startDate || trip.date || "",
          endDate: trip.endDate || "",
          duration: trip.duration || "",
          budget: trip.budget || trip.price || 0,
          maxMembers: trip.maxMembers || 0,
          joinedMembers: trip.joinedMembers || 0,
          category: trip.category || "Travel",
        },

        from: {
          id: user.id || user._id || user.email,
          name: user.name || user.fullName || "WAYGO Traveller",
          email: user.email,
          image: user.image || user.avatar || "",
        },

        to: {
          id: ownerId || "waygo-admin",
          name: "Trip Creator",
          email: trip.owner?.email || trip.createdBy?.email || "",
        },

        message: message.trim(),
        status: "pending",
        featuredTrip: false,
        createdAt: new Date().toISOString(),
      };

      const updatedRequests = existingRequest
        ? requests.map((request) =>
            request.id === existingRequest.id
              ? newRequest
              : request
          )
        : [...requests, newRequest];

      localStorage.setItem(
        "waygoJoinRequests",
        JSON.stringify(updatedRequests)
      );

      window.dispatchEvent(new Event("waygoDataChanged"));

      setSubmitted(true);
    } catch (error) {
      console.error("Join request error:", error);
      alert("Unable to submit your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!trip) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800">
            Trip not found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            This trip may have been removed or is no longer available.
          </p>

          <Link
            to="/trips"
            className="mt-5 rounded-full bg-sky-400 px-6 py-3 font-bold text-slate-900 transition hover:bg-sky-500"
          >
            Explore Trips
          </Link>
        </main>

        <Footer />
      </>
    );
  }

  const travelDates =
    trip.date ||
    (trip.startDate
      ? `${formatDate(trip.startDate)} – ${formatDate(trip.endDate)}`
      : "Not specified");

  const budget =
    typeof trip.budget === "number"
      ? `₹${trip.budget.toLocaleString("en-IN")}`
      : trip.price || "Not specified";

  const memberCount =
    trip.members && typeof trip.members === "string"
      ? trip.members
      : `${trip.joinedMembers || trip.members?.length || 0} / ${
          trip.maxMembers || "—"
        } joined`;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F4F7FB] px-4 py-10 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <button
            onClick={() => navigate("/trips")}
            className="mb-7 flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-sky-600"
          >
            <ArrowLeft size={18} />
            Back to trips
          </button>

          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Sparkles size={14} />
              Join a Group Adventure
            </span>

            <h1 className="mt-4 text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Request to Join
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
              Submit your request to join this trip. The trip creator will
              review your request before confirming your membership.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.85fr]">
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="relative h-64 sm:h-80">
                <img
                  src={trip.image}
                  alt={trip.destination || trip.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-800">
                  {trip.category || "Travel"}
                </span>

                <div className="absolute bottom-6 left-6 right-6">
                  <h2 className="text-3xl font-extrabold text-white">
                    {trip.title || trip.name}
                  </h2>

                  <p className="mt-2 flex items-center gap-2 text-sm text-white/90">
                    <MapPin size={16} />
                    {trip.destination || trip.location || "Destination"}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-[#111827]">
                  About this journey
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {trip.description ||
                    "Join this exciting group trip and explore amazing places with fellow travellers."}
                </p>

                <div className="mt-7 grid grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <CalendarDays className="text-sky-500" size={21} />
                    <p className="mt-3 text-xs text-slate-400">
                      Travel Dates
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {travelDates}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <Clock className="text-sky-500" size={21} />
                    <p className="mt-3 text-xs text-slate-400">
                      Duration
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {trip.duration || "Not specified"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <Users className="text-sky-500" size={21} />
                    <p className="mt-3 text-xs text-slate-400">
                      Members
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {memberCount}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <Wallet className="text-sky-500" size={21} />
                    <p className="mt-3 text-xs text-slate-400">
                      Estimated Budget
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {budget}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                  <Users size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-[#111827]">
                    Join this trip
                  </h3>
                  <p className="text-xs text-slate-400">
                    Creator approval required
                  </p>
                </div>
              </div>

              <div className="mt-7 border-b border-slate-100 pb-6">
                <p className="text-xs text-slate-400">
                  Estimated cost per person
                </p>

                <p className="mt-2 text-3xl font-extrabold text-[#111827]">
                  {budget}
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-sky-50 p-4">
                <div className="flex items-center gap-2 text-sky-700">
                  <ShieldCheck size={19} />
                  <span className="text-sm font-bold">
                    Creator Approval
                  </span>
                </div>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Your request will remain pending until the trip creator
                  approves or rejects it. You will not be added to the trip
                  immediately.
                </p>
              </div>

              {isOwner ? (
                <div className="mt-7 rounded-2xl bg-amber-50 p-5 text-center">
                  <ShieldCheck className="mx-auto text-amber-500" size={30} />
                  <h3 className="mt-3 font-bold text-amber-800">
                    Your Created Trip
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-amber-700">
                    You are the creator of this trip and cannot request to
                    join it.
                  </p>
                  <button
                    onClick={() => navigate("/trips")}
                    className="mt-4 rounded-full bg-[#111827] px-5 py-3 text-sm font-bold text-white"
                  >
                    Back to Trips
                  </button>
                </div>
              ) : isAlreadyMember ? (
                <div className="mt-7 rounded-2xl bg-emerald-50 p-5 text-center">
                  <CheckCircle2 className="mx-auto text-emerald-500" size={30} />
                  <h3 className="mt-3 font-bold text-emerald-800">
                    Already a Member
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-emerald-700">
                    You are already a member of this trip.
                  </p>
                  <button
                    onClick={() => navigate("/trips")}
                    className="mt-4 rounded-full bg-[#111827] px-5 py-3 text-sm font-bold text-white"
                  >
                    Back to Trips
                  </button>
                </div>
              ) : !submitted ? (
                <>
                  <label className="mt-7 block text-sm font-bold text-slate-700">
                    Message to Creator
                    <span className="ml-1 font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>

                  <textarea
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    rows="4"
                    maxLength={500}
                    placeholder="Tell the trip creator why you would like to join..."
                    className="mt-3 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                  />

                  <button
                    onClick={handleSubmitRequest}
                    disabled={loading}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-sky-400 px-5 py-4 text-sm font-extrabold text-[#071426] transition hover:bg-sky-500 disabled:opacity-60"
                  >
                    {loading ? "Submitting..." : "Submit Join Request"}
                    {!loading && <Send size={17} />}
                  </button>
                </>
              ) : (
                <div className="mt-7">
                  <div className="rounded-2xl bg-amber-50 p-5 text-center">
                    <Clock3 className="mx-auto text-amber-500" size={30} />

                    <h3 className="mt-3 font-bold text-amber-800">
                      Request Submitted!
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-amber-700">
                      Your request is pending creator approval. You can
                      check its status in My Join Requests.
                    </p>
                  </div>

                  <button
                    onClick={() => navigate("/join-requests")}
                    className="mt-4 w-full rounded-full bg-[#111827] px-5 py-4 text-sm font-bold text-white transition hover:bg-sky-500 hover:text-[#071426]"
                  >
                    View My Requests
                  </button>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}