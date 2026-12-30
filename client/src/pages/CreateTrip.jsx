import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Wallet,
  Plus,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  X,
  Clock,
  Trash2,
  Route,
  Grip,
  Upload,
  Compass,
  Sparkles,
  Users,
  Camera,
  ArrowRight,
  MapPinned,
} from "lucide-react";

import { destinations } from "../components/Destinations";
import { destinationItineraries } from "./DestinationDetails";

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
  const searchText = `${destination} ${title}`.toLowerCase();

  const matchedImage = localImages.find(({ path }) => {
    const fileName = path.split("/").pop().replace(/\.[^.]+$/, "");
    const keywords = searchText
      .split(/[\s,.-]+/)
      .filter((word) => word.length > 2);

    return keywords.some((keyword) => fileName.includes(keyword));
  });

  return matchedImage?.image || localImages[0]?.image || "";
};

const convertItinerary = (itinerary = []) =>
  itinerary.map((day, index) => ({
    day: index + 1,
    title: day.title || `Day ${index + 1} Activities`,
    places: (day.places || []).map((place) =>
      typeof place === "string"
        ? { name: place, time: "", notes: "" }
        : {
            name: place.name || "",
            time: place.time || "",
            notes: place.notes || "",
          }
    ),
  }));

const readLocalStorage = (key) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const formatDate = (date) => {
  if (!date) return "Not selected";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function CreateTrip() {
  const navigate = useNavigate();
  const location = useLocation();

  const incomingState =
    location.state?.tripState || location.state || {};

  const incomingDestination = incomingState.destination || "";
  const incomingDestinationId = incomingState.destinationId || null;

  const initialDestination =
    destinations.find(
      (item) => item.id === Number(incomingDestinationId)
    ) ||
    destinations.find(
      (item) =>
        item.name.toLowerCase() ===
        incomingDestination.toLowerCase()
    );

  const incomingCustom = incomingState.customDestination;

  const [formData, setFormData] = useState({
    title: "",
    destination:
      incomingCustom?.name ||
      initialDestination?.name ||
      incomingDestination,
    description: "",
    startDate: "",
    endDate: "",
    budget: "",
    maxMembers: "5",
  });

  const [destinationMode, setDestinationMode] = useState(
    incomingCustom ? "custom" : "existing"
  );

  const [customDestination, setCustomDestination] = useState({
    name: incomingCustom?.name || "",
    state: incomingCustom?.state || "",
    description: incomingCustom?.description || "",
    image: incomingCustom?.image || "",
  });

  const [destinationCreated, setDestinationCreated] = useState(
    Boolean(incomingCustom?.name)
  );

  const [error, setError] = useState("");
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [activeDay, setActiveDay] = useState(0);

  const [itinerary, setItinerary] = useState(() => {
    if (incomingState.itinerary?.length) {
      return convertItinerary(incomingState.itinerary);
    }

    if (incomingCustom) {
      return [
        {
          day: 1,
          title: "Day 1 Activities",
          places: [{ name: "", time: "", notes: "" }],
        },
      ];
    }

    if (initialDestination) {
      return convertItinerary(
        destinationItineraries[initialDestination.id] || []
      );
    }

    return [];
  });

  const selectedDestination = destinations.find(
    (item) =>
      item.name.toLowerCase() ===
      formData.destination.toLowerCase()
  );

  const selectedImage =
    destinationMode === "custom"
      ? customDestination.image ||
        getDestinationImage(customDestination.name, formData.title)
      : selectedDestination?.image ||
        getDestinationImage(formData.destination, formData.title);

  const canEditItinerary =
    destinationMode === "existing"
      ? Boolean(selectedDestination)
      : Boolean(destinationCreated);

  const duration = useMemo(() => {
    if (!formData.startDate || !formData.endDate) return 0;

    const start = new Date(`${formData.startDate}T00:00:00`);
    const end = new Date(`${formData.endDate}T00:00:00`);

    if (end < start) return 0;

    return Math.ceil((end - start) / 86400000) + 1;
  }, [formData.startDate, formData.endDate]);

  const activityCount = itinerary.reduce(
    (total, day) =>
      total + day.places.filter((place) => place.name.trim()).length,
    0
  );

  useEffect(() => {
    if (!initialDestination || incomingCustom) return;

    setFormData((previous) => ({
      ...previous,
      destination: initialDestination.name,
    }));

    if (!incomingState.itinerary?.length) {
      setItinerary(
        convertItinerary(
          destinationItineraries[initialDestination.id] || []
        )
      );
    }
  }, []);

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCustomDestinationChange = (e) => {
    const { name, value } = e.target;

    setCustomDestination((previous) => ({
      ...previous,
      [name]: value,
    }));

    setDestinationCreated(false);
  };

  const handleDestinationSelect = (destination) => {
    setDestinationMode("existing");
    setDestinationCreated(false);

    setFormData((previous) => ({
      ...previous,
      destination: destination.name,
    }));

    setItinerary(
      convertItinerary(
        destinationItineraries[destination.id] || []
      )
    );

    setSelectorOpen(false);
    setActiveDay(0);
    setError("");
  };

  const handleCustomImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setCustomDestination((previous) => ({
        ...previous,
        image: reader.result,
      }));

      setDestinationCreated(false);
      setError("");
    };

    reader.onerror = () => {
      setError("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);
  };

  const handleCreateCustomDestination = () => {
    if (!customDestination.name.trim()) {
      setError("Please enter your destination name.");
      return;
    }

    if (!customDestination.state.trim()) {
      setError("Please enter the destination location.");
      return;
    }

    if (!customDestination.description.trim()) {
      setError("Please enter a destination description.");
      return;
    }

    const duplicate = destinations.some(
      (item) =>
        item.name.toLowerCase() ===
        customDestination.name.trim().toLowerCase()
    );

    if (duplicate) {
      setError(
        "This destination already exists. Select it from existing destinations."
      );
      return;
    }

    setFormData((previous) => ({
      ...previous,
      destination: customDestination.name.trim(),
    }));

    setItinerary((previous) =>
      previous.length
        ? previous
        : [
            {
              day: 1,
              title: "Day 1 Activities",
              places: [{ name: "", time: "", notes: "" }],
            },
          ]
    );

    setActiveDay(0);
    setDestinationCreated(true);
    setError("");
  };

  const updateActivity = (dayIndex, placeIndex, field, value) => {
    setItinerary((previous) =>
      previous.map((day, index) =>
        index === dayIndex
          ? {
              ...day,
              places: day.places.map((place, itemIndex) =>
                itemIndex === placeIndex
                  ? { ...place, [field]: value }
                  : place
              ),
            }
          : day
      )
    );
  };

  const addActivity = (dayIndex) => {
    setItinerary((previous) =>
      previous.map((day, index) =>
        index === dayIndex
          ? {
              ...day,
              places: [
                ...day.places,
                { name: "", time: "", notes: "" },
              ],
            }
          : day
      )
    );
  };

  const removeActivity = (dayIndex, placeIndex) => {
    setItinerary((previous) =>
      previous.map((day, index) =>
        index === dayIndex
          ? {
              ...day,
              places: day.places.filter(
                (_, itemIndex) => itemIndex !== placeIndex
              ),
            }
          : day
      )
    );
  };

  const addDay = () => {
    setItinerary((previous) => [
      ...previous,
      {
        day: previous.length + 1,
        title: `Day ${previous.length + 1} Activities`,
        places: [{ name: "", time: "", notes: "" }],
      },
    ]);

    setActiveDay(itinerary.length);
  };

  const removeDay = (dayIndex) => {
    setItinerary((previous) =>
      previous
        .filter((_, index) => index !== dayIndex)
        .map((day, index) => ({
          ...day,
          day: index + 1,
        }))
    );

    setActiveDay(0);
  };

  const updateDayTitle = (dayIndex, value) => {
    setItinerary((previous) =>
      previous.map((day, index) =>
        index === dayIndex
          ? { ...day, title: value }
          : day
      )
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (destinationMode === "custom") {
      if (
        !customDestination.name.trim() ||
        !customDestination.state.trim() ||
        !customDestination.description.trim()
      ) {
        setError("Please complete all custom destination details.");
        return;
      }

      if (!destinationCreated) {
        setError(
          "Please click Create Destination before creating your trip."
        );
        return;
      }
    }

    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Please enter your trip title and description.");
      return;
    }

    if (!formData.destination.trim()) {
      setError("Please select or create a destination.");
      return;
    }

    if (
      !formData.startDate ||
      !formData.endDate ||
      new Date(`${formData.startDate}T00:00:00`) >=
        new Date(`${formData.endDate}T00:00:00`)
    ) {
      setError("End date must be after the start date.");
      return;
    }

    if (
      Number(formData.budget) <= 0 ||
      Number(formData.maxMembers) < 2
    ) {
      setError("Enter a valid budget and at least 2 members.");
      return;
    }

    let user = null;

    try {
      user = JSON.parse(localStorage.getItem("waygoUser") || "null");
    } catch {
      user = null;
    }

    const tripState = {
      ...incomingState,
      destination: formData.destination,
      destinationId:
        destinationMode === "existing"
          ? selectedDestination?.id || null
          : null,
      itinerary,
      customDestination:
        destinationMode === "custom" ? customDestination : null,
    };

    if (!user) {
      navigate("/login", {
        state: {
          from: "/create-trip",
          tripState,
        },
      });
      return;
    }

    const tripDuration =
      Math.ceil(
        (new Date(`${formData.endDate}T00:00:00`) -
          new Date(`${formData.startDate}T00:00:00`)) /
          86400000
      ) + 1;

    const savedItinerary = itinerary.map((day, index) => {
      const dayDate = new Date(`${formData.startDate}T00:00:00`);
      dayDate.setDate(dayDate.getDate() + index);

      return {
        day: index + 1,
        date: dayDate.toISOString().split("T")[0],
        title: day.title,
        places: day.places
          .filter((place) => place.name.trim())
          .map((place) => ({
            name: place.name.trim(),
            time: place.time || "",
            notes: place.notes || "",
          })),
      };
    });

    const customDestinationData =
      destinationMode === "custom"
        ? {
            id: `custom-${Date.now()}`,
            name: customDestination.name.trim(),
            state: customDestination.state.trim(),
            description: customDestination.description.trim(),
            image:
              customDestination.image ||
              getDestinationImage(customDestination.name, formData.title),
            isCustom: true,
            createdBy: user.id || user.email,
          }
        : null;

    const tripImage =
      destinationMode === "custom"
        ? customDestinationData.image
        : selectedDestination?.image ||
          getDestinationImage(formData.destination, formData.title);

    const newTrip = {
      id: Date.now(),
      title: formData.title.trim(),
      destination: formData.destination.trim(),
      destinationId:
        destinationMode === "existing"
          ? selectedDestination?.id || null
          : null,
      customDestination: customDestinationData,
      description: formData.description.trim(),
      startDate: formData.startDate,
      endDate: formData.endDate,
      duration: tripDuration,
      budget: Number(formData.budget),
      maxMembers: Number(formData.maxMembers),
      joinedMembers: 1,
      image: tripImage,
      itinerary: savedItinerary,
      owner: {
        id: user.id || user.email,
        name: user.name,
        email: user.email,
        image: user.image || "",
      },
      members: [
        {
          id: user.id || user.email,
          name: user.name,
          email: user.email,
          image: user.image || "",
        },
      ],
      status: "upcoming",
      createdAt: new Date().toISOString(),
    };

    const existingTrips = readLocalStorage("waygoCreatedTrips");

    try {
      localStorage.setItem(
        "waygoCreatedTrips",
        JSON.stringify([...existingTrips, newTrip])
      );

      if (customDestinationData) {
        const existingCustomDestinations = readLocalStorage(
          "waygoCustomDestinations"
        );

        const alreadyExists = existingCustomDestinations.some(
          (item) =>
            item.name.toLowerCase() ===
            customDestinationData.name.toLowerCase()
        );

        if (!alreadyExists) {
          localStorage.setItem(
            "waygoCustomDestinations",
            JSON.stringify([
              ...existingCustomDestinations,
              customDestinationData,
            ])
          );
        }
      }
    } catch {
      setError(
        "Unable to save your trip. The uploaded image may be too large. Try a smaller image."
      );
      return;
    }

    window.dispatchEvent(new Event("waygoDataChanged"));
    alert("Your trip has been created successfully!");
    navigate("/my-created-trips");
  };

  const inputClass =
    "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-medium text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-sky-200 focus:border-[#38BDF8] focus:ring-4 focus:ring-sky-100";

  const labelClass =
    "mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-500";

  const destinationReady =
    destinationMode === "custom"
      ? destinationCreated
      : Boolean(selectedDestination);

  const tripPreviewImage =
    selectedImage || localImages[0]?.image || "";

  return (
    <div className="min-h-screen bg-[#F3F7FC] pb-16">
      {/* LIGHT HERO HEADER */}
      <div className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-50">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.08]"
          style={{
            backgroundImage: tripPreviewImage
              ? `url(${tripPreviewImage})`
              : "none",
          }}
        />

        <div className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-sky-200/50 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-5 pb-16 pt-8 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="mb-10 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm backdrop-blur transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-600"
          >
            <ArrowLeft size={16} />
            Back to Profile
          </button>

          <div className="max-w-3xl">
           

            <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Your next journey
              <span className="block bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
                starts right here.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Create your own adventure, choose a destination, plan every day
              and bring your travel crew together.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: MapPin, text: "Choose destination" },
                { icon: CalendarDays, text: "Plan your dates" },
                { icon: Route, text: "Build itinerary" },
              ].map((step) => (
                <div
                  key={step.text}
                  className="flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-4 py-2.5 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur"
                >
                  <step.icon size={15} className="text-sky-500" />
                  {step.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MAIN FORM - FULL WIDTH, NO PREVIEW */}
     <div className="mx-auto mt-10 max-w-5xl px-4 sm:px-6 lg:px-10">
        <form onSubmit={handleSubmit}>
          <div className="min-w-0 space-y-6">
            {/* TRIP DETAILS */}
            <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:p-8">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
                  <Compass size={23} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-500">
                    Step 01
                  </p>
                  <h2 className="mt-1 text-xl font-black text-slate-900">
                    Trip details
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Give your adventure a name and destination.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className={labelClass}>Trip title *</label>
                  <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. The Great Himalayan Escape"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <label className={`${labelClass} mb-0`}>
                      Choose your destination *
                    </label>
                    <span className="rounded-full bg-sky-50 px-3 py-1 text-[10px] font-bold text-sky-600">
                      {destinationMode === "custom"
                        ? "CUSTOM DESTINATION"
                        : "WAYGO DESTINATIONS"}
                    </span>
                  </div>

                  <div className="mb-4 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setDestinationMode("existing");
                        setSelectorOpen(false);
                        setDestinationCreated(false);
                        setError("");
                      }}
                      className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition ${
                        destinationMode === "existing"
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <Compass size={16} />
                      Explore places
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setDestinationMode("custom");
                        setSelectorOpen(false);
                        setFormData((previous) => ({
                          ...previous,
                          destination: "",
                        }));
                        setItinerary([]);
                        setDestinationCreated(false);
                        setCustomDestination({
                          name: "",
                          state: "",
                          description: "",
                          image: "",
                        });
                        setError("");
                      }}
                      className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition ${
                        destinationMode === "custom"
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <Plus size={16} />
                      Create my own
                    </button>
                  </div>

                  {destinationMode === "existing" ? (
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setSelectorOpen(!selectorOpen)}
                        className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${
                          selectorOpen
                            ? "border-sky-400 ring-4 ring-sky-100"
                            : "border-slate-200 hover:border-sky-300"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {selectedDestination ? (
                            <img
                              src={selectedDestination.image || selectedImage}
                              alt={selectedDestination.name}
                              className="h-14 w-16 shrink-0 rounded-xl object-cover"
                            />
                          ) : (
                            <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500">
                              <MapPin size={23} />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-sm font-extrabold text-slate-800">
                              {selectedDestination?.name ||
                                "Select a destination"}
                            </p>
                            <p className="mt-1 truncate text-xs text-slate-400">
                              {selectedDestination?.state ||
                                "Choose a place to begin"}
                            </p>
                          </div>
                        </div>
                        {selectorOpen ? (
                          <ChevronUp size={19} className="text-slate-400" />
                        ) : (
                          <ChevronDown size={19} className="text-slate-400" />
                        )}
                      </button>

                      {selectorOpen && (
                        <div className="absolute left-0 right-0 top-full z-40 mt-3 max-h-80 overflow-y-auto rounded-2xl border border-slate-100 bg-white p-3 shadow-2xl">
                          <p className="mb-3 px-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                            Explore destinations
                          </p>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {destinations.map((destination) => (
                              <button
                                type="button"
                                key={destination.id}
                                onClick={() =>
                                  handleDestinationSelect(destination)
                                }
                                className={`flex items-center gap-3 rounded-xl border p-2 text-left transition hover:border-sky-300 hover:bg-sky-50 ${
                                  formData.destination === destination.name
                                    ? "border-sky-300 bg-sky-50"
                                    : "border-transparent"
                                }`}
                              >
                                <img
                                  src={
                                    destination.image ||
                                    getDestinationImage(destination.name, "")
                                  }
                                  alt={destination.name}
                                  className="h-14 w-16 shrink-0 rounded-lg object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-bold text-slate-800">
                                    {destination.name}
                                  </p>
                                  <p className="mt-1 truncate text-xs text-slate-400">
                                    {destination.state}
                                  </p>
                                  <p className="mt-1 text-[10px] font-bold text-sky-600">
                                    {destination.category}
                                  </p>
                                </div>
                                {formData.destination === destination.name && (
                                  <CheckCircle2
                                    size={17}
                                    className="text-sky-500"
                                  />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4 rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50/80 to-white p-4 sm:p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                          <MapPinned size={20} />
                        </div>
                        <div>
                          <h3 className="text-sm font-extrabold text-slate-800">
                            Create your destination
                          </h3>
                          <p className="mt-1 text-xs text-slate-500">
                            Add a place that is not in our collection.
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className={labelClass}>
                            Destination name *
                          </label>
                          <input
                            name="name"
                            value={customDestination.name}
                            onChange={handleCustomDestinationChange}
                            placeholder="e.g. Gokarna"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>
                            State / Location *
                          </label>
                          <input
                            name="state"
                            value={customDestination.state}
                            onChange={handleCustomDestinationChange}
                            placeholder="Karnataka, India"
                            className={inputClass}
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className={labelClass}>
                            About this destination *
                          </label>
                          <textarea
                            name="description"
                            value={customDestination.description}
                            onChange={handleCustomDestinationChange}
                            placeholder="What makes this place special?"
                            rows="3"
                            className={`${inputClass} resize-none`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelClass}>
                          Destination cover image
                        </label>
                        <label className="group relative flex min-h-36 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-sky-200 bg-white transition hover:border-sky-400 hover:bg-sky-50/50">
                          {customDestination.image ? (
                            <>
                              <img
                                src={customDestination.image}
                                alt="Custom destination"
                                className="absolute inset-0 h-full w-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/40" />
                              <div className="relative z-10 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-slate-800">
                                <Camera size={15} />
                                Change image
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-500 transition group-hover:scale-110">
                                <Upload size={22} />
                              </div>
                              <p className="mt-3 text-sm font-bold text-slate-700">
                                Upload a destination photo
                              </p>
                              <p className="mt-1 text-xs text-slate-400">
                                JPG, PNG or WEBP · Up to 5 MB
                              </p>
                            </>
                          )}
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={handleCustomImage}
                            className="hidden"
                          />
                        </label>

                        {customDestination.image && (
                          <button
                            type="button"
                            onClick={() => {
                              setCustomDestination((previous) => ({
                                ...previous,
                                image: "",
                              }));
                              setDestinationCreated(false);
                            }}
                            className="mt-2 text-xs font-bold text-red-500 hover:text-red-600"
                          >
                            Remove image
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={handleCreateCustomDestination}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:shadow-xl"
                      >
                        <CheckCircle2 size={18} />
                        Create Destination
                      </button>

                      {destinationCreated && (
                        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-bold text-emerald-700">
                          <CheckCircle2 size={19} />
                          Destination created! You can now plan its itinerary.
                        </div>
                      )}
                    </div>
                  )}

                  {destinationReady && (
                    <div className="mt-4 overflow-hidden rounded-2xl border border-sky-100 bg-sky-50/60">
                      <div className="flex items-center gap-4 p-3">
                        <img
                          src={tripPreviewImage}
                          alt={formData.destination}
                          className="h-20 w-24 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-sky-600">
                            <CheckCircle2 size={11} />
                            Destination selected
                          </span>
                          <h3 className="mt-2 truncate text-base font-black text-slate-900">
                            {formData.destination}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500">
                            {destinationMode === "custom"
                              ? customDestination.state
                              : selectedDestination?.state}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className={labelClass}>Trip description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Tell travellers what makes this journey special..."
                    rows="4"
                    className={`${inputClass} resize-none`}
                    required
                  />
                </div>
              </div>
            </section>

            {/* DATES AND BUDGET */}
            <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:p-8">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
                  <CalendarDays size={23} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-500">
                    Step 02
                  </p>
                  <h2 className="mt-1 text-xl font-black text-slate-900">
                    Dates & budget
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Set the schedule and expected cost for each traveller.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Start date *</label>
                  <input
                    type="date"
                    name="startDate"
                    min={new Date().toISOString().split("T")[0]}
                    value={formData.startDate}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>End date *</label>
                  <input
                    type="date"
                    name="endDate"
                    min={
                      formData.startDate ||
                      new Date().toISOString().split("T")[0]
                    }
                    value={formData.endDate}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Budget per person (₹) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                      ₹
                    </span>
                    <input
                      type="number"
                      name="budget"
                      min="1"
                      value={formData.budget}
                      onChange={handleChange}
                      placeholder="10000"
                      className={`${inputClass} pl-9`}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Maximum members *</label>
                  <div className="relative">
                    <Users
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <select
                      name="maxMembers"
                      value={formData.maxMembers}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none pl-11`}
                    >
                      {[2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map(
                        (number) => (
                          <option key={number} value={number}>
                            {number} Members
                          </option>
                        )
                      )}
                    </select>
                    <ChevronDown
                      size={17}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </div>
              </div>

              {duration > 0 && (
                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-sky-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sky-500">
                    <CalendarDays size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-slate-800">
                      {duration} days of adventure
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {formatDate(formData.startDate)} –{" "}
                      {formatDate(formData.endDate)}
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* ITINERARY */}
            {canEditItinerary && (
              <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:p-8">
                <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
                      <Route size={23} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-500">
                        Step 03
                      </p>
                      <h2 className="mt-1 text-xl font-black text-slate-900">
                        Build your itinerary
                      </h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Plan every stop in {formData.destination}.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={addDay}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-50 px-4 py-3 text-xs font-extrabold text-sky-600 transition hover:bg-sky-100"
                  >
                    <Plus size={16} />
                    Add another day
                  </button>
                </div>

                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-600">
                    {itinerary.length}{" "}
                    {itinerary.length === 1 ? "Day" : "Days"}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500">
                    {activityCount} Activities added
                  </span>
                  {destinationMode === "custom" && (
                    <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-600">
                      Custom itinerary
                    </span>
                  )}
                </div>

                {itinerary.length === 0 ? (
                  <div className="rounded-2xl border-2 border-dashed border-sky-200 bg-sky-50/40 px-5 py-10 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-sky-500 shadow-sm">
                      <Route size={26} />
                    </div>
                    <h3 className="mt-4 text-base font-black text-slate-800">
                      Start planning your days
                    </h3>
                    <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-500">
                      Add your first day and choose the places and activities
                      you want to explore.
                    </p>
                    <button
                      type="button"
                      onClick={addDay}
                      className="mt-5 rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-100 transition hover:bg-sky-600"
                    >
                      <Plus size={16} className="mr-1 inline" />
                      Add First Day
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {itinerary.map((day, dayIndex) => {
                      const isOpen = activeDay === dayIndex;

                      return (
                        <div
                          key={dayIndex}
                          className={`overflow-hidden rounded-2xl border transition ${
                            isOpen
                              ? "border-sky-200 shadow-[0_8px_24px_rgba(56,189,248,0.08)]"
                              : "border-slate-200 hover:border-sky-200"
                          }`}
                        >
                          <div className="flex items-center gap-3 p-4 sm:p-5">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveDay(isOpen ? -1 : dayIndex)
                              }
                              className="flex min-w-0 flex-1 items-center gap-3 text-left"
                            >
                              <div
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black ${
                                  isOpen
                                    ? "bg-gradient-to-br from-sky-400 to-blue-500 text-white shadow-lg shadow-sky-100"
                                    : "bg-sky-50 text-sky-600"
                                }`}
                              >
                                {String(dayIndex + 1).padStart(2, "0")}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-sky-500">
                                  Day {dayIndex + 1}
                                </p>
                                <p className="mt-1 truncate text-sm font-extrabold text-slate-800">
                                  {day.title || `Day ${dayIndex + 1}`}
                                </p>
                                <p className="mt-1 text-xs text-slate-400">
                                  {
                                    day.places.filter((place) =>
                                      place.name.trim()
                                    ).length
                                  }{" "}
                                  activities
                                </p>
                              </div>
                              {isOpen ? (
                                <ChevronUp
                                  size={19}
                                  className="shrink-0 text-slate-400"
                                />
                              ) : (
                                <ChevronDown
                                  size={19}
                                  className="shrink-0 text-slate-400"
                                />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => removeDay(dayIndex)}
                              title="Remove day"
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>

                          {isOpen && (
                            <div className="border-t border-slate-100 bg-slate-50/70 p-4 sm:p-5">
                              <label className={labelClass}>Day title</label>
                              <input
                                value={day.title}
                                onChange={(e) =>
                                  updateDayTitle(dayIndex, e.target.value)
                                }
                                placeholder={`Day ${dayIndex + 1} title`}
                                className={`${inputClass} mb-5`}
                              />

                              <div className="space-y-3">
                                {day.places.map((place, placeIndex) => (
                                  <div
                                    key={placeIndex}
                                    className="relative rounded-2xl border border-slate-200 bg-white p-4"
                                  >
                                    <div className="mb-3 flex items-center justify-between">
                                      <p className="flex items-center gap-2 text-xs font-extrabold text-sky-600">
                                        <Grip size={15} />
                                        Activity {placeIndex + 1}
                                      </p>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          removeActivity(dayIndex, placeIndex)
                                        }
                                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                                      >
                                        <X size={16} />
                                      </button>
                                    </div>

                                    <input
                                      value={place.name}
                                      onChange={(e) =>
                                        updateActivity(
                                          dayIndex,
                                          placeIndex,
                                          "name",
                                          e.target.value
                                        )
                                      }
                                      placeholder="Place or activity name"
                                      className={`${inputClass} mb-3`}
                                    />

                                    <div className="grid gap-3 sm:grid-cols-2">
                                      <div className="relative">
                                        <Clock
                                          size={16}
                                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                          type="time"
                                          value={place.time}
                                          onChange={(e) =>
                                            updateActivity(
                                              dayIndex,
                                              placeIndex,
                                              "time",
                                              e.target.value
                                            )
                                          }
                                          className={`${inputClass} pl-10`}
                                        />
                                      </div>
                                      <input
                                        value={place.notes}
                                        onChange={(e) =>
                                          updateActivity(
                                            dayIndex,
                                            placeIndex,
                                            "notes",
                                            e.target.value
                                          )
                                        }
                                        placeholder="Notes (optional)"
                                        className={inputClass}
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() => addActivity(dayIndex)}
                                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 py-3 text-xs font-extrabold text-sky-600 transition hover:bg-sky-50"
                              >
                                <Plus size={15} />
                                Add activity
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="mt-5 flex items-start gap-2 rounded-xl bg-sky-50/70 p-3 text-xs leading-5 text-sky-700">
                  <Sparkles size={15} className="mt-0.5 shrink-0" />
                  Add as many days and activities as you need. Empty activity
                  names will not be saved.
                </div>
              </section>
            )}

            {!destinationReady && (
              <div className="rounded-2xl border border-dashed border-sky-200 bg-white p-5 text-center">
                <Route size={25} className="mx-auto text-sky-400" />
                <p className="mt-2 text-sm font-bold text-slate-700">
                  Your itinerary builder is waiting
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Select an existing destination or create your own to plan
                  your day-wise itinerary.
                </p>
              </div>
            )}

            {error && (
              <div className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                <X size={18} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            <div className="flex flex-col gap-3 rounded-3xl border border-slate-100 bg-white p-4 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:flex-row sm:p-5">
              <button
                type="button"
                onClick={() => navigate("/profile")}
                className="w-full rounded-2xl border border-slate-200 px-6 py-4 text-sm font-extrabold text-slate-600 transition hover:bg-slate-50 sm:w-1/2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-500 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-1/2"
              >
                <CheckCircle2 size={19} />
                Create My Trip
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTrip;
