// src/components/ServicesSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaBuilding, FaUtensils, FaStore, FaHotel, FaChevronRight } from 'react-icons/fa';

const ServicesSection = () => {
  const services = [
    {
      icon: <FaHome />,
      title: "Residential Interiors",
      items: ["Living Room", "Bedroom", "Kitchen", "Bathroom", "Home Office"],
      bgColor: "bg-blue-50"
    },
    {
      icon: <FaBuilding />,
      title: "Commercial Spaces",
      items: ["Office Design", "Reception Areas", "Conference Rooms", "Co-working Spaces"],
      bgColor: "bg-green-50"
    },
    {
      icon: <FaUtensils />,
      title: "Restaurant & Cafe",
      items: ["Interior Design", "Layout Planning", "Brand Integration", "Lighting Design"],
      bgColor: "bg-yellow-50"
    },
    {
      icon: <FaStore />,
      title: "Retail Spaces",
      items: ["Store Design", "Visual Merchandising", "Brand Experience", "Fixtures Design"],
      bgColor: "bg-purple-50"
    },
    {
      icon: <FaHotel />,
      title: "Hospitality",
      items: ["Hotel Lobbies", "Guest Rooms", "Restaurant Spaces", "Wellness Areas"],
      bgColor: "bg-pink-50"
    }
  ];

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-60 h-60 rounded-full bg-gold-500 opacity-10 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-serif font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            We Specialize in <span className="text-gold-500">Wide Range of Services</span>
          </motion.h2>
          <motion.p 
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Comprehensive interior design solutions for every space and requirement
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className={`${service.bgColor} rounded-2xl shadow-md p-6 transition-all hover:shadow-xl`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
            >
              <div className="text-gold-500 text-3xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <ul className="space-y-2 mb-6">
                {service.items.map((item, idx) => (
                  <li key={idx} className="flex items-center">
                    <span className="w-2 h-2 bg-gold-500 rounded-full mr-2"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="flex items-center text-gold-500 font-medium hover:text-gold-600 transition">
                View Projects <FaChevronRight className="ml-2 text-sm" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;