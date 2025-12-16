import React from 'react';
import { Section } from './ui/Section';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <Section className="bg-dark-bg relative" id="contact">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-900/20 to-accent-900/20"></div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-400">Transform</span> Your Business?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Join the forward-thinking companies that are redefining their industries with QuantiSync technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <button className="px-8 py-4 bg-white text-dark-bg text-lg font-bold rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                Start Your Project <ArrowRight className="w-5 h-5" />
             </button>
             <button className="px-8 py-4 bg-transparent border border-white/20 text-white text-lg font-medium rounded-full hover:bg-white/5 transition-colors">
                Contact Sales
             </button>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
