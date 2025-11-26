/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { BRAND_NAME } from '../constants';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
  savedCount: number;
  onOpenSaved: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick, savedCount, onOpenSaved }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(e, targetId);
  };

  const handleSavedClick = (e: React.MouseEvent) => {
      e.preventDefault();
      setMobileMenuOpen(false);
      onOpenSaved();
  }

  // Determine text color based on state
  const textColorClass = (scrolled || mobileMenuOpen) ? 'text-[#2C2A26]' : 'text-[#F5F2EB]';
  const navBackground = (scrolled || mobileMenuOpen) ? 'bg-[#F9F8F6]/95 backdrop-blur-md shadow-sm border-b border-[#D6D1C7]/30' : 'bg-transparent';

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${navBackground} py-6 md:py-8`}
      >
        <div className="max-w-[1800px] mx-auto px-8 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                onNavClick(e, '');
            }}
            className={`text-3xl font-serif font-semibold tracking-wide z-50 relative transition-colors duration-500 ${textColorClass}`}
          >
            {BRAND_NAME}
          </a>
          
          {/* Center Links - Desktop */}
          <div className={`hidden md:flex items-center gap-12 text-xs font-bold tracking-[0.15em] uppercase transition-colors duration-500 ${textColorClass}`}>
            <a href="#listings" onClick={(e) => handleLinkClick(e, 'listings')} className="hover:text-[#C1A362] transition-colors">Properties</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-[#C1A362] transition-colors">Vision</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:text-[#C1A362] transition-colors">Journal</a>
          </div>

          {/* Right Actions */}
          <div className={`flex items-center gap-8 z-50 relative transition-colors duration-500 ${textColorClass}`}>
            <button 
              onClick={handleSavedClick}
              className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-[#C1A362] transition-colors"
            >
              <span className="hidden sm:inline">Shortlist</span>
              <div className="relative">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                {savedCount > 0 && (
                   <span className="absolute -top-1 -right-2 w-3 h-3 bg-[#C1A362] rounded-full animate-bounce"></span>
                )}
              </div>
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className={`block md:hidden focus:outline-none transition-colors duration-500 ${textColorClass}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
               {mobileMenuOpen ? (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               ) : (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                 </svg>
               )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#F9F8F6] z-40 flex flex-col justify-center items-center transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-10 pointer-events-none'
      }`}>
          <div className="flex flex-col items-center space-y-8 text-2xl font-serif font-medium text-[#2C2A26]">
            <a href="#listings" onClick={(e) => handleLinkClick(e, 'listings')} className="hover:text-[#C1A362] transition-colors">Properties</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-[#C1A362] transition-colors">Vision</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:text-[#C1A362] transition-colors">Journal</a>
            <button 
                onClick={handleSavedClick} 
                className="hover:text-[#C1A362] transition-colors text-base uppercase tracking-widest font-sans mt-8 flex items-center gap-2"
            >
                View Shortlist ({savedCount})
            </button>
          </div>
      </div>
    </>
  );
};

export default Navbar;