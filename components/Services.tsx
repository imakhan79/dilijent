import React, { useRef, useState, MouseEvent } from 'react';
import { Section, FadeIn } from './ui/Section';
import { Shield, Cloud, Zap, Brain, Globe, Smartphone } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    title: "Cloud Infrastructure",
    description: "Scalable, resilient cloud architectures designed for high-availability and extreme performance.",
    icon: Cloud
  },
  {
    title: "Cyber Security",
    description: "Military-grade protection for your digital assets using advanced threat detection heuristics.",
    icon: Shield
  },
  {
    title: "AI Integration",
    description: "Leveraging Large Language Models to automate complex workflows and generate value.",
    icon: Brain
  },
  {
    title: "High-Performance Web",
    description: "Next-gen web applications built with React and Edge computing for near-instant load times.",
    icon: Globe
  },
  {
    title: "Mobile Ecosystems",
    description: "Native and cross-platform mobile experiences that feel fluid and intuitive on any device.",
    icon: Smartphone
  },
  {
    title: "Digital Strategy",
    description: "Data-driven roadmaps to navigate the digital transformation landscape effectively.",
    icon: Zap
  }
];

const SpotlightCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-2xl border border-white/10 bg-dark-card overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(14, 165, 233, 0.15), transparent 40%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

export const Services: React.FC = () => {
  return (
    <Section id="services" className="bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <FadeIn>
            <h2 className="text-brand-400 font-semibold tracking-widest uppercase text-xs mb-3">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Engineering the Impossible</h3>
            <p className="max-w-2xl mx-auto text-gray-400 text-lg font-light">
              We combine creative artistry with technical precision to deliver solutions that stand the test of time.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <SpotlightCard className="group h-full">
                <div className="p-8 h-full flex flex-col relative z-20">
                  <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-brand-500/10 group-hover:border-brand-500/50 transition-all duration-300">
                    <service.icon className="w-6 h-6 text-gray-300 group-hover:text-brand-400 transition-colors duration-300" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3 font-display tracking-tight">{service.title}</h4>
                  <p className="text-gray-400 leading-relaxed text-sm flex-grow">
                    {service.description}
                  </p>
                  
                  <div className="mt-6 pt-6 border-t border-white/5 flex items-center text-sm text-brand-400 font-medium opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Learn more <span className="ml-2">→</span>
                  </div>
                </div>
              </SpotlightCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
};