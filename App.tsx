import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Features } from './components/Features';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="bg-dark-bg min-h-screen text-slate-50 selection:bg-brand-500/30 selection:text-brand-200">
      <Navbar />
      <Hero />
      <Services />
      <Features />
      <CTA />
      <Footer />
    </main>
  );
};

export default App;
