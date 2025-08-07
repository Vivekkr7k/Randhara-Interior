// src/components/Testimonials.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      quote: "Luxury Interiors transformed our apartment into a dream home. Their attention to detail and creative solutions exceeded our expectations. The team was professional and delivered on time.",
      author: "Rajesh Kumar",
      project: "3BHK Apartment, Whitefield",
      rating: 5
    },
    {
      quote: "Working with Luxury Interiors on our office redesign was a pleasure. They understood our brand perfectly and created a space that inspires creativity and productivity among our team.",
      author: "Priya Sharma",
      project: "Corporate Office, MG Road",
      rating: 5
    },
    {
      quote: "The cafe design they created has become our biggest competitive advantage. Customers love the ambiance and keep coming back! The investment was worth every penny.",
      author: "Vikram Singh",
      project: "Artisan Cafe, Koramangala",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gray-50 opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-serif font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Design Experiences Shared By <span className="text-gold-500">Our Happy Clients</span>
          </motion.h2>
          <motion.p 
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Hear what our clients have to say about working with us
          </motion.p>
        </div>
        
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute top-0 left-0 w-full h-full bg-gold-500 rounded-2xl transform rotate-1"></div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              className="bg-white rounded-2xl p-8 md:p-12 relative shadow-xl"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5 }}
            >
              <FaQuoteLeft className="text-gold-500 text-5xl absolute top-8 left-8 opacity-10" />
              
              <div className="relative z-10">
                <p className="text-xl italic mb-8">"{testimonials[activeIndex].quote}"</p>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div>
                    <p className="font-bold text-lg">{testimonials[activeIndex].author}</p>
                    <p className="text-gray-600">{testimonials[activeIndex].project}</p>
                  </div>
                  
                  <div className="flex mt-4 md:mt-0">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <FaStar key={i} className="text-gold-500 ml-1" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full ${index === activeIndex ? 'bg-gold-500' : 'bg-gray-300'}`}
              ></button>
            ))}
          </div>
          
          <button 
            className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
            onClick={prevTestimonial}
          >
            <FaChevronLeft className="text-gold-500" />
          </button>
          <button 
            className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
            onClick={nextTestimonial}
          >
            <FaChevronRight className="text-gold-500" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;