import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Destinations from "../components/Destinations";
import GroupTrips from "../components/GroupTrips";

export default function Trips() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* Destinations including Jaipur */}
        <Destinations />

        {/* Featured Group Trips */}
        <GroupTrips />
      </main>

      <Footer />
    </>
  );
}