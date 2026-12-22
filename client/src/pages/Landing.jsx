import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Destinations from "../components/Destinations";
import Features from "../components/Features";
import GroupTrips from "../components/GroupTrips";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

function Landing() {
  return (
    <>
      

      <main>
        <Navbar />
        <Hero />
        <Destinations />
        <Features />
        <GroupTrips />
        <FAQ />
      </main>

      <Footer />
    </>
  );
}

export default Landing;