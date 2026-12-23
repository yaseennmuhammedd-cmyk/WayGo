import Navbar from "../components/Navbar";
import AboutHero from "../components/AboutHero";
import OurStory from "../components/OurStory";
import MissionVision from "../components/MissionVision";
import CoreValues from "../components/CoreValues";
import WhyChooseWaygo from "../components/WhyChooseWaygo";
import AboutCTA from "../components/AboutCTA";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <main>
        <Navbar />
        <AboutHero />
        <OurStory />
        <MissionVision />
        <CoreValues />
        <WhyChooseWaygo />
        <AboutCTA />
      </main>

      <Footer />
    </>
  );
}

export default About;