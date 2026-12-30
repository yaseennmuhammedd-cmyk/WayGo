import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Public Pages
import Landing from "./pages/Landing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import Trips from "./pages/Trips";
import DestinationDetails from "./pages/DestinationDetails";

// Authentication Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

// User Pages
import Profile from "./pages/Profile";
import Subscription from "./pages/Subscription";
import InviteMembers from "./pages/InviteMembers";
import TripMembers from "./pages/TripMembers";
import JoinTripRequest from "./pages/JoinTripRequest";
import MyJoinRequests from "./pages/MyJoinRequests";
import MyInvitations from "./pages/MyInvitations";
import CreateTrip from "./pages/CreateTrip";
import MyCreatedTrips from "./pages/MyCreatedTrips";
import MyCreatedTripDetails from "./pages/MyCreatedTripDetails";
import MyJoinedTrips from "./pages/MyJoinedTrips";

// Admin Pages
import AdminSubscriptions from "./pages/AdminSubscriptions";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/destinations/:id" element={<DestinationDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />

        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* User Dashboard */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/subscription" element={<Subscription />} />

        {/* Created Trips */}
        <Route path="/create-trip" element={<CreateTrip />} />
        <Route path="/my-created-trips" element={<MyCreatedTrips />} />
        <Route
          path="/my-created-trips/:tripId"
          element={<MyCreatedTripDetails />}
        />

        {/* Joined Trips */}
        <Route path="/my-joined-trips" element={<MyJoinedTrips />} />

        {/* Trip Members */}
        <Route
          path="/trips/:tripId/members"
          element={<TripMembers />}
        />

        {/* Invite Members */}
        <Route
          path="/trips/:tripId/invite"
          element={<InviteMembers />}
        />

        {/* Received Invitations */}
        <Route path="/my-invitations" element={<MyInvitations />} />

        {/* Join Trip Request */}
        <Route
          path="/trips/:tripId/join-request"
          element={<JoinTripRequest />}
        />

        {/* Sent and Incoming Join Requests */}
        <Route path="/join-requests" element={<MyJoinRequests />} />

        {/* Admin Routes */}
        <Route
          path="/admin/subscriptions"
          element={<AdminSubscriptions />}
        />

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
