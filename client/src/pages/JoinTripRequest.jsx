import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import emailjs from "@emailjs/browser";

import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Clock,
  Wallet,
  Users,
  Send,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

const tripsData = {
  1: {
    id: 1,
    title: "Himalayan Escape",
    destination: "Manali, Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1400&q=85",
    startDate: "January 15, 2027",
    duration: "6 Days",
    budget: "₹8,500",
    totalMembers: 8,
    joinedMembers: 4,
    category: "Adventure",
    description:
      "Join us for an unforgettable Himalayan adventure! Explore beautiful mountain landscapes, enjoy local experiences, discover hidden places, and make memories with fellow travelers.",
    owner: {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      image: "https://i.pravatar.cc/150?img=12",
    },
    members: [
      { name: "Rahul Sharma", image: "https://i.pravatar.cc/150?img=12" },
      { name: "Ananya", image: "https://i.pravatar.cc/150?img=47" },
      { name: "Arjun", image: "https://i.pravatar.cc/150?img=13" },
      { name: "Priya", image: "https://i.pravatar.cc/150?img=44" },
    ],
  },

  2: {
    id: 2,
    title: "Beachside Getaway",
    destination: "Goa, India",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=85",
    startDate: "February 10, 2027",
    duration: "5 Days",
    budget: "₹7,000",
    totalMembers: 10,
    joinedMembers: 6,
    category: "Beach",
    description:
      "Experience a relaxing beach getaway with beautiful sunsets, exciting water activities, local food, and great company.",
    owner: {
      id: 3,
      name: "Akhil Kumar",
      email: "akhil@gmail.com",
      image: "https://i.pravatar.cc/150?img=11",
    },
    members: [
      { name: "Akhil Kumar", image: "https://i.pravatar.cc/150?img=11" },
      { name: "Meera", image: "https://i.pravatar.cc/150?img=45" },
      { name: "Vishnu", image: "https://i.pravatar.cc/150?img=14" },
      { name: "Sara", image: "https://i.pravatar.cc/150?img=48" },
      { name: "Nikhil", image: "https://i.pravatar.cc/150?img=15" },
      { name: "Diya", image: "https://i.pravatar.cc/150?img=46" },
    ],
  },
};

