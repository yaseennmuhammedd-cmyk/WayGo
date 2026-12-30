import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Plus,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Eye,
  Trash2,
  Plane,
  ArrowLeft,
  Compass,
  Clock,
} from "lucide-react";

const localImages = Object.entries(
  import.meta.glob("../assets/*.{png,jpg,jpeg,webp}", {
    eager: true,
    query: "?url",
    import: "default",
  })
).map(([path, image]) => ({
  path: path.toLowerCase(),
  image,
}));

const getDestinationImage = (destination, title) => {
  const keywords = `${destination || ""} ${title || ""}`
    .toLowerCase()
    .split(/[\s,.-]+/)
    .filter((word) => word.length > 2);

  const matchedImage = localImages.find(({ path }) => {
    const fileName = path.split("/").pop().replace(/\.[^.]+$/, "");

    return keywords.some((keyword) => fileName.includes(keyword));
  });

  return matchedImage?.image || localImages[0]?.image || "";
};

function MyCreatedTrips() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(
      localStorage.getItem("waygoUser") || "null"
    );

    if (!loggedInUser) {
      navigate("/login");
      return;
    }

    setUser(loggedInUser);
    loadTrips(loggedInUser);

    const refreshTrips = () => loadTrips(loggedInUser);

    window.addEventListener("storage", refreshTrips);
    window.addEventListener("waygoDataChanged", refreshTrips);

    return () => {
      window.removeEventListener("storage", refreshTrips);
      window.removeEventListener("waygoDataChanged", refreshTrips);
    };
  }, [navigate]);

  const loadTrips = (loggedInUser) => {
    const allTrips = JSON.parse(
      localStorage.getItem("waygoCreatedTrips") || "[]"
    );

    const userTrips = allTrips.filter(
      (trip) =>
        String(trip.owner?.id) ===
          String(loggedInUser.id || loggedInUser.email) ||
        trip.owner?.email?.toLowerCase() ===
          loggedInUser.email?.toLowerCase()
    );

    setTrips(userTrips);
  };

  const handleDelete = (tripId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!confirmed) return;

    const allTrips = JSON.parse(
      localStorage.getItem("waygoCreatedTrips") || "[]"
    );

    const updatedTrips = allTrips.filter(
      (trip) => String(trip.id) !== String(tripId)
    );

    localStorage.setItem(
      "waygoCreatedTrips",
      JSON.stringify(updatedTrips)
    );

    window.dispatchEvent(new Event("waygoDataChanged"));

    if (user) loadTrips(user);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F4F7FB] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/profile"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#38BDF8]"
        >
          <ArrowLeft size={18} />
          Back to Profile
        </Link>

        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#38BDF8]">
              <Compass size={17} />
              Your Travel Dashboard
            </p>

            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              My Created Trips
            </h1>

            <p className="mt-2 text-gray-500">
              Manage and track all the trips you have created.
            </p>
          </div>

          <Link
            to="/create-trip"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3 font-bold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-500"
          >
            <Plus size={20} />
            Create New Trip
          </Link>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#38BDF8]">
              <Plane size={22} />
            </div>
            <p className="text-sm text-gray-500">Total Created Trips</p>
            <h2 className="mt-1 text-3xl font-extrabold text-gray-900">
              {trips.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <Users size={22} />
            </div>
            <p className="text-sm text-gray-500">Total Members</p>
            <h2 className="mt-1 text-3xl font-extrabold text-gray-900">
              {trips.reduce(
                (total, trip) => total + (trip.joinedMembers || 1),
                0
              )}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Wallet size={22} />
            </div>
            <p className="text-sm text-gray-500">Average Trip Budget</p>
            <h2 className="mt-1 text-3xl font-extrabold text-gray-900">
              ₹
              {trips.length
                ? Math.round(
                    trips.reduce(
                      (total, trip) =>
                        total + Number(trip.budget || 0),
                      0
                    ) / trips.length
                  ).toLocaleString("en-IN")
                : "0"}
            </h2>
          </div>
        </div>

        {trips.length === 0 ? (
          <div className="rounded-3xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-sky-50 text-[#38BDF8]">
              <Plane size={38} />
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              No trips created yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-gray-500">
              You haven't created any trips yet. Start planning your next
              adventure and invite your friends to join!
            </p>

            <Link
              to="/create-trip"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3 font-bold text-white transition hover:bg-sky-500"
            >
              <Plus size={19} />
              Create Your First Trip
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {trips.map((trip) => {
              const tripImage =
                trip.image ||
                getDestinationImage(trip.destination, trip.title);

              return (
                <div
                  key={trip.id}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-52 overflow-hidden bg-gray-100">
                    {tripImage ? (
                      <img
                        src={tripImage}
                        alt={trip.destination || trip.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-sky-100 to-blue-200 text-[#38BDF8]">
                        <Plane size={55} />
                      </div>
                    )}

                    <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold capitalize text-green-600 shadow">
                      {trip.status || "upcoming"}
                    </span>
                  </div>

                  <div className="p-5">
                    <h2 className="text-xl font-bold text-gray-900">
                      {trip.title}
                    </h2>

                    <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                      <MapPin size={16} className="text-[#38BDF8]" />
                      {trip.destination}
                    </p>

                    <div className="my-5 grid grid-cols-2 gap-4 border-y border-gray-100 py-4">
                      <div>
                        <p className="mb-1 flex items-center gap-2 text-xs text-gray-400">
                          <CalendarDays size={15} />
                          Start Date
                        </p>
                        <p className="text-sm font-semibold text-gray-800">
                          {trip.startDate
                            ? new Date(
                                trip.startDate + "T00:00:00"
                              ).toLocaleDateString()
                            : "Not set"}
                        </p>
                      </div>

                      <div>
                        <p className="mb-1 flex items-center gap-2 text-xs text-gray-400">
                          <Clock size={15} />
                          Duration
                        </p>
                        <p className="text-sm font-semibold text-gray-800">
                          {trip.duration || "N/A"} Days
                        </p>
                      </div>

                      <div>
                        <p className="mb-1 flex items-center gap-2 text-xs text-gray-400">
                          <Users size={15} />
                          Members
                        </p>
                        <p className="text-sm font-semibold text-gray-800">
                          {trip.joinedMembers || 1} / {trip.maxMembers || 5}
                        </p>
                      </div>

                      <div>
                        <p className="mb-1 flex items-center gap-2 text-xs text-gray-400">
                          <Wallet size={15} />
                          Per Person
                        </p>
                        <p className="text-sm font-semibold text-gray-800">
                          ₹{Number(trip.budget || 0).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>

                    {trip.description && (
                      <p className="mb-5 line-clamp-2 text-sm leading-6 text-gray-500">
                        {trip.description}
                      </p>
                    )}

                    <div className="flex gap-3">
                      <button
                        onClick={() =>
                          navigate(`/my-created-trips/${trip.id}`)
                        }
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-3 py-3 text-sm font-bold text-white transition hover:bg-sky-500"
                      >
                        <Eye size={17} />
                        View Trip
                      </button>

                      <button
                        onClick={() => handleDelete(trip.id)}
                        className="flex items-center justify-center rounded-xl border border-red-100 px-4 text-red-500 transition hover:bg-red-50"
                        aria-label="Delete trip"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyCreatedTrips;
