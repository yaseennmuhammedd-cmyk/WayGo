import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home,
  User,
  Mail,
  CalendarDays,
  MapPin,
  Users,
  Camera,
  Edit3,
  Save,
  X,
  Plane,
  Map,
  Wallet,
  Settings,
  ShieldCheck,
  LogOut,
  ArrowLeft,
  CheckCircle2,
  PlusCircle,
  ClipboardList,
  Compass,
  Bell,
  ArrowRight,
} from "lucide-react";

import heroImage from "../assets/woman-enjoying-rural-surroundings.jpg";

function Profile() {
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem("waygoUser");

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: "",
          email: "",
          dob: "",
          gender: "",
          address: "",
          bio: "",
          avatar: "",
        };
  });

  const [tripStats, setTripStats] = useState({
    created: 0,
    joined: 0,
    requests: 0,
  });

  useEffect(() => {
    const loggedInUser = JSON.parse(
      localStorage.getItem("waygoUser") || "null"
    );

    if (!loggedInUser) {
      navigate("/login");
      return;
    }

    setProfile((prev) => ({
      ...prev,
      ...loggedInUser,
    }));

    loadStats(loggedInUser);
  }, [navigate]);

  const isCurrentUser = (person, currentUser) => {
    if (!person || !currentUser) return false;

    return (
      (person.id &&
        currentUser.id &&
        String(person.id) === String(currentUser.id)) ||
      (person.email &&
        currentUser.email &&
        person.email.toLowerCase() ===
          currentUser.email.toLowerCase())
    );
  };

  const loadStats = (currentUser) => {
    const createdTrips = JSON.parse(
      localStorage.getItem("waygoCreatedTrips") || "[]"
    );

    const invitations = JSON.parse(
      localStorage.getItem("waygoInvitations") || "[]"
    );

    const requests = JSON.parse(
      localStorage.getItem("waygoJoinRequests") || "[]"
    );

    const myCreatedTrips = createdTrips.filter((trip) =>
      isCurrentUser(trip.owner, currentUser)
    );

    const acceptedInvitations = invitations.filter(
      (invitation) =>
        isCurrentUser(invitation.to, currentUser) &&
        invitation.status === "accepted"
    );

    const acceptedRequests = requests.filter(
      (request) =>
        isCurrentUser(request.from, currentUser) &&
        request.status === "accepted"
    );

    const joinedTripIds = new Set([
      ...acceptedInvitations.map((item) => String(item.tripId)),
      ...acceptedRequests.map((item) => String(item.tripId)),
    ]);

    const myIncomingRequests = requests.filter(
      (request) =>
        isCurrentUser(request.to, currentUser) &&
        request.status === "pending"
    );

    const mySentRequests = requests.filter(
      (request) =>
        isCurrentUser(request.from, currentUser) &&
        request.status === "pending"
    );

    const myInvitations = invitations.filter(
      (invitation) =>
        isCurrentUser(invitation.to, currentUser) &&
        invitation.status === "pending"
    );

    setTripStats({
      created: myCreatedTrips.length,
      joined: joinedTripIds.size,
      requests:
        myIncomingRequests.length +
        mySentRequests.length +
        myInvitations.length,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please select an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfile((prev) => ({
        ...prev,
        avatar: reader.result,
        image: reader.result,
      }));

      setSaved(false);
    };

    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const updatedProfile = {
      ...profile,
      image: profile.avatar || profile.image || "",
    };

    localStorage.setItem(
      "waygoUser",
      JSON.stringify(updatedProfile)
    );

    setProfile(updatedProfile);
    window.dispatchEvent(new Event("waygoAuthChanged"));

    setIsEditing(false);
    setSaved(true);
  };

  const handleCancel = () => {
    const savedProfile = localStorage.getItem("waygoUser");

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    setIsEditing(false);
    setSaved(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("waygoUser");
    localStorage.removeItem("waygoRememberMe");

    window.dispatchEvent(new Event("waygoAuthChanged"));

    navigate("/login");
  };

  const stats = [
    {
      label: "Trips Created",
      value: tripStats.created,
      icon: Plane,
    },
    {
      label: "Trips Joined",
      value: tripStats.joined,
      icon: Map,
    },
    {
      label: "Pending Requests",
      value: tripStats.requests,
      icon: Wallet,
    },
  ];

  const dashboardCards = [
    {
      title: "Create a Trip",
      description: "Plan a new adventure",
      icon: PlusCircle,
      link: "/create-trip",
      color: "text-sky-300",
    },
    {
      title: "My Created Trips",
      description: "Manage your created trips",
      icon: Plane,
      link: "/my-created-trips",
      color: "text-blue-300",
    },
    {
      title: "My Joined Trips",
      description: "View trips you have joined",
      icon: Compass,
      link: "/my-joined-trips",
      color: "text-green-300",
    },
    {
      title: "My Invitations",
      description: "View your trip invitations",
      icon: Bell,
      link: "/my-invitations",
      color: "text-purple-300",
    },
    {
      title: "Join Requests",
      description: "Manage incoming and sent requests",
      icon: ClipboardList,
      link: "/join-requests",
      color: "text-orange-300",
    },
    {
      title: "Explore Trips",
      description: "Discover available group trips",
      icon: MapPin,
      link: "/trips",
      color: "text-pink-300",
    },
  ];

  const inputClass =
    "w-full border-b border-white/25 bg-transparent py-3 text-sm text-white outline-none transition placeholder:text-white/50 focus:border-sky-400";

  if (!profile) return null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <img
        src={heroImage}
        alt="Travel background"
        className="fixed inset-0 h-full w-full object-cover"
      />

      <div className="fixed inset-0 bg-gradient-to-r from-slate-950/65 via-slate-950/50 to-slate-950/35" />

      <header className="relative z-20 mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 lg:px-12">
        <Link to="/" className="flex items-center gap-2">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="#030712" />
            <rect
              x="0.75"
              y="0.75"
              width="34.5"
              height="34.5"
              rx="9.25"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <path
              d="M8.5 14L13 24L18 15L23 24L27.5 12"
              stroke="white"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="8.5" cy="14" r="1.8" fill="#38BDF8" />
            <circle cx="27.5" cy="12" r="3" fill="#38BDF8" />
          </svg>

          <span className="text-2xl font-bold text-white">
            way<span className="text-sky-400">go</span>
          </span>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-sky-400 hover:text-sky-400"
        >
          <Home size={17} />
          Home
        </Link>
      </header>

      <main className="relative z-10 mx-auto max-w-[1200px] px-5 pb-16 pt-8 sm:px-8">
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="mb-7 flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-sky-300"
          >
            <ArrowLeft size={17} />
            Back to Home
          </button>

          <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-sky-300">
            YOUR WAYGO ACCOUNT
          </div>

          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            My Profile
          </h1>

          <p className="mt-3 text-sm text-white/75 sm:text-base">
            Manage your account, trips, invitations and travel experiences.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[350px_1fr]">
          {/* Left Profile Card */}
          <section className="overflow-hidden rounded-3xl border border-white/20 bg-slate-950/45 p-6 shadow-2xl backdrop-blur-xl">
            <div className="text-center">
              <div className="relative mx-auto mb-5 h-32 w-32">
                {profile.avatar || profile.image ? (
                  <img
                    src={profile.avatar || profile.image}
                    alt="Profile"
                    className="h-32 w-32 rounded-full border-4 border-sky-400 object-cover"
                  />
                ) : (
                  <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-sky-400 bg-sky-400/20 text-4xl font-bold text-sky-300">
                    {profile.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}

                {isEditing && (
                  <label className="absolute bottom-0 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-4 border-slate-950 bg-sky-400 text-slate-950 transition hover:bg-sky-300">
                    <Camera size={17} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <h2 className="text-2xl font-bold text-white">
                {profile.name || "WAYGO Traveler"}
              </h2>

              <p className="mt-2 break-all text-sm text-white/70">
                {profile.email}
              </p>

              <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/15 px-4 py-2 text-xs font-semibold text-sky-300">
                <ShieldCheck size={15} />
                WAYGO Member
              </div>
            </div>

            <div className="my-6 border-t border-white/20" />

            <div className="space-y-5">
              <div className="flex items-center gap-3 text-sm text-white/80">
                <MapPin size={18} className="shrink-0 text-sky-300" />
                <span>{profile.address || "Add your location"}</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-white/80">
                <CalendarDays size={18} className="shrink-0 text-sky-300" />
                <span>WAYGO Member</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-white/80">
                <Plane size={18} className="shrink-0 text-sky-300" />
                <span>Travel enthusiast</span>
              </div>
            </div>

            <div className="my-6 border-t border-white/20" />

            <div>
              <h3 className="mb-4 text-xs font-bold tracking-[0.18em] text-sky-300">
                MY TRAVEL SPACE
              </h3>

              <div className="space-y-2">
                {dashboardCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <Link
                      key={card.title}
                      to={card.link}
                      className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-white/10"
                    >
                      <Icon
                        size={19}
                        className={`shrink-0 ${card.color}`}
                      />

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white transition group-hover:text-sky-300">
                          {card.title}
                        </p>

                        <p className="mt-0.5 text-xs text-white/50">
                          {card.description}
                        </p>
                      </div>

                      <ArrowRight
                        size={16}
                        className="shrink-0 text-white/40 transition group-hover:translate-x-1 group-hover:text-sky-300"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="my-6 border-t border-white/20" />

            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 py-3 text-sm font-semibold text-white/85 transition hover:border-red-400/50 hover:bg-red-400/10 hover:text-red-300"
            >
              <LogOut size={17} />
              Logout
            </button>
          </section>

          {/* Right Content */}
          <div className="space-y-7">
            {/* Statistics */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/20 bg-slate-950/45 p-5 backdrop-blur-xl"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
                      <Icon size={20} />
                    </div>

                    <h3 className="text-2xl font-bold text-white">
                      {stat.value}
                    </h3>

                    <p className="mt-1 text-xs text-white/70">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </section>

            {/* Personal Information */}
            <section className="rounded-3xl border border-white/20 bg-slate-950/45 p-6 backdrop-blur-xl sm:p-8">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Personal Information
                  </h2>

                  <p className="mt-1 text-sm text-white/65">
                    Your account details and personal information.
                  </p>
                </div>

                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 rounded-full border border-sky-400/50 px-4 py-2 text-sm font-semibold text-sky-300 transition hover:bg-sky-400 hover:text-slate-950"
                  >
                    <Edit3 size={16} />
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white/80 transition hover:text-white"
                    >
                      <X size={16} />
                      Cancel
                    </button>

                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 rounded-full bg-sky-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
                    >
                      <Save size={16} />
                      Save
                    </button>
                  </div>
                )}
              </div>

              {saved && (
                <div className="mb-6 flex items-center gap-2 rounded-xl border border-green-400/30 bg-green-400/15 p-3 text-sm text-green-300">
                  <CheckCircle2 size={18} />
                  Profile updated successfully!
                </div>
              )}

              <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/65">
                    <User size={15} />
                    FULL NAME
                  </label>

                  {isEditing ? (
                    <input
                      name="name"
                      value={profile.name || ""}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  ) : (
                    <p className="border-b border-white/20 py-3 text-sm text-white">
                      {profile.name || "Not provided"}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/65">
                    <Mail size={15} />
                    EMAIL ADDRESS
                  </label>

                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={profile.email || ""}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  ) : (
                    <p className="border-b border-white/20 py-3 text-sm text-white">
                      {profile.email || "Not provided"}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/65">
                    <CalendarDays size={15} />
                    DATE OF BIRTH
                  </label>

                  {isEditing ? (
                    <input
                      type="date"
                      name="dob"
                      value={profile.dob || ""}
                      onChange={handleChange}
                      className={`${inputClass} [color-scheme:dark]`}
                    />
                  ) : (
                    <p className="border-b border-white/20 py-3 text-sm text-white">
                      {profile.dob
                        ? new Date(
                            `${profile.dob}T00:00:00`
                          ).toLocaleDateString("en-IN")
                        : "Not provided"}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/65">
                    <Users size={15} />
                    GENDER
                  </label>

                  {isEditing ? (
                    <select
                      name="gender"
                      value={profile.gender || ""}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="" className="bg-slate-900">
                        Select Gender
                      </option>
                      <option value="Male" className="bg-slate-900">
                        Male
                      </option>
                      <option value="Female" className="bg-slate-900">
                        Female
                      </option>
                      <option value="Other" className="bg-slate-900">
                        Other
                      </option>
                      <option
                        value="Prefer not to say"
                        className="bg-slate-900"
                      >
                        Prefer not to say
                      </option>
                    </select>
                  ) : (
                    <p className="border-b border-white/20 py-3 text-sm text-white">
                      {profile.gender || "Not provided"}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/65">
                    <MapPin size={15} />
                    ADDRESS
                  </label>

                  {isEditing ? (
                    <input
                      name="address"
                      value={profile.address || ""}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  ) : (
                    <p className="border-b border-white/20 py-3 text-sm text-white">
                      {profile.address || "Not provided"}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-semibold text-white/65">
                    ABOUT ME
                  </label>

                  {isEditing ? (
                    <textarea
                      name="bio"
                      rows={3}
                      value={profile.bio || ""}
                      onChange={handleChange}
                      className={`${inputClass} resize-none`}
                    />
                  ) : (
                    <p className="border-b border-white/20 py-3 text-sm leading-6 text-white/90">
                      {profile.bio || "No bio added yet."}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Account Settings */}
            <section className="rounded-3xl border border-white/20 bg-slate-950/45 p-6 backdrop-blur-xl sm:p-8">
              <h2 className="mb-5 text-xl font-bold text-white">
                Account Settings
              </h2>

              <button
                onClick={() => navigate("/subscription")}
                className="flex w-full items-center justify-between rounded-2xl border border-white/15 p-4 text-left transition hover:border-sky-400/50 hover:bg-white/10"
              >
                <div className="flex items-center gap-3">
                  <Settings size={20} className="text-sky-300" />

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Subscription
                    </p>
                    <p className="mt-1 text-xs text-white/65">
                      Manage your WAYGO plan
                    </p>
                  </div>
                </div>

                <ArrowRight size={17} className="text-white/60" />
              </button>
            </section>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-white/55">
          © 2026 WAYGO. Explore more. Travel together.
        </div>
      </main>
    </div>
  );
}

export default Profile;