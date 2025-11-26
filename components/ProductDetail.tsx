/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { Property } from '../types';

interface ListingDetailProps {
  property: Property;
  onBack: () => void;
  onToggleShortlist: (property: Property) => void;
  isShortlisted: boolean;
}

const ListingDetail: React.FC<ListingDetailProps> = ({ property, onBack, onToggleShortlist, isShortlisted }) => {
  const [activeImage, setActiveImage] = useState(property.imageUrl);
  const [downPayment, setDownPayment] = useState(20); // percentage
  const [interestRate, setInterestRate] = useState(6.5); // percentage
  const [loanTerm, setLoanTerm] = useState(30); // years
  
  const priceFormatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(property.price);

  // Mortgage Calculation Logic
  const calculateMortgage = () => {
    const principal = property.price * (1 - downPayment / 100);
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    
    if (interestRate === 0) return principal / numberOfPayments;

    const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    return monthlyPayment;
  };

  const monthlyPaymentFormatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(calculateMortgage());

  return (
    <div className="pt-24 min-h-screen bg-[#F9F8F6] animate-fade-in-up">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        
        {/* Navigation */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors mb-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Left: Gallery */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="w-full aspect-[16/10] bg-[#EBE7DE] overflow-hidden relative shadow-lg">
              <img 
                src={activeImage} 
                alt={property.name} 
                className="w-full h-full object-cover animate-fade-in-up transition-transform duration-[2s] hover:scale-105"
              />
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur px-5 py-3 text-xs font-bold tracking-widest uppercase text-[#2C2A26] shadow-sm">
                 {property.location}
              </div>
            </div>
            
            {/* Thumbnails */}
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                <button 
                    onClick={() => setActiveImage(property.imageUrl)}
                    className={`w-32 h-24 flex-shrink-0 overflow-hidden border-2 transition-all ${activeImage === property.imageUrl ? 'border-[#C1A362] opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                    <img src={property.imageUrl} className="w-full h-full object-cover" />
                </button>
                {property.gallery?.map((img, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setActiveImage(img)}
                        className={`w-32 h-24 flex-shrink-0 overflow-hidden border-2 transition-all ${activeImage === img ? 'border-[#C1A362] opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                        <img src={img} className="w-full h-full object-cover" />
                    </button>
                ))}
            </div>

            {/* Mortgage Calculator Section */}
            <div className="mt-12 bg-white p-8 border border-[#D6D1C7]/30 shadow-sm">
                <h3 className="font-serif text-2xl text-[#2C2A26] mb-6">Mortgage Estimator</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#A8A29E] mb-2">Down Payment (%)</label>
                        <input 
                            type="number" 
                            value={downPayment} 
                            onChange={(e) => setDownPayment(Number(e.target.value))}
                            className="w-full border-b border-[#D6D1C7] py-2 text-xl text-[#2C2A26] outline-none focus:border-[#C1A362]"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#A8A29E] mb-2">Interest Rate (%)</label>
                        <input 
                            type="number" 
                            step="0.1"
                            value={interestRate} 
                            onChange={(e) => setInterestRate(Number(e.target.value))}
                            className="w-full border-b border-[#D6D1C7] py-2 text-xl text-[#2C2A26] outline-none focus:border-[#C1A362]"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#A8A29E] mb-2">Loan Term (Years)</label>
                        <select 
                            value={loanTerm} 
                            onChange={(e) => setLoanTerm(Number(e.target.value))}
                            className="w-full border-b border-[#D6D1C7] py-2 text-xl text-[#2C2A26] outline-none focus:border-[#C1A362] bg-transparent"
                        >
                            <option value="15">15 Years</option>
                            <option value="30">30 Years</option>
                        </select>
                    </div>
                </div>
                <div className="flex justify-between items-end border-t border-[#D6D1C7] pt-6">
                    <span className="text-sm font-light text-[#5D5A53]">Est. Monthly Payment</span>
                    <span className="text-3xl font-serif text-[#C1A362]">{monthlyPaymentFormatted}</span>
                </div>
            </div>
          </div>

          {/* Right: Details & Agent Action */}
          <div className="lg:col-span-4 flex flex-col justify-start">
             <div className="mb-8 pb-8 border-b border-[#D6D1C7]">
                <span className="inline-block px-3 py-1 bg-[#2C2A26] text-[#F5F2EB] text-[10px] font-bold uppercase tracking-[0.2em] mb-4">{property.category}</span>
                <h1 className="text-4xl md:text-5xl font-serif text-[#2C2A26] mb-4 leading-tight">{property.name}</h1>
                <span className="text-3xl font-light text-[#5D5A53]">{priceFormatted}</span>
             </div>
             
             {/* Key Stats */}
             <div className="grid grid-cols-3 gap-4 mb-12">
                <div className="text-center p-4 bg-white border border-[#D6D1C7]/30">
                    <span className="block text-2xl font-serif text-[#2C2A26]">{property.beds}</span>
                    <span className="text-[10px] uppercase tracking-widest text-[#A8A29E]">Beds</span>
                </div>
                <div className="text-center p-4 bg-white border border-[#D6D1C7]/30">
                    <span className="block text-2xl font-serif text-[#2C2A26]">{property.baths}</span>
                    <span className="text-[10px] uppercase tracking-widest text-[#A8A29E]">Baths</span>
                </div>
                <div className="text-center p-4 bg-white border border-[#D6D1C7]/30">
                    <span className="block text-2xl font-serif text-[#2C2A26]">{property.sqft.toLocaleString()}</span>
                    <span className="text-[10px] uppercase tracking-widest text-[#A8A29E]">Sq Ft</span>
                </div>
             </div>

             <div className="mb-12">
                <h3 className="font-serif text-xl mb-4 text-[#2C2A26]">The Residence</h3>
                <p className="text-[#5D5A53] leading-loose font-light text-lg">
                    {property.longDescription || property.description}
                </p>
             </div>

             <div className="mb-12">
                <h3 className="font-serif text-xl mb-6 text-[#2C2A26]">Amenities</h3>
                <ul className="grid grid-cols-1 gap-4">
                    {property.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-4 text-sm text-[#5D5A53] group">
                        <span className="w-1 h-1 bg-[#C1A362] rounded-full group-hover:scale-150 transition-transform"></span>
                        {feature}
                    </li>
                    ))}
                </ul>
             </div>

             <div className="flex flex-col gap-4 mt-auto sticky top-28 bg-[#F9F8F6] pt-4 z-10">
               <button 
                 onClick={() => onToggleShortlist(property)}
                 className={`w-full py-5 uppercase tracking-widest text-xs font-bold transition-all duration-300 border shadow-lg hover:shadow-xl ${
                     isShortlisted 
                     ? 'bg-white text-[#2C2A26] border-[#D6D1C7] hover:border-[#2C2A26]' 
                     : 'bg-[#2C2A26] text-[#F5F2EB] border-[#2C2A26] hover:bg-[#C1A362] hover:border-[#C1A362]'
                 }`}
               >
                 {isShortlisted ? 'Saved to Shortlist' : 'Schedule Private Viewing'}
               </button>
               <button className="w-full py-4 uppercase tracking-widest text-xs font-bold transition-colors border border-[#2C2A26] text-[#2C2A26] hover:bg-white">
                 Request Virtual Tour
               </button>
               <p className="text-[10px] text-[#A8A29E] text-center mt-4 uppercase tracking-widest">
                   Cavanti International Realty <br/> Lic. #98120491
               </p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ListingDetail;