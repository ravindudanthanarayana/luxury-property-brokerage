/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Property } from '../types';

interface CheckoutProps {
  items: Property[];
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ items, onBack }) => {
  return (
    <div className="min-h-screen pt-24 pb-24 px-6 bg-[#F5F2EB] animate-fade-in-up">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors mb-12"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Form */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-4">Concierge Service</span>
            <h1 className="text-3xl font-serif text-[#2C2A26] mb-4">Request Information</h1>
            <p className="text-sm text-[#5D5A53] mb-12">Submit your details below. A dedicated agent will contact you within 24 hours to schedule viewings or answer questions about your shortlisted properties.</p>
            
            <div className="space-y-12">
              {/* Section 1: Contact */}
              <div>
                <h2 className="text-xl font-serif text-[#2C2A26] mb-6">Your Information</h2>
                <div className="space-y-6">
                   <div className="grid grid-cols-2 gap-6">
                      <input type="text" placeholder="First name" className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" />
                      <input type="text" placeholder="Last name" className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" />
                   </div>
                   <input type="email" placeholder="Email address" className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" />
                   <input type="tel" placeholder="Phone number" className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" />
                </div>
              </div>

              {/* Section 2: Preferences */}
              <div>
                <h2 className="text-xl font-serif text-[#2C2A26] mb-6">Preferences</h2>
                <div className="space-y-4">
                   <p className="text-sm text-[#5D5A53] mb-4">When are you looking to move?</p>
                   <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="timeline" className="accent-[#2C2A26]" />
                            <span className="text-sm text-[#5D5A53]">Immediate</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="timeline" className="accent-[#2C2A26]" />
                            <span className="text-sm text-[#5D5A53]">3-6 Months</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="timeline" className="accent-[#2C2A26]" />
                            <span className="text-sm text-[#5D5A53]">Investigating</span>
                        </label>
                   </div>
                   <textarea 
                        placeholder="Any specific requirements or questions? (e.g., proximity to schools, specific architectural style)"
                        className="w-full bg-transparent border border-[#D6D1C7] p-4 mt-6 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors min-h-[120px]"
                   ></textarea>
                </div>
              </div>

              <div>
                <button 
                    className="w-full py-5 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-sm font-medium hover:bg-[#433E38] transition-colors"
                    onClick={() => alert("Thank you. An agent will be in touch shortly.")}
                >
                    Submit Inquiry
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Summary */}
          <div className="lg:pl-12 lg:border-l border-[#D6D1C7]">
            <h2 className="text-xl font-serif text-[#2C2A26] mb-8">Selected Properties</h2>
            
            <div className="space-y-6 mb-8">
               {items.map((item, idx) => (
                 <div key={idx} className="flex gap-4">
                    <div className="w-20 h-20 bg-[#EBE7DE] relative">
                       <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                       <h3 className="font-serif text-[#2C2A26] text-base">{item.name}</h3>
                       <p className="text-xs text-[#A8A29E] uppercase tracking-wider mt-1">{item.location}</p>
                       <p className="text-sm text-[#5D5A53] mt-1">
                           {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(item.price)}
                       </p>
                    </div>
                 </div>
               ))}
            </div>
            
            <div className="border-t border-[#D6D1C7] mt-6 pt-6">
               <p className="text-xs text-[#A8A29E] leading-relaxed italic">
                   "A home is not a place, it is a feeling." <br/> — Aura Estates Promise
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
