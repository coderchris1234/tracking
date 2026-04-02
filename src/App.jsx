import { useState, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrackingResult from "./components/TrackingResult";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  const [activeTracking, setActiveTracking] = useState(null);
  const resultRef = useRef(null);

  const handleTrack = (id) => {
    setActiveTracking(id);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleReset = () => {
    setActiveTracking(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavTrack = () => {
    document.getElementById("track")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
      <Navbar onNavTrack={handleNavTrack} />
      <Hero onTrack={handleTrack} />
      {activeTracking && (
        <div ref={resultRef} className="tracking-section">
          <TrackingResult trackingId={activeTracking} onReset={handleReset} />
        </div>
      )}
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}
