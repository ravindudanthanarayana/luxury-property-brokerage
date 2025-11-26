
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { TAGLINE } from '../constants';

const Hero: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
        // Ignore SecurityError
      }
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[800px] overflow-hidden bg-[#2C2A26]">
      
      {/* Background Image - Architectural Interior */}
      <div className="absolute inset-0 w-full h-full">
        <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2000&auto=format&fit=crop" 
            alt="Modern luxury villa with pool at dusk" 
            className="w-full h-full object-cover opacity-80 animate-[pulse_20s_ease-in-out_infinite_alternate] scale-105"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <div className="animate-fade-in-up w-full md:w-auto flex flex-col items-center">
          <span className="block text-xs md:text-sm font-medium uppercase tracking-[0.3em] text-[#C1A362] mb-6 backdrop-blur-md bg-black/30 px-6 py-3 rounded-sm border border-[#C1A362]/30">
            Global Luxury Brokerage
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-normal text-white tracking-tight mb-6 drop-shadow-2xl leading-none">
            CAVANTI
          </h1>
          <p className="max-w-2xl mx-auto text-xl md:text-2xl text-[#F5F2EB] font-serif italic font-light leading-relaxed mb-12 text-shadow-lg opacity-90">
            {TAGLINE}
          </p>
          
          <div className="flex flex-col md:flex-row gap-6">
            <a 
                href="#listings" 
                onClick={(e) => handleNavClick(e, 'listings')}
                className="group relative px-12 py-5 bg-[#F5F2EB] text-[#2C2A26] text-sm font-bold uppercase tracking-widest hover:bg-[#C1A362] hover:text-white transition-all duration-500 overflow-hidden shadow-2xl cursor-pointer"
            >
                <span className="relative z-10">View Collection</span>
            </a>
            <a 
                href="#about" 
                onClick={(e) => handleNavClick(e, 'about')}
                className="group relative px-12 py-5 bg-transparent border border-[#F5F2EB] text-[#F5F2EB] text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-500 overflow-hidden shadow-2xl cursor-pointer"
            >
                <span className="relative z-10">Our Philosophy</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-white/50 cursor-pointer" onClick={(e) => {
          handleNavClick(e as any, 'listings')
      }}>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
