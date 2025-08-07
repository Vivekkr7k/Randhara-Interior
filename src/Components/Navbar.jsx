import React, { useState, useEffect } from 'react';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 100, // Adjust for navbar height
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top contact bar - responsive layout */}
      <div className="bg-gray-900 text-white py-2 text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <div className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0 items-center">
              <div className="flex items-center">
                <FaPhone className="text-gold-500 mr-2" size={14} />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="text-gold-500 mr-2" size={14} />
                <span>info@randharainteriors.com</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <button 
                className="bg-gold-500 hover:bg-gold-600 px-3 py-1 rounded transition"
                onClick={() => scrollToSection('consultation')}
              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main navigation */}
      <div className="sticky top-0 z-50">
        <nav className={`transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
            <div 
              className="flex items-center cursor-pointer" 
              onClick={() => scrollToSection('home')}
            >
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 bg-gray-200 border-2 border-dashed rounded-xl" />
                <img 
                  src={logo} 
                  alt="Randhara Logo"
                  className="relative w-full h-full object-contain rounded-xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="ml-3">
                <h1 className="text-2xl font-bold font-serif">Randhara</h1>
                <p className="text-xs text-gray-500">Interior Design Studio</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition"
                onClick={() => scrollToSection('home')}
              >
                Home
              </button>
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition"
                onClick={() => scrollToSection('services')}
              >
                Services
              </button>
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition"
                onClick={() => scrollToSection('process')}
              >
                Process
              </button>
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition"
                onClick={() => scrollToSection('why-choose-us')}
              >
                Why Choose Us
              </button>
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition"
                onClick={() => scrollToSection('testimonials')}
              >
                Testimonials
              </button>
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition"
                onClick={() => scrollToSection('contact')}
              >
                Contact
              </button>
            </div>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden text-gray-700 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </nav>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="flex flex-col space-y-4 px-4 py-4 border-t">
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition py-2 border-b text-left"
                onClick={() => scrollToSection('home')}
              >
                Home
              </button>
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition py-2 border-b text-left"
                onClick={() => scrollToSection('services')}
              >
                Services
              </button>
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition py-2 border-b text-left"
                onClick={() => scrollToSection('process')}
              >
                Process
              </button>
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition py-2 border-b text-left"
                onClick={() => scrollToSection('why-choose-us')}
              >
                Why Choose Us
              </button>
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition py-2 border-b text-left"
                onClick={() => scrollToSection('testimonials')}
              >
                Testimonials
              </button>
              <button 
                className="text-gray-700 hover:text-gold-500 font-medium transition py-2 border-b text-left"
                onClick={() => scrollToSection('contact')}
              >
                Contact
              </button>
              <button 
                className="bg-gold-500 hover:bg-gold-600 text-white px-4 py-2 rounded-md font-medium mt-4"
                onClick={() => scrollToSection('consultation')}
              >
                Book Consultation
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;