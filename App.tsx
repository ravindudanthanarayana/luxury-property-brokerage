
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ListingGrid from './components/ProductGrid';
import About from './components/About';
import Journal from './components/Journal';
import Assistant from './components/Assistant';
import Footer from './components/Footer';
import ListingDetail from './components/ProductDetail';
import JournalDetail from './components/JournalDetail';
import CartDrawer from './components/CartDrawer';
import Checkout from './components/Checkout';
import CustomCursor from './components/CustomCursor';
import { Property, ViewState } from './types';

function App() {
  const [view, setView] = useState<ViewState>({ type: 'home' });
  const [shortlist, setShortlist] = useState<Property[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Handle navigation (clicks on Navbar or Footer links)
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    
    // If we are not home, go home first
    if (view.type !== 'home') {
      setView({ type: 'home' });
      // Allow state update to render Home before scrolling
      setTimeout(() => scrollToSection(targetId), 0);
    } else {
      scrollToSection(targetId);
    }
  };

  const scrollToSection = (targetId: string) => {
    if (!targetId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    
    const element = document.getElementById(targetId);
    if (element) {
      // Manual scroll calculation to account for fixed header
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
        // Ignore SecurityError in restricted environments
      }
    }
  };

  const toggleShortlist = (property: Property) => {
    const exists = shortlist.find(p => p.id === property.id);
    if (exists) {
        setShortlist(shortlist.filter(p => p.id !== property.id));
    } else {
        setShortlist([...shortlist, property]);
        setIsDrawerOpen(true);
    }
  };

  const removeFromShortlist = (index: number) => {
    const newItems = [...shortlist];
    newItems.splice(index, 1);
    setShortlist(newItems);
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] font-sans text-[#2C2A26] selection:bg-[#D6D1C7] selection:text-[#2C2A26] cursor-none">
      <CustomCursor />
      
      {view.type !== 'inquiry' && (
        <Navbar 
            onNavClick={handleNavClick} 
            savedCount={shortlist.length}
            onOpenSaved={() => setIsDrawerOpen(true)}
        />
      )}
      
      <main>
        {view.type === 'home' && (
          <>
            <Hero />
            <ListingGrid onPropertyClick={(p) => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setView({ type: 'property', property: p });
            }} />
            <About />
            <Journal onArticleClick={(a) => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setView({ type: 'journal', article: a });
            }} />
          </>
        )}

        {view.type === 'property' && (
          <ListingDetail 
            property={view.property} 
            onBack={() => {
              setView({ type: 'home' });
              setTimeout(() => scrollToSection('listings'), 50);
            }}
            onToggleShortlist={toggleShortlist}
            isShortlisted={shortlist.some(s => s.id === view.property.id)}
          />
        )}

        {view.type === 'journal' && (
          <JournalDetail 
            article={view.article} 
            onBack={() => setView({ type: 'home' })}
          />
        )}

        {view.type === 'inquiry' && (
            <Checkout 
                items={shortlist}
                onBack={() => setView({ type: 'home' })}
            />
        )}
      </main>

      {view.type !== 'inquiry' && <Footer onLinkClick={handleNavClick} />}
      
      <Assistant />
      
      <CartDrawer 
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={shortlist}
        onRemoveItem={removeFromShortlist}
        onInquire={() => {
            setIsDrawerOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setView({ type: 'inquiry' });
        }}
      />
    </div>
  );
}

export default App;
