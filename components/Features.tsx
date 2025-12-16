import React from 'react';
import { Section, FadeIn } from './ui/Section';
import { CheckCircle2, BarChart3, Lock, Network } from 'lucide-react';
import { motion } from 'framer-motion';

export const Features: React.FC = () => {
  return (
    <div className="bg-dark-bg overflow-hidden" id="features">
      {/* Feature 1 */}
      <Section className="border-t border-white/5 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
            <FadeIn direction="right">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="p-2 rounded-md bg-brand-500/10 border border-brand-500/20">
                    <BarChart3 className="w-5 h-5 text-brand-400" />
                  </div>
                  <span className="text-brand-400 font-medium tracking-wider uppercase text-sm">Analytics Core</span>
                </div>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                  Data-Driven Decisions,<br/> Real-Time Precision.
                </h3>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light">
                  Our proprietary analytics engine processes terabytes of data in milliseconds, giving you actionable insights before your competitors even wake up.
                </p>
                <ul className="space-y-4 mb-8">
                  {['Predictive Modeling', 'Real-time Dashboards', 'Behavioral Tracking'].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-brand-500 flex-shrink-0" />
                      <span className="text-sm md:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
                <button className="text-white border-b border-brand-500 pb-1 hover:text-brand-400 transition-colors">
                  Explore Analytics Module
                </button>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="relative mt-12 lg:mt-0">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group bg-dark-card">
                   {/* Tech Overlay */}
                   <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 z-10 pointer-events-none"></div>
                   
                  <div className="absolute inset-0 bg-brand-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                  
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1600" 
                    alt="Analytics Dashboard" 
                    className="w-full h-auto transform transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                  
                  {/* Floating Card */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-6 left-6 right-6 bg-dark-bg/80 backdrop-blur-xl p-5 rounded-xl border border-white/10 z-20 shadow-xl"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Growth Rate</p>
                        <p className="text-2xl font-bold text-white font-display">+142.5%</p>
                      </div>
                      <div className="flex gap-1 h-8 items-end">
                        <div className="w-2 bg-brand-900 h-3 rounded-sm"></div>
                        <div className="w-2 bg-brand-800 h-5 rounded-sm"></div>
                        <div className="w-2 bg-brand-700 h-4 rounded-sm"></div>
                        <div className="w-2 bg-brand-600 h-6 rounded-sm"></div>
                        <div className="w-2 bg-brand-500 h-8 rounded-sm animate-pulse"></div>
                      </div>
                    </div>
                  </motion.div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-500/20 rounded-full blur-2xl -z-10"></div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent-500/20 rounded-full blur-2xl -z-10"></div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* Feature 2 */}
      <Section className="bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
            <FadeIn direction="right" className="order-2 lg:order-1">
              <div className="relative mt-12 lg:mt-0">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group bg-dark-card">
                  <img 
                    src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1600" 
                    alt="Neural Network" 
                    className="w-full h-auto transform transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                   <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-90"></div>
                   <div className="absolute bottom-0 left-0 p-8 w-full">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex space-x-1">
                            <div className="w-2 h-2 rounded-full bg-red-500/80"></div>
                            <div className="w-2 h-2 rounded-full bg-yellow-500/80"></div>
                            <div className="w-2 h-2 rounded-full bg-green-500/80"></div>
                        </div>
                        <div className="text-[10px] text-gray-500 uppercase tracking-widest">System Status: Active</div>
                      </div>
                      <div className="bg-black/50 backdrop-blur-sm p-4 rounded-lg border border-white/5 font-mono text-xs text-green-400 overflow-hidden">
                        <p>> Initiating neural handshake...</p>
                        <p>> Connection established (24ms).</p>
                        <p>> Optimizing cognitive layers...</p>
                        <p className="animate-pulse">> Sync complete.</p>
                      </div>
                   </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2} className="order-1 lg:order-2">
              <div>
                <div className="flex items-center gap-2 mb-6">
                   <div className="p-2 rounded-md bg-accent-500/10 border border-accent-500/20">
                    <Network className="w-5 h-5 text-accent-400" />
                  </div>
                  <span className="text-accent-400 font-medium tracking-wider uppercase text-sm">Neural Architecture</span>
                </div>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                  Intelligent Systems,<br/> Organic Growth.
                </h3>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light">
                  We build systems that learn. Adapting to user behavior and market trends, our neural architecture ensures your platform evolves automatically.
                </p>
                 <ul className="space-y-4 mb-8">
                  {['Self-healing Codebase', 'Automated Scaling', 'Sentiment Analysis'].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-accent-500 flex-shrink-0" />
                      <span className="text-sm md:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
                <button className="text-white border-b border-accent-500 pb-1 hover:text-accent-400 transition-colors">
                  View Architecture Diagrams
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>
    </div>
  );
};