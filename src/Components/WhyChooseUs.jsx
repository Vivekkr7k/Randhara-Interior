import React from 'react';
import { FaAward, FaUsers, FaLightbulb, FaHandshake } from 'react-icons/fa';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaAward className="text-2xl" />,
      title: "Award-Winning Designs",
      description: "Recognized for innovative and functional interior solutions"
    },
    {
      icon: <FaUsers className="text-2xl" />,
      title: "Experienced Team",
      description: "15+ years of combined experience in interior design"
    },
    {
      icon: <FaLightbulb className="text-2xl" />,
      title: "Creative Solutions",
      description: "Tailored designs that reflect your unique personality"
    },
    {
      icon: <FaHandshake className="text-2xl" />,
      title: "Transparent Process",
      description: "Clear communication and honest pricing throughout"
    }
  ];

  // Replace these with your actual image URLs
  const images = [
    "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80",
    "https://images.unsplash.com/photo-1600121848594-d8644e57abab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Why Choose <span className="text-gold-500">The Randhara?</span>
            </h2>
            <p className="text-gray-600 mb-8">
              We transform spaces into beautiful, functional environments that reflect your personality and lifestyle. 
              Our team of expert designers combines creativity with practicality to deliver exceptional results.
            </p>
            <p className="text-gray-600 mb-10">
              With over a decade of experience in Bangalore's interior design scene, we understand how to maximize space, 
              enhance natural light, and create harmony in your home or office.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-gold-100 p-3 rounded-full mr-4">
                    <div className="text-gold-500">{feature.icon}</div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl w-full h-64 overflow-hidden">
              <img 
                src={images[0]} 
                alt="Interior design project" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl w-full h-80 mt-8 overflow-hidden">
              <img 
                src={images[1]} 
                alt="Interior design project" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl w-full h-80 overflow-hidden">
              <img 
                src={images[2]} 
                alt="Interior design project" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl w-full h-64 mt-8 overflow-hidden">
              <img 
                src={images[3]} 
                alt="Interior design project" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;