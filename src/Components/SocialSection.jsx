// src/components/SocialSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaFacebook, FaPinterest, FaYoutube, FaTwitter } from 'react-icons/fa';

const SocialSection = () => {
  const stats = [
    { value: "600K+", label: "Instagram Followers" },
    { value: "300K+", label: "Facebook Fans" },
    { value: "60K+", label: "Pinterest Followers" },
    { value: "9.8K+", label: "YouTube Subscribers" },
    { value: "4.6K+", label: "Projects Shared" }
  ];

  const socialPlatforms = [
    { icon: <FaInstagram />, name: "Instagram", color: "bg-gradient-to-r from-pink-500 to-purple-500" },
    { icon: <FaFacebook />, name: "Facebook", color: "bg-blue-600" },
    { icon: <FaPinterest />, name: "Pinterest", color: "bg-red-600" },
    { icon: <FaYoutube />, name: "YouTube", color: "bg-red-600" },
    { icon: <FaTwitter />, name: "Twitter", color: "bg-blue-400" }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-serif font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Follow Us & Get <span className="text-gold-500">Inspired</span>
          </motion.h2>
          <motion.p 
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Join our community for daily design inspiration, tips, and project showcases
          </motion.p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
            >
              <p className="text-3xl font-bold text-gold-500 mb-2">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="flex flex-wrap justify-center gap-6">
          {socialPlatforms.map((platform, index) => (
            <motion.a 
              key={index}
              href="#"
              className={`${platform.color} text-white p-5 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl">{platform.icon}</span>
              <span className="ml-2 font-medium">{platform.name}</span>
            </motion.a>
          ))}
        </div>
        
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <p className="text-gray-500 italic">Join thousands of design enthusiasts in our community</p>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialSection;