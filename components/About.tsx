/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#EBE7DE]">
      
      {/* Introduction / Story */}
      <div className="py-32 px-6 md:px-12 max-w-[1800px] mx-auto flex flex-col md:flex-row items-start gap-16 md:gap-32">
        <div className="md:w-1/3">
          <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26] leading-tight">
            Curating the <br/> Exceptional.
          </h2>
        </div>
        <div className="md:w-2/3 max-w-2xl">
          <p className="text-xl text-[#5D5A53] font-light leading-relaxed mb-8">
            Cavanti was founded on a simple but radical premise: a home is more than four walls. It is a sanctuary that shapes the way we think, feel, and live.
          </p>
          <p className="text-xl text-[#5D5A53] font-light leading-relaxed mb-8">
            In an age of rapid development, we curate only those properties that possess a genuine spirit of place. We specialize in organic modernism, brutalist restoration, and sustainable luxury—homes that age gracefully and connect you to the earth.
          </p>
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop" 
            alt="Cavanti Architecture Office" 
            className="w-full h-[500px] object-cover grayscale-[0.2] contrast-[0.9] brightness-110 mt-12 shadow-2xl"
          />
          <p className="text-xs font-bold uppercase tracking-widest text-[#A8A29E] mt-6">
            The Cavanti Studio, Milan
          </p>
        </div>
      </div>

      {/* Philosophy Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        <div className="order-2 lg:order-1 relative h-[600px] lg:h-auto overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1200&auto=format&fit=crop" 
             alt="Natural Stone Texture" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
           />
           <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700"></div>
        </div>
        <div className="order-1 lg:order-2 flex flex-col justify-center p-12 lg:p-24 bg-[#D6D1C7]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5D5A53] mb-6">Materiality</span>
           <h3 className="text-4xl md:text-5xl font-serif mb-8 text-[#2C2A26] leading-tight">
             Walls that breathe.
           </h3>
           <p className="text-lg text-[#5D5A53] font-light leading-relaxed mb-12 max-w-md">
             We prioritize homes built with honesty. Rammed earth, unpolished travertine, blackened timber. Materials that develop a patina over time, telling the story of the life lived within them.
           </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#2C2A26] text-[#F5F2EB]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-6">The Curation</span>
           <h3 className="text-4xl md:text-5xl font-serif mb-8 text-[#F5F2EB] leading-tight">
             Silence by design.
           </h3>
           <p className="text-lg text-[#A8A29E] font-light leading-relaxed mb-12 max-w-md">
             Our portfolio is exclusive not by price, but by quietude. We look for the play of light, the flow of air, and the absence of visual noise. A home should be the calmest place in your world.
           </p>
        </div>
        <div className="relative h-[600px] lg:h-auto overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop" 
             alt="Minimalist interior" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110 brightness-90"
           />
           <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
        </div>
      </div>
    </section>
  );
};

export default About;