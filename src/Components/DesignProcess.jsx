// src/Components/DesignProcess.jsx

import React from 'react';
import { motion } from 'framer-motion';
import {
  FaClipboardList,
  FaPencilRuler,
  FaPalette,
  FaHammer,
  FaHome,
} from 'react-icons/fa';

const steps = [
  {
    icon: <FaClipboardList size={26} />,
    title: 'Consultation',
    description: 'Understanding your vision, needs, and lifestyle',
  },
  {
    icon: <FaPencilRuler size={26} />,
    title: 'Design Blueprint',
    description: 'Curating mood boards, 3D renders & layout plans',
  },
  {
    icon: <FaPalette size={26} />,
    title: 'Material Styling',
    description: 'Handpicking materials that define luxury & comfort',
  },
  {
    icon: <FaHammer size={26} />,
    title: 'Craft & Execution',
    description: 'Your design comes to life with artisan precision',
  },
  {
    icon: <FaHome size={26} />,
    title: 'Walkthrough & Reveal',
    description: 'Delivering your dream space with pride',
  },
];

const DesignProcess = () => {
  return (
    <section className="bg-gradient-to-br from-[#fdfdfd] via-[#f7f7f7] to-white py-24 overflow-hidden">
      {/* Section Title */}
      <div className="text-center mb-16 px-4">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800">
          Our Signature Process
        </h2>
        <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">
          From the first sketch to the final reveal, we turn design into experience.
        </p>
      </div>

      {/* Scrollable Timeline */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-8 px-6 md:px-20 pb-6 min-w-[1200px]">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="bg-white backdrop-blur-sm bg-opacity-60 border border-gray-100 rounded-3xl shadow-xl min-w-[220px] max-w-[240px] p-6 flex-shrink-0 flex flex-col items-center text-center transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              {/* Icon */}
              <div className="mb-4 w-14 h-14 flex items-center justify-center bg-yellow-500 text-white rounded-full shadow-lg">
                {step.icon}
              </div>
              {/* Text */}
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-600">{step.description}</p>
              {/* Step Label */}
              <span className="mt-4 text-xs text-yellow-600 font-medium">
                Step {index + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignProcess;
