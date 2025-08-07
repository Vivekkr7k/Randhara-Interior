import React from 'react';
import { motion } from 'framer-motion';

const JourneySection = () => {
  const milestones = [
    {
      year: "2010",
      title: "Founding Vision",
      description: "Established with a passion for creating beautiful, functional spaces that enhance quality of life",
      image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
      year: "2015",
      title: "Expansion",
      description: "Expanded services to commercial and hospitality sectors, winning our first major awards",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80"
    },
    {
      year: "2020",
      title: "Sustainability Focus",
      description: "Pioneered eco-friendly design practices with sustainable materials and energy-efficient solutions",
      image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80"
    },
    {
      year: "2023",
      title: "Today",
      description: "Recognized as Bangalore's premier interior design studio with over 6,500 successful projects",
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Our Interior Design <span className="text-gold-500">Journey</span>
            </h2>
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div 
                  key={index}
                  className="flex"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className="mr-4 flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center z-10">
                      <span className="font-bold">{milestone.year}</span>
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="relative h-24 w-0.5 my-2">
                        <div className="absolute inset-0 bg-gradient-to-b from-gold-500/30 to-transparent"></div>
                        <img 
                          src={milestone.image}
                          alt={`${milestone.year} milestone`}
                          className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full object-cover border-2 border-gold-500/50"
                          style={{ top: '50%', transform: 'translate(-50%, -50%)' }}
                        />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{milestone.title}</h3>
                    <p className="text-gray-300">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            className="relative rounded-2xl w-full h-96 overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://tse2.mm.bing.net/th/id/OIP.3ylKyd2Z_JfZ2H_lh0tmPAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Our design journey"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <h3 className="text-2xl font-serif font-bold text-white">
                Building Dreams Since 2010
              </h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;