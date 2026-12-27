/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Manifesto } from './components/Manifesto';
import { Services } from './components/Services';
import { Membership } from './components/Membership';
import { Leadership } from './components/Leadership';
import { Projects } from './components/Projects';
import { News } from './components/News';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { MemberLoginModal } from './components/MemberLoginModal';
import { ApplyModal } from './components/ApplyModal';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    const saved = localStorage.getItem('pesa_gambat_lang');
    return (saved === 'ur' || saved === 'sd' || saved === 'en') ? saved : 'en';
  });

  const [loginOpen, setLoginOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('pesa_gambat_lang', currentLang);
    document.documentElement.dir = (currentLang === 'ur' || currentLang === 'sd') ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  const handleExplore = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen bg-[#F5F4EF] text-[#202923] selection:bg-[#D4AF37] selection:text-[#183C2B]`}>
      
      {/* Sticky Navigation */}
      <Navbar 
        currentLang={currentLang} 
        setLang={setCurrentLang} 
        onOpenLogin={() => setLoginOpen(true)} 
        onOpenApply={() => setApplyOpen(true)} 
      />

      {/* Hero Section */}
      <Hero 
        currentLang={currentLang} 
        onOpenApply={() => setApplyOpen(true)} 
        onExplore={handleExplore} 
      />

      {/* About Us */}
      <About currentLang={currentLang} />

      {/* Manifesto */}
      <Manifesto currentLang={currentLang} />

      {/* Welfare Services */}
      <Services currentLang={currentLang} />

      {/* Membership Section */}
      <Membership currentLang={currentLang} onOpenApply={() => setApplyOpen(true)} />

      {/* Leadership */}
      <Leadership currentLang={currentLang} />

      {/* Welfare Projects */}
      <Projects currentLang={currentLang} />

      {/* News & Announcements */}
      <News currentLang={currentLang} />

      {/* Photo Gallery */}
      <Gallery currentLang={currentLang} />

      {/* Contact Section */}
      <Contact currentLang={currentLang} />

      {/* Footer */}
      <Footer currentLang={currentLang} />

      {/* Modals */}
      {loginOpen && (
        <MemberLoginModal 
          currentLang={currentLang} 
          onClose={() => setLoginOpen(false)} 
        />
      )}

      {applyOpen && (
        <ApplyModal 
          currentLang={currentLang} 
          onClose={() => setApplyOpen(false)} 
        />
      )}

    </div>
  );
}
