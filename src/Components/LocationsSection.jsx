import React from 'react';
import { motion } from 'framer-motion';

const LocationsSection = () => {
  const locations = [
    "Indiranagar", "Koramangala", "Whitefield", "Jayanagar", 
    "HSR Layout", "MG Road", "Richmond Town", "Sadashivanagar"
  ];

  // Replace with your actual image URLs for each location
  const locationImages = {
    "Indiranagar": "https://tse3.mm.bing.net/th/id/OIP.0HMM_5hMr_JuP_XGuaMsGQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
    "Koramangala": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    "Whitefield": "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    "Jayanagar": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    "HSR Layout": "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    "MG Road": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    "Richmond Town": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    "Sadashivanagar": "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  };

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="relative rounded-2xl w-full h-96 overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Image collage for locations */}
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-4 p-4">
              {Object.entries(locationImages).slice(0,4).map(([location, url], index) => (
                <div key={index} className="relative rounded-xl overflow-hidden">
                  <img 
                    src={url} 
                    alt={`${location} interior design`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <span className="text-white font-medium text-lg">{location}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Interiors in <span className="text-gold-500">Different Locations</span>
            </h2>
            <p className="text-gray-600 mb-8">
              With deep expertise in creating bespoke interiors across Bangalore, we bring localized solutions to every project. 
              Our understanding of different neighborhoods allows us to create designs that resonate with the local character 
              while meeting your personal preferences.
            </p>
            <p className="text-gray-600 mb-10">
              We've successfully completed projects in all major areas of Bangalore, each with its unique challenges 
              and opportunities. This diverse experience enables us to deliver exceptional results regardless of location.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {locations.map((location, index) => (
                <motion.div 
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg py-3 px-4 text-center hover:bg-gold-500 hover:text-white hover:border-gold-500 transition cursor-pointer shadow-sm hover:shadow-md"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {location}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;