import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Clock,
  Wallet,
  CheckCircle2,
  XCircle,
  Clock3,
  MessageSquare,
  UserRound,
  Inbox,
  Plane,
  Send,
  RefreshCw,
} from "lucide-react";

const getStoredData = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const isSameUser = (person, user) => {
  if (!person || !user) return false;

  const personId = person.id || person._id;
  const userId = user.id || user._id;

  const sameId =
    personId &&
    userId &&
    String(personId) === String(userId);

  const sameEmail =
    person.email &&
    user.email &&
    person.email.toLowerCase() === user.email.toLowerCase();

  return Boolean(sameId || sameEmail);
};

function MyJoinRequests() {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [allRequests, setAllRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("sent");
  const [statusFilter, setStatusFilter] = useState("all");

  const loadRequests = useCallback(() => {
    setAllRequests(getStoredData("waygoJoinRequests"));
  }, []);

  useEffect(() => {
    try {
      const user = JSON.parse(
        localStorage.getItem("waygoUser") || "null"
      );

      if (!user) {
        navigate("/login");
        return;
      }

      setCurrentUser(user);
      loadRequests();
    } catch {
      navigate("/login");
    }
  }, [navigate, loadRequests]);

  useEffect(() => {
    const refreshRequests = () => loadRequests();

    window.addEventListener("storage", refreshRequests);
    window.addEventListener("waygoDataChanged", refreshRequests);

    return () => {
      window.removeEventListener("storage", refreshRequests);
      window.removeEventListener("waygoDataChanged", refreshRequests);
    };
  }, [loadRequests]);

  const incomingRequests = allRequests.filter(
    (request) =>
      !request.featuredTrip &&
      isSameUser(request.to, currentUser)
  );

  const outgoingRequests = allRequests.filter((request) =>
    isSameUser(request.from, currentUser)
  );

  const currentRequests =
    activeTab === "incoming"
      ? incomingRequests
      : outgoingRequests;

  const pendingRequests = currentRequests.filter(
    (request) => request.status === "pending"
  );

  const acceptedRequests = currentRequests.filter(
    (request) => request.status === "accepted"
  );

  const rejectedRequests = currentRequests.filter(
    (request) => request.status === "rejected"
  );

  const displayedRequests =
    statusFilter === "all"
      ? currentRequests
      : currentRequests.filter(
          (request) => request.status === statusFilter
        );

  const updateRequestStatus = (requestId, status) => {
    if (status !== "accepted" && status !== "rejected") return;

    const latestRequests = getStoredData("waygoJoinRequests");

    const selectedRequest = latestRequests.find(
      (request) => String(request.id) === String(requestId)
    );

    if (!selectedRequest || selectedRequest.status !== "pending") {
      loadRequests();
      return;
    }

    if (selectedRequest.featuredTrip) {
      alert("Featured trip requests can only be reviewed by the admin.");
      return;
    }

    if (!isSameUser(selectedRequest.to, currentUser)) {
      alert("You cannot review this request.");
      return;
    }

    let updatedTrips = getStoredData("waygoCreatedTrips");

    if (status === "accepted") {
      const tripIndex = updatedTrips.findIndex(
        (trip) =>
          String(trip.id) === String(selectedRequest.tripId)
      );

      if (tripIndex === -1) {
        alert("The original trip could not be found.");
        return;
      }

      const trip = updatedTrips[tripIndex];
      const members = Array.isArray(trip.members)
        ? [...trip.members]
        : [];

      const requester = selectedRequest.from;

      const alreadyMember = members.some((member) =>
        isSameUser(member, requester)
      );

      if (!alreadyMember) {
        if (
          Number(trip.maxMembers) > 0 &&
          members.length >= Number(trip.maxMembers)
        ) {
          alert("This trip has reached its maximum number of members.");
          return;
        }

        members.push(requester);
      }

      updatedTrips = updatedTrips.map((item, index) =>
        index === tripIndex
          ? {
              ...item,
              members,
              joinedMembers: members.length,
            }
          : item
      );

      localStorage.setItem(
        "waygoCreatedTrips",
        JSON.stringify(updatedTrips)
      );
    }

    const updatedRequests = latestRequests.map((request) =>
      String(request.id) === String(requestId)
        ? {
            ...request,
            status,
            updatedAt: new Date().toISOString(),
          }
        : request
    );

    localStorage.setItem(
      "waygoJoinRequests",
      JSON.stringify(updatedRequests)
    );

    setAllRequests(updatedRequests);

    window.dispatchEvent(new Event("waygoDataChanged"));
  };

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    if (status === "accepted") {
      return "bg-green-100 text-green-700";
    }

    if (status === "rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-amber-100 text-amber-700";
  };

  const statusTabs = [
    { id: "all", label: "All", count: currentRequests.length },
    { id: "pending", label: "Pending", count: pendingRequests.length },
    { id: "accepted", label: "Accepted", count: acceptedRequests.length },
    { id: "rejected", label: "Rejected", count: rejectedRequests.length },
  ];

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-[#F4F7FB] px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <button
          onClick={() => navigate("/profile")}
          className="mb-8 flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-300 hover:text-sky-600"
        >
          <ArrowLeft size={18} />
          Back to Profile
        </button>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-sky-600">
            <Inbox size={18} />
            TRIP MANAGEMENT
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Join Requests
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Track the requests you have sent and manage requests from
            travellers who want to join your trips.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            onClick={() => {
              setActiveTab("incoming");
              setStatusFilter("all");
            }}
            className={`flex items-center justify-between rounded-2xl border p-5 text-left transition ${
              activeTab === "incoming"
                ? "border-sky-400 bg-sky-50 shadow-sm"
                : "border-slate-200 bg-white hover:border-sky-200"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                <Inbox size={23} />
              </div>

              <div>
                <h2 className="font-bold">Incoming Requests</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Requests to join your created trips
                </p>
              </div>
            </div>

            <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-sky-600 shadow-sm">
              {incomingRequests.length}
            </span>
          </button>

          <button
            onClick={() => {
              setActiveTab("sent");
              setStatusFilter("all");
            }}
            className={`flex items-center justify-between rounded-2xl border p-5 text-left transition ${
              activeTab === "sent"
                ? "border-sky-400 bg-sky-50 shadow-sm"
                : "border-slate-200 bg-white hover:border-sky-200"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                <Send size={23} />
              </div>

              <div>
                <h2 className="font-bold">My Sent Requests</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Requests you have sent
                </p>
              </div>
            </div>

            <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-sky-600 shadow-sm">
              {outgoingRequests.length}
            </span>
          </button>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <Clock3 size={22} />
            </div>

            <p className="text-sm text-slate-500">Pending Requests</p>
            <h2 className="mt-1 text-3xl font-bold">
              {pendingRequests.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
              <CheckCircle2 size={22} />
            </div>

            <p className="text-sm text-slate-500">Accepted Requests</p>
            <h2 className="mt-1 text-3xl font-bold">
              {acceptedRequests.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <XCircle size={22} />
            </div>

            <p className="text-sm text-slate-500">Rejected Requests</p>
            <h2 className="mt-1 text-3xl font-bold">
              {rejectedRequests.length}
            </h2>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
          {statusTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                statusFilter === tab.id
                  ? "bg-sky-400 text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="space-y-5">
          {displayedRequests.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
                {activeTab === "incoming" ? (
                  <Inbox size={30} />
                ) : (
                  <Send size={30} />
                )}
              </div>

              <h3 className="text-xl font-bold">
                {statusFilter === "all"
                  ? activeTab === "incoming"
                    ? "No incoming requests"
                    : "No sent requests"
                  : `No ${statusFilter} requests`}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {activeTab === "incoming"
                  ? "Requests from travellers who want to join your created trips will appear here."
                  : "Your featured-trip and other join requests will appear here."}
              </p>
            </div>
          ) : (
            displayedRequests.map((request) => {
              const person =
                activeTab === "incoming"
                  ? request.from
                  : request.to;

              return (
                <div
                  key={request.id}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="p-5 sm:p-7">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-sm font-semibold text-sky-600">
                        <Plane size={17} />
                        {activeTab === "incoming"
                          ? "Incoming Trip Request"
                          : "Sent Trip Request"}
                      </span>

                      <span
                        className={`rounded-full px-4 py-2 text-xs font-bold capitalize ${getStatusStyle(
                          request.status
                        )}`}
                      >
                        {request.status}
                      </span>
                    </div>

                    <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
                      <div>
                        <h2 className="text-xl font-bold">
                          {request.trip?.title ||
                            request.trip?.name ||
                            "Trip"}
                        </h2>

                        <div className="mt-4 space-y-3 text-sm text-slate-500">
                          <p className="flex items-center gap-2">
                            <MapPin size={17} className="text-sky-500" />
                            {request.trip?.destination ||
                              "Destination not specified"}
                          </p>

                          <p className="flex items-center gap-2">
                            <CalendarDays size={17} className="text-sky-500" />
                            {formatDate(request.trip?.startDate)}
                          </p>

                          <p className="flex items-center gap-2">
                            <Clock size={17} className="text-sky-500" />
                            {request.trip?.duration || "Not specified"}
                          </p>

                          <p className="flex items-center gap-2">
                            <Wallet size={17} className="text-sky-500" />
                            {typeof request.trip?.budget === "number"
                              ? `₹${request.trip.budget.toLocaleString("en-IN")}`
                              : request.trip?.budget || "Budget not specified"}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#F4F7FB] p-5">
                        <div className="mb-4 flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-sky-100 text-sky-600">
                            {person?.image ? (
                              <img
                                src={person.image}
                                alt={person.name || "Traveller"}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <UserRound size={23} />
                            )}
                          </div>

                          <div>
                            <h3 className="font-bold">
                              {activeTab === "sent"
                                ? "WAYGO Admin"
                                : person?.name || "Unknown User"}
                            </h3>

                            <p className="text-sm text-slate-500">
                              {activeTab === "sent"
                                ? request.featuredTrip
                                  ? "Featured trip approval"
                                  : person?.email || "Trip creator"
                                : person?.email || "No email provided"}
                            </p>

                            <p className="mt-1 text-xs font-medium text-sky-600">
                              {activeTab === "incoming"
                                ? "Requested to join your trip"
                                : request.featuredTrip
                                  ? "Waiting for admin review"
                                  : "Trip creator"}
                            </p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-400">
                            <MessageSquare size={15} />
                            Request Message
                          </p>

                          <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-600">
                            {request.message || "No message provided."}
                          </p>
                        </div>

                        <p className="text-xs text-slate-400">
                          Requested on {formatDate(request.createdAt)}
                        </p>

                        {request.updatedAt && (
                          <p className="mt-1 text-xs text-slate-400">
                            Updated on {formatDate(request.updatedAt)}
                          </p>
                        )}
                      </div>
                    </div>

                    {activeTab === "incoming" &&
                      request.status === "pending" && (
                        <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                          <button
                            onClick={() =>
                              updateRequestStatus(request.id, "rejected")
                            }
                            className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50"
                          >
                            <XCircle size={18} />
                            Reject Request
                          </button>

                          <button
                            onClick={() =>
                              updateRequestStatus(request.id, "accepted")
                            }
                            className="flex items-center justify-center gap-2 rounded-xl bg-sky-400 px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-500"
                          >
                            <CheckCircle2 size={18} />
                            Accept Request
                          </button>
                        </div>
                      )}

                    {activeTab === "sent" && (
                      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-5 text-sm text-slate-500">
                        {request.status === "pending" ? (
                          <>
                            <RefreshCw size={17} className="text-amber-500" />
                            {request.featuredTrip
                              ? "Waiting for the WAYGO admin to review your request."
                              : "Waiting for the trip creator to respond."}
                          </>
                        ) : request.status === "accepted" ? (
                          <>
                            <CheckCircle2 size={17} className="text-green-600" />
                            Your request has been accepted!
                          </>
                        ) : (
                          <>
                            <XCircle size={17} className="text-red-500" />
                            Your request was rejected.
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default MyJoinRequests;