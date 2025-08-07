// src/components/ConsultationSection.jsx
import React from 'react';
import { motion } from 'framer-motion';

const ConsultationSection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
      <div className="absolute top-20 right-20 w-60 h-60 rounded-full bg-gold-500 opacity-10 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Reach Out Today to Discuss <span className="text-gold-500">Your Vision!</span>
            </h2>
            <p className="text-gray-300 mb-8 max-w-lg mx-auto lg:mx-0">
              Schedule a free consultation with our design experts to explore how we can transform your space
            </p>
            
            <motion.div 
              className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto lg:mx-0 border border-white border-opacity-20"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-bold mb-2">Green Space, Premium Finish</h3>
              <p className="text-gray-300 mb-6">Eco-friendly designs with luxury finishes</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                  <p className="text-4xl font-serif font-bold text-gold-500">98%</p>
                  <p className="text-gray-300">Client Satisfaction</p>
                </div>
                <div>
                  <p className="text-4xl font-serif font-bold text-gold-500">45</p>
                  <p className="text-gray-300">Days Average</p>
                </div>
              </div>
              
              <motion.button 
                className="bg-gold-500 hover:bg-gold-600 text-white w-full py-4 rounded-lg font-medium transition shadow-lg shadow-gold-500/30"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Book Free Consultation
              </motion.button>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 border border-white border-opacity-20">
              <h3 className="text-2xl font-bold mb-6 text-center">
                See How We Transform <span className="text-gold-500">Dreams into Reality</span>
              </h3>
              
              <div className="space-y-6">
                {[
                  { service: "Design Consultation", value: "Free" },
                  { service: "3D Visualization", value: "Included" },
                  { service: "Material Selection", value: "150+ Options" },
                  { service: "Project Management", value: "Dedicated Team" },
                  { service: "Post-Completion Support", value: "1 Year" }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center pb-4 border-b border-white border-opacity-20">
                    <span className="font-medium">{item.service}</span>
                    <span className="font-bold text-gold-500">{item.value}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 bg-gold-500 bg-opacity-20 p-4 rounded-lg border border-gold-500 border-opacity-30">
                <p className="text-center text-gold-300">Limited slots available this month</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationSection;