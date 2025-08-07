// src/App.js
import React, { useState, useEffect } from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import SafetySection from './Components/SafetySection';
import ProcessSection from './Components/ProcessSection';
import ConsultationSection from './Components/ConsultationSection';
import ServicesSection from './Components/ServicesSection';
import Testimonials from './Components/Testimonials';
import JourneySection from './Components/JourneySection';
import SocialSection from './Components/SocialSection';
import LocationsSection from './Components/LocationsSection';
import Footer from './Components/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';
import WhyChooseUs from './Components/WhyChooseUs';
import Achievements from './Components/Achievements';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true
    });
    
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
        <div className="animate-pulse">
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-24 h-24 mx-auto" />
          <div className="mt-4 text-center">
            <div className="h-2 bg-gray-200 rounded w-48 mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans bg-white text-gray-900 antialiased">
      <Navbar />
      <div id="home"><Hero /></div>
      <SafetySection />
      <div id="process"><ProcessSection /></div>
      <div id="consultation"><ConsultationSection /></div>
      <div id="why-choose-us"><WhyChooseUs /></div>
      <div id="services"><ServicesSection /></div>
      <Achievements />
      <div id="testimonials"><Testimonials /></div>
      <JourneySection />
      <SocialSection />
      <div id="contact"><LocationsSection /></div>
      <Footer />
    </div>
  );
}

export default App;