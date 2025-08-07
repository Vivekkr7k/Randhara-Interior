import React from 'react';
import { motion } from 'framer-motion';
import {
  FaClipboardList,
  FaPencilRuler,
  FaPalette,
  FaHammer,
  FaHome,
  FaCheckCircle,
} from 'react-icons/fa';

const steps = [
  { icon: FaClipboardList, title: 'Consultation', description: 'We understand your vision, requirements, and budget' },
  { icon: FaPencilRuler, title: 'Design Concept', description: 'Our designers create customized concepts for your space' },
  { icon: FaPalette, title: 'Material Selection', description: 'Choose from our curated collection of premium materials' },
  { icon: FaHammer, title: 'Execution', description: 'Skilled craftsmen bring the design to life with precision' },
  { icon: FaHome, title: 'Handover', description: 'We deliver your dream space with a comprehensive walkthrough' }
];

const ProcessSection = () => (
  <section className="relative py-24 overflow-hidden">
    {/* Luxury background image with overlay */}
    <div className="absolute inset-0 z-0">
      <div 
        className="w-full h-full bg-[url('https://images.unsplash.com/photo-1600121848594-d8644e57abab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center"
        style={{ filter: 'brightness(0.4)' }}
      />
      <div className="absolute inset-0 bg-black opacity-30"></div>
    </div>

    <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
      <motion.h2
        className="text-4xl font-serif font-bold text-white mb-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Get Your Dream Home in <span className="text-gold-500">5 Simple Steps</span>
      </motion.h2>
      <motion.p
        className="text-gray-300 max-w-2xl mx-auto mb-16 text-lg"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        Our streamlined process ensures a stress‑free experience from concept to completion
      </motion.p>

      <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between space-y-12 md:space-y-0">
        {/* Connector horizontal line */}
        <div className="hidden md:block absolute top-1/2 left-6 right-6 border-t border-white border-opacity-20 z-0"></div>

        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={index}
              className="relative z-10 flex flex-col items-center text-center px-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="bg-white text-gold-500 w-20 h-20 flex items-center justify-center rounded-full shadow-lg mb-6 transition-all hover:bg-gold-500 hover:text-white">
                <Icon size={28} />
              </div>
              <h3 className="text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-gray-300">{step.description}</p>
              <div className="mt-3 flex items-center text-sm text-gold-400">
                <FaCheckCircle className="mr-1" /> Step {index + 1}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ProcessSection;