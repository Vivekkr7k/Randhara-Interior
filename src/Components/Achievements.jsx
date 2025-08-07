import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaLeaf, FaMedal, FaHome } from 'react-icons/fa';

const Achievements = () => {
  const awards = [
    { 
      icon: <FaTrophy className="text-4xl" />,
      title: "Best Interior Design Studio", 
      year: "2023",
      color: "text-amber-400"
    },
    { 
      icon: <FaLeaf className="text-4xl" />,
      title: "Innovation in Sustainable Design", 
      year: "2024",
      color: "text-emerald-400"
    },
    { 
      icon: <FaMedal className="text-4xl" />,
      title: "Customer Excellence Award", 
      year: "2025",
      color: "text-blue-400"
    },
    { 
      icon: <FaHome className="text-4xl" />,
      title: "Top Residential Design Firm", 
      year: "2026",
      color: "text-rose-400"
    }
  ];

  return (
    <section className="relative py-28 overflow-hidden">
      {/* Premium background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Luxury interior background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-white">
            Experience Recognized By <span className="text-gold-400">Renowned Platforms</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Our commitment to excellence has been acknowledged by industry leaders worldwide
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((award, index) => (
            <motion.div 
              key={index}
              className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 overflow-hidden relative group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
            >
              {/* Apple-style gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${award.color.replace('text-', 'from-')}/20`}></div>
              
              <div className="relative z-10">
                <div className={`mb-6 flex justify-center ${award.color}`}>
                  {award.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">{award.title}</h3>
                <div className="text-4xl font-serif font-bold text-gold-400 mb-6">{award.year}</div>
                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;