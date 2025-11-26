/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Property } from '../types';

interface ListingCardProps {
  property: Property;
  onClick: (property: Property) => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ property, onClick }) => {
  const priceFormatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(property.price);

  return (
    <div className="group flex flex-col gap-6 cursor-pointer" onClick={() => onClick(property)}>
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#EBE7DE]">
        <img 
          src={property.imageUrl} 
          alt={property.name} 
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110"
        />
        
        {/* Hover overlay with "View Home" */}
        <div className="absolute inset-0 bg-[#2C2A26]/0 group-hover:bg-[#2C2A26]/10 transition-colors duration-500 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="bg-white/95 backdrop-blur text-[#2C2A26] px-8 py-4 rounded-none text-xs uppercase tracking-widest font-medium border border-[#2C2A26]">
                    View Residence
                </span>
            </div>
        </div>

        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-widest font-medium text-[#2C2A26]">
            {property.category}
        </div>
      </div>
      
      <div className="text-left">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-2xl font-serif font-medium text-[#2C2A26] group-hover:text-[#5D5A53] transition-colors">{property.name}</h3>
            <span className="text-lg font-light text-[#2C2A26]">{priceFormatted}</span>
        </div>
        <p className="text-sm font-light text-[#5D5A53] mb-4 tracking-wide uppercase">{property.location}</p>
        
        <div className="flex gap-6 text-xs text-[#5D5A53] border-t border-[#D6D1C7] pt-4">
            <span className="flex items-center gap-2">
                <span className="font-semibold">{property.beds}</span> Beds
            </span>
            <span className="flex items-center gap-2">
                <span className="font-semibold">{property.baths}</span> Baths
            </span>
            <span className="flex items-center gap-2">
                <span className="font-semibold">{property.sqft.toLocaleString()}</span> Sq Ft
            </span>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
