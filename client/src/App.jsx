import { BrowserRouter, Routes, Route } from "react-router-dom";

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
import JoinTripRequest from "./pages/JoinTripRequest";

// Admin Pages
import AdminSubscriptions from "./pages/AdminSubscriptions";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/trips" element={<Trips />} />

        <Route
          path="/destinations/:id"
          element={<DestinationDetails />}
        />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />

        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* User Routes */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/subscription" element={<Subscription />} />

        <Route
          path="/trips/:tripId/invite"
          element={<InviteMembers />}
        />

        <Route
          path="/trips/:tripId/join-request"
          element={<JoinTripRequest />}
        />

        {/* Admin Routes */}
        <Route
          path="/admin/subscriptions"
          element={<AdminSubscriptions />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;