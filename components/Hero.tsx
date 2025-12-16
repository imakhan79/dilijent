import React from 'react';
import { motion } from 'framer-motion';
import { Code2, FileText } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center py-24 overflow-hidden bg-dark-bg">
      {/* Background with Blur Effect */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
          alt="Office Environment" 
          className="w-full h-full object-cover blur-[3px] scale-105" 
        />
        {/* Dark Overlay for contrast */}
        <div className="absolute inset-0 bg-black/75" />
        
        {/* Subtle animated gradient accent in background */}
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[100px] animate-blob" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-red-600/10 rounded-full blur-[100px] animate-blob animation-delay-2000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Hidden H1 for SEO/Accessibility */}
        <h1 className="sr-only">QuantiSync Digital Services</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-stretch">
          
          {/* Card 1: Software Development */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="group flex flex-col items-center text-center bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 lg:p-12 shadow-2xl hover:border-white/20 transition-colors"
          >
            {/* Floating Icon */}
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-900/30 group-hover:scale-110 transition-transform duration-300">
              <Code2 className="w-10 h-10 text-white" />
            </div>

            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Software Development Services
            </h2>

            <p className="text-gray-300 text-lg mb-10 font-medium tracking-wide">
              Custom App <span className="text-gray-600 mx-2">|</span> AI/ML <span className="text-gray-600 mx-2">|</span> Cloud
            </p>

            <button className="mt-auto w-full py-5 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-red-600/20 transition-all duration-200 transform active:scale-[0.98]">
              Get Quote for Software Dev.
            </button>
          </motion.div>

          {/* Card 2: Medical Billing */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="group flex flex-col items-center text-center bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 lg:p-12 shadow-2xl hover:border-white/20 transition-colors"
          >
            {/* Floating Icon */}
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-900/30 group-hover:scale-110 transition-transform duration-300">
              <FileText className="w-10 h-10 text-white" />
            </div>

            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Medical Billing & RCM Services
            </h2>

            <p className="text-gray-300 text-lg mb-10 font-medium tracking-wide">
              Billing <span className="text-gray-600 mx-2">|</span> Coding <span className="text-gray-600 mx-2">|</span> AR <span className="text-gray-600 mx-2">|</span> Credentialing
            </p>

            <button className="mt-auto w-full py-5 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-red-600/20 transition-all duration-200 transform active:scale-[0.98]">
              Get Quote for RCM
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
