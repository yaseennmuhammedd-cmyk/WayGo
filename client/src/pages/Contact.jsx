import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import ContactHero from "../components/ContactHero";
import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";
import FAQ from "../components/FAQ";
import ContactCTA from "../components/ContactCTA";

export default function Contact() {
  return (
    <>
      <Navbar />

      <main>
        <ContactHero />
        <ContactInfo />
        <ContactForm />
        <FAQ />
        <ContactCTA />
      </main>

      <Footer />
    </>
  );
}