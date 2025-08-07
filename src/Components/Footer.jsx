// src/components/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPinterestP } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-gold-500/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <div>
            <div className="flex items-center mb-6">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
              <div className="ml-3">
                <h1 className="text-2xl font-bold font-serif"><span className="text-gold-500">Randhara</span></h1>
                <p className="text-xs text-gray-400">Interior Design Studio</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Creating beautiful, functional spaces that reflect your personality and enhance your lifestyle since 2010.
            </p>
            <div className="flex space-x-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPinterestP].map((Icon, index) => (
                <motion.a 
                  key={index}
                  href="#"
                  className="bg-gray-800 hover:bg-gold-500 p-3 rounded-full transition"
                  whileHover={{ y: -5 }}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "Projects", "Services", "About", "Process", "Contact"].map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-gold-500 transition flex items-center">
                    <span className="w-2 h-2 bg-gold-500 rounded-full mr-2"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {["Residential Interiors", "Commercial Spaces", "Restaurant & Cafe", "Retail Design", "Hospitality Design", "Space Planning"].map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-gold-500 transition flex items-center">
                    <span className="w-2 h-2 bg-gold-500 rounded-full mr-2"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-gold-500 mt-1 mr-3" />
                <span className="text-gray-400">123 Design Street, Bangalore, Karnataka 560001</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-gold-500 mr-3" />
                <span className="text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-gold-500 mr-3" />
                <span className="text-gray-400">info@randharainteriors.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-gray-800 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} Randhara
       Interior Design Studio. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Creating beautiful spaces since 2010
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;