import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="relative bg-gradient-to-r from-gray-900 to-gray-800 min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 z-0"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80')" 
        }}
      ></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-40 h-40 rounded-full bg-gold-500 opacity-20 blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-60 h-60 rounded-full bg-blue-500 opacity-20 blur-3xl"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-20 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">
            Best <span className="text-gold-500">Interior Designers</span>
          </h1>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-8">
            in Bangalore
          </h2>
          <p className="text-lg md:text-xl max-w-lg mx-auto mb-12 opacity-90">
            Creating spaces that reflect your personality and enhance your lifestyle
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20">
            <motion.button 
              className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-3 md:px-10 md:py-4 rounded-md font-medium text-base md:text-lg transition transform hover:-translate-y-1 shadow-lg shadow-gold-500/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsFormOpen(true)}
            >
              Book Free Consultation
            </motion.button>
            <motion.button 
              className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-3 md:px-10 md:py-4 rounded-md font-medium text-base md:text-lg transition shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Our Portfolio
            </motion.button>
          </div>
        </motion.div>
        
        {/* Stats */}
        <motion.div 
          className="flex justify-center gap-8 md:gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-serif font-bold text-gold-500">6500+</div>
            <div className="text-white text-sm md:text-base">Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-serif font-bold text-gold-500">98%</div>
            <div className="text-white text-sm md:text-base">Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-serif font-bold text-gold-500">20+</div>
            <div className="text-white text-sm md:text-base">Years</div>
          </div>
        </motion.div>
      </div>

      {/* Consultation Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFormOpen(false)}
          >
            <motion.div 
              className="bg-white rounded-lg max-w-md w-full p-6 md:p-8 relative"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                onClick={() => setIsFormOpen(false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <h3 className="text-2xl font-bold text-gray-800 mb-2">Book Free Consultation</h3>
              <p className="text-gray-600 mb-6">Fill out the form and we'll get back to you within 24 hours</p>

              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition"
                    placeholder="+91 9876543210"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service Interested In</label>
                  <select 
                    id="service" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="residential">Residential Interior Design</option>
                    <option value="commercial">Commercial Interior Design</option>
                    <option value="office">Office Space Design</option>
                    <option value="modular">Modular Kitchen</option>
                    <option value="complete">Complete Home Makeover</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Requirements</label>
                  <textarea 
                    id="message" 
                    rows="4" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-gray-400-500 hover:bg-gold-600 text-black py-3 px-4 rounded-md font-medium transition transform hover:-translate-y-0.5 shadow-md"
                >
                  Submit Request
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Hero;