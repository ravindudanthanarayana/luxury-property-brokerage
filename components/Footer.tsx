/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { BRAND_NAME } from '../constants';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email) return;
    setSubscribeStatus('loading');
    setTimeout(() => {
      setSubscribeStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <footer className="bg-[#EBE7DE] pt-32 pb-16 px-6 text-[#5D5A53]">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-[#D6D1C7] pb-24">
        
        <div className="md:col-span-4">
          <h4 className="text-4xl font-serif text-[#2C2A26] mb-8">{BRAND_NAME}</h4>
          <p className="max-w-xs font-light leading-relaxed text-lg">
            Curating homes that shape the soul. 
            International luxury brokerage specializing in organic modern architecture.
          </p>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-bold text-[#2C2A26] mb-8 tracking-widest text-xs uppercase">Collection</h4>
          <ul className="space-y-4 font-light">
            <li><a href="#listings" onClick={(e) => onLinkClick(e, 'listings')} className="hover:text-[#C1A362] transition-colors">All Properties</a></li>
            <li><a href="#listings" onClick={(e) => onLinkClick(e, 'listings')} className="hover:text-[#C1A362] transition-colors">Coastal</a></li>
            <li><a href="#listings" onClick={(e) => onLinkClick(e, 'listings')} className="hover:text-[#C1A362] transition-colors">Estates</a></li>
            <li><a href="#listings" onClick={(e) => onLinkClick(e, 'listings')} className="hover:text-[#C1A362] transition-colors">Urban Sky</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-2">
          <h4 className="font-bold text-[#2C2A26] mb-8 tracking-widest text-xs uppercase">Brokerage</h4>
          <ul className="space-y-4 font-light">
            <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#C1A362] transition-colors">Our Philosophy</a></li>
            <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#C1A362] transition-colors">The Team</a></li>
            <li><a href="#journal" onClick={(e) => onLinkClick(e, 'journal')} className="hover:text-[#C1A362] transition-colors">Global Insights</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-bold text-[#2C2A26] mb-8 tracking-widest text-xs uppercase">Private Briefing</h4>
          <div className="flex flex-col gap-4">
            <input 
              type="email" 
              placeholder="email@address.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={subscribeStatus === 'loading' || subscribeStatus === 'success'}
              className="bg-transparent border-b border-[#A8A29E] py-4 text-xl outline-none focus:border-[#C1A362] transition-colors placeholder-[#A8A29E]/50 text-[#2C2A26] disabled:opacity-50" 
            />
            <button 
              onClick={handleSubscribe}
              disabled={subscribeStatus !== 'idle' || !email}
              className="self-start text-xs font-bold uppercase tracking-[0.2em] mt-4 hover:text-[#C1A362] disabled:cursor-default disabled:hover:text-[#5D5A53] disabled:opacity-50 transition-colors"
            >
              {subscribeStatus === 'idle' && 'Request Access'}
              {subscribeStatus === 'loading' && 'Processing...'}
              {subscribeStatus === 'success' && 'You are on the list'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto mt-12 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest opacity-60">
        <p>{BRAND_NAME} International Realty © 2025</p>
        <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#2C2A26]">Privacy Policy</a>
            <a href="#" className="hover:text-[#2C2A26]">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;