// src/components/SafetySection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaRocket, FaHeart, FaLock } from 'react-icons/fa';

const SafetySection = () => {
  const safetyFeatures = [
    {
      icon: <FaShieldAlt className="text-3xl" />,
      title: "Safe & Secure",
      description: "Our commitment to safety ensures peace of mind throughout your project",
      value: "6,500+",
      label: "Projects Completed"
    },
    {
      icon: <FaRocket className="text-3xl" />,
      title: "Fast Completion",
      description: "Efficient processes that deliver results without compromising quality",
      value: "45 Days",
      label: "Average Project Time"
    },
    {
      icon: <FaHeart className="text-3xl" />,
      title: "Client Focused",
      description: "Your satisfaction is our top priority at every stage of the process",
      value: "98%",
      label: "Client Satisfaction"
    },
    {
      icon: <FaLock className="text-3xl" />,
      title: "Transparent Pricing",
      description: "No hidden costs, clear breakdown of all expenses upfront",
      value: "₹15Cr+",
      label: "Total Value Delivered"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gold-500 opacity-10 blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-blue-500 opacity-10 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-serif font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What Makes You Feel <span className="text-gold-500">Safe?</span>
          </motion.h2>
          <motion.p 
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Our commitment to excellence ensures your peace of mind throughout the design journey
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {safetyFeatures.map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 transition-all hover:shadow-2xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="bg-gold-100 p-4 rounded-full mb-6">
                  <div className="text-gold-500">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-6">{feature.description}</p>
                <div className="mt-auto">
                  <p className="text-3xl font-serif font-bold text-gold-500">{feature.value}</p>
                  <p className="text-gray-600">{feature.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SafetySection;