function JoinTripRequest() {
  const { tripId } = useParams();
  const navigate = useNavigate();

  const trip = tripsData[tripId] || tripsData[1];

  // Demo logged-in user
  // Replace these values with AuthContext user data later.
  const currentUser = {
    id: 2,
    name: "Current User",
    email: "currentuser@gmail.com",
  };

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const availableSlots = trip.totalMembers - trip.joinedMembers;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!message.trim()) {
      setError("Please write a message to the trip organizer.");
      return;
    }

    if (!currentUser.email) {
      setError("Please log in before requesting to join a trip.");
      return;
    }

    if (!trip.owner.email) {
      setError("Trip creator email is unavailable.");
      return;
    }

    if (availableSlots <= 0) {
      setError("Sorry, this trip is already full.");
      return;
    }

    if (String(currentUser.id) === String(trip.owner.id)) {
      setError("You cannot request to join your own trip.");
      return;
    }

    setLoading(true);

    const existingRequests = JSON.parse(
      localStorage.getItem("waygoJoinRequests") || "[]"
    );

    const alreadyRequested = existingRequests.some(
      (request) =>
        String(request.tripId) === String(trip.id) &&
        String(request.from.id) === String(currentUser.id) &&
        request.status === "pending"
    );

    if (alreadyRequested) {
      setError("You have already requested to join this trip.");
      setLoading(false);
      return;
    }

    const newRequest = {
      id: Date.now(),
      tripId: trip.id,
      trip: {
        name: trip.title,
        destination: trip.destination,
        image: trip.image,
      },
      from: currentUser,
      to: trip.owner,
      message: message.trim(),
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    try {
      // Send email to the trip creator
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_JOIN_REQUEST_TEMPLATE_ID,
        {
          to_email: trip.owner.email,
          to_name: trip.owner.name,
          requester_name: currentUser.name,
          requester_email: currentUser.email,
          trip_name: trip.title,
          destination: trip.destination,
          start_date: trip.startDate,
          duration: trip.duration,
          budget: trip.budget,
          message: message.trim(),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      // Save request after successful email
      localStorage.setItem(
        "waygoJoinRequests",
        JSON.stringify([...existingRequests, newRequest])
      );

      setSubmitted(true);
    } catch (err) {
      console.error("EmailJS Error:", err);

      setError(
        "Unable to send your request. Please check your email configuration and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F4F7FB] px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-sky-300 hover:text-sky-600"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        {/* Page Heading */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
            
            Explore Together
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Request to Join Trip
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Found a trip you love? Send a request to the organizer and become
            part of the adventure.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[1.15fr_0.85fr]">

          {/* Trip Details */}
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="relative h-64 sm:h-80">
              <img
                src={trip.image}
                alt={trip.title}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <span className="absolute left-5 top-5 rounded-full bg-[#38BDF8] px-4 py-2 text-xs font-bold text-white">
                {trip.category}
              </span>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h2 className="text-3xl font-bold sm:text-4xl">
                  {trip.title}
                </h2>

                <p className="mt-2 flex items-center gap-2 text-sm text-white/90">
                  <MapPin size={17} />
                  {trip.destination}
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <h3 className="text-lg font-bold text-slate-900">
                About this trip
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {trip.description}
              </p>

              {/* Trip Information */}
              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  {
                    icon: CalendarDays,
                    label: "Start Date",
                    value: trip.startDate,
                  },
                  {
                    icon: Clock,
                    label: "Duration",
                    value: trip.duration,
                  },
                  {
                    icon: Wallet,
                    label: "Budget",
                    value: trip.budget,
                  },
                  {
                    icon: Users,
                    label: "Available",
                    value: `${availableSlots} Slots`,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-100 bg-[#F4F7FB] p-4"
                  >
                    <item.icon
                      size={21}
                      className="mb-3 text-[#38BDF8]"
                    />

                    <p className="text-xs text-slate-400">
                      {item.label}
                    </p>

                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Trip Members */}
              <div className="mt-8 border-t border-slate-100 pt-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">
                    Trip Members
                  </h3>

                  <span className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700">
                    {trip.joinedMembers}/{trip.totalMembers} Joined
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {trip.members.map((member, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-3"
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />

                      <span className="text-xs font-medium text-slate-600">
                        {member.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Join Request Form */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                <UserRound size={23} />
              </div>

              <h2 className="text-2xl font-bold text-slate-900">
                Send Join Request
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Introduce yourself to the trip organizer and tell them why
                you would like to join.
              </p>
            </div>

            {/* Trip Organizer */}
            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-4">
              <img
                src={trip.owner.image}
                alt={trip.owner.name}
                className="h-12 w-12 rounded-full object-cover"
              />

              <div>
                <p className="text-xs text-slate-400">
                  Trip organized by
                </p>

                <p className="font-bold text-slate-800">
                  {trip.owner.name}
                </p>

                <p className="text-xs font-medium text-sky-600">
                  Trip Organizer
                </p>
              </div>

              <ShieldCheck
                size={22}
                className="ml-auto text-sky-500"
              />
            </div>

            {submitted ? (
              <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
                <CheckCircle2
                  size={45}
                  className="mx-auto mb-4 text-green-500"
                />

                <h3 className="text-xl font-bold text-green-700">
                  Request Sent Successfully!
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Your join request has been sent to {trip.owner.name}.
                  The organizer can review your request and respond.
                </p>

                <button
                  onClick={() => navigate("/dashboard")}
                  className="mt-6 w-full rounded-xl bg-[#38BDF8] px-5 py-3 font-bold text-white transition hover:bg-sky-500"
                >
                  Back to Dashboard
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Message to Organizer
                </label>

                <div className="relative">
                  <MessageSquare
                    size={18}
                    className="absolute left-4 top-4 text-slate-400"
                  />

                  <textarea
                    rows="6"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi! I would love to join this trip. I enjoy exploring new places and meeting fellow travelers..."
                    className="w-full resize-none rounded-2xl border border-slate-200 bg-[#F4F7FB] py-4 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#38BDF8] focus:ring-2 focus:ring-sky-100"
                  />
                </div>

                {error && (
                  <p className="mt-3 text-sm font-medium text-red-500">
                    {error}
                  </p>
                )}

                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-sky-100 bg-sky-50 p-4">
                  <ShieldCheck
                    size={19}
                    className="mt-0.5 shrink-0 text-sky-600"
                  />

                  <p className="text-xs leading-5 text-slate-600">
                    Your request will be emailed to the trip organizer.
                    You can join the trip once your request is accepted.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading || availableSlots <= 0}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3.5 font-bold text-white shadow-lg shadow-sky-100 transition hover:-translate-y-0.5 hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    "Sending Request..."
                  ) : (
                    <>
                      Send Join Request
                      <Send size={17} />
                    </>
                  )}
                </button>

                <p className="mt-4 text-center text-xs text-slate-400">
                  No payment is required to send a request.
                </p>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default JoinTripRequest;