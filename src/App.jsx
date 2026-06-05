
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import QuickContact from "./components/QuickContact";
import Stats from "./components/Stats";
import About from "./components/About";
import Services from "./components/Services";
import EmergencyProcess from "./components/EmergencyProcess";
import WhyChooseUs from "./components/WhyChooseUs";
import ServiceAreas from "./components/ServiceAreas";
import EmergencyCTA from "./components/EmergencyCTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import MobileCallBar from "./components/MobileCallBar";
import ThirukkuralSection from "./components/ThirukkuralSection";

function App() {
  const [language, setLanguage] = useState("en");

  return (
    <>
      {/* Emergency Top Bar */}
      <div className="bg-red-600 text-white text-center py-2 font-bold">
        🚑{" "}
        {language === "en"
          ? "Emergency Ambulance Service - Call 9976091781,9787757475"
          : "அவசர ஆம்புலன்ஸ் சேவை - 9976091781,9787757475"}
      </div>

      {/* Navbar */}
      <Navbar
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Content */}
      <div className="pb-20 md:pb-0">
        <Hero language={language} />

        <QuickContact language={language} />

        <Stats />

        <About language={language} />

    

        <Services language={language} />

        <EmergencyProcess />

        <WhyChooseUs language={language} />

        <ServiceAreas language={language} />

        <EmergencyCTA language={language} />

        <Contact language={language} />

        <Footer language={language} />
      </div>

      {/* Floating Buttons */}
      <FloatingWhatsApp />

      <MobileCallBar />
    </>
  );
}

export default App;
