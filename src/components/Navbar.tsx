import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { Shield, Menu, X, Globe, UserCheck, ChevronDown } from 'lucide-react';

interface NavbarProps {
  currentLang: Language;
  setLang: (lang: Language) => void;
  onOpenLogin: () => void;
  onOpenApply: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentLang, setLang, onOpenLogin, onOpenApply }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const t = translations[currentLang];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isRtl = currentLang === 'ur' || currentLang === 'sd';

  return (
    <header className="sticky top-0 z-50 bg-[#183C2B] text-white shadow-xl border-b border-[#D4AF37]/30">
      {/* Top Banner */}
      <div className="bg-[#10291D] py-1.5 px-4 sm:px-5 lg:px-6 text-xs text-[#F5F4EF]/90 border-b border-[#D4AF37]/20">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
            <span className={currentLang === 'ur' ? 'font-urdu' : currentLang === 'sd' ? 'font-sindhi' : ''}>
              {currentLang === 'ur' ? 'پاکستان ایکس سروس مین ایسوسی ایشن – گمبٹ' : currentLang === 'sd' ? 'پاڪستان ايڪس سروسمين ايسوسيئيشن – گمبٽ' : 'Pakistan Ex-Servicemen Association – Gambat'}
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-[#D4AF37]">
            <span>{currentLang === 'ur' ? 'غیر سیاسی تنظیم' : currentLang === 'sd' ? 'غير سياسي تنظيم' : 'Non-Political Welfare Organization'}</span>
            <span>•</span>
            <span>{currentLang === 'ur' ? 'تحصیل گمبٹ' : currentLang === 'sd' ? 'تحصيل گمبٽ' : 'Tehsil Gambat'}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-5 lg:px-6">
        <div className="flex items-center justify-between flex-nowrap h-20 gap-2 min-[1380px]:gap-4">
          
          {/* Logo & Org Name */}
          <div
            className="flex items-center gap-2.5 cursor-pointer shrink-0 whitespace-nowrap"
            onClick={() => handleNavClick('hero')}
          >
            <div className="w-10 h-10 2xl:w-11 2xl:h-11 rounded-full bg-gradient-to-br from-[#286044] to-[#183C2B] border-2 border-[#D4AF37] flex items-center justify-center shadow-lg relative group shrink-0">
              <Shield className="w-5 h-5 2xl:w-6 2xl:h-6 text-[#D4AF37] group-hover:scale-110 transition-transform" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#D4AF37] rounded-full flex items-center justify-center text-[9px] text-[#183C2B] font-bold">★</div>
            </div>
            <div className="flex flex-col shrink-0">
              <span className={`font-bold text-sm sm:text-base 2xl:text-lg tracking-tight text-[#F5F4EF] leading-tight font-serif whitespace-nowrap ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                {currentLang === 'ur' ? 'پی ای ایس اے - گمبٹ' : currentLang === 'sd' ? 'پي اي ايس اي - گمبٽ' : 'PESA Gambat'}
              </span>
              <span className="text-[10px] 2xl:text-xs text-[#D4AF37] tracking-wide uppercase whitespace-nowrap">
                {currentLang === 'ur' ? 'خدمت • اتحاد • وقار' : currentLang === 'sd' ? 'خدمت • اتحاد • وقار' : 'Service • Unity • Dignity'}
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links - Single Line */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden xl:flex items-center justify-center flex-nowrap gap-0 min-[1380px]:gap-1 2xl:gap-1.5 text-[12px] min-[1380px]:text-[13px] 2xl:text-sm font-medium ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}
          >
            <button onClick={() => handleNavClick('about')} className="px-1.5 min-[1380px]:px-2 2xl:px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 flex items-center hover:bg-[#286044]/60 hover:text-[#D4AF37] transition-colors cursor-pointer">{t.about}</button>
            <button onClick={() => handleNavClick('manifesto')} className="px-1.5 min-[1380px]:px-2 2xl:px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 flex items-center hover:bg-[#286044]/60 hover:text-[#D4AF37] transition-colors cursor-pointer">{t.manifesto}</button>
            <button onClick={() => handleNavClick('services')} className="px-1.5 min-[1380px]:px-2 2xl:px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 flex items-center hover:bg-[#286044]/60 hover:text-[#D4AF37] transition-colors cursor-pointer">{t.services}</button>
            <button onClick={() => handleNavClick('membership')} className="px-1.5 min-[1380px]:px-2 2xl:px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 flex items-center hover:bg-[#286044]/60 hover:text-[#D4AF37] transition-colors cursor-pointer">{t.membership}</button>
            <button onClick={() => handleNavClick('leadership')} className="px-1.5 min-[1380px]:px-2 2xl:px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 flex items-center hover:bg-[#286044]/60 hover:text-[#D4AF37] transition-colors cursor-pointer">{t.leadership}</button>
            <button onClick={() => handleNavClick('projects')} className="px-1.5 min-[1380px]:px-2 2xl:px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 flex items-center hover:bg-[#286044]/60 hover:text-[#D4AF37] transition-colors cursor-pointer">{t.projects}</button>
            <button onClick={() => handleNavClick('news')} className="px-1.5 min-[1380px]:px-2 2xl:px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 flex items-center hover:bg-[#286044]/60 hover:text-[#D4AF37] transition-colors cursor-pointer">{t.news}</button>
            <button onClick={() => handleNavClick('gallery')} className="px-1.5 min-[1380px]:px-2 2xl:px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 flex items-center hover:bg-[#286044]/60 hover:text-[#D4AF37] transition-colors cursor-pointer">{t.gallery}</button>
            <button onClick={() => handleNavClick('contact')} className="px-1.5 min-[1380px]:px-2 2xl:px-2.5 py-2 rounded-md whitespace-nowrap shrink-0 flex items-center hover:bg-[#286044]/60 hover:text-[#D4AF37] transition-colors cursor-pointer">{t.contact}</button>
          </nav>

          {/* Right Actions: Language Switcher, Member Login & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            {/* Compact Mobile Quick Lang Toggle (< sm) */}
            <button 
              onClick={() => {
                if (currentLang === 'en') setLang('ur');
                else if (currentLang === 'ur') setLang('sd');
                else setLang('en');
              }}
              className="sm:hidden px-2.5 py-1.5 rounded bg-[#286044] text-xs font-bold text-[#D4AF37] border border-[#D4AF37]/30 shrink-0 whitespace-nowrap"
              aria-label="Switch language"
            >
              {currentLang.toUpperCase()}
            </button>

            {/* Language Selector Dropdown (sm and up) */}
            <div className="relative hidden sm:block shrink-0">
              <button 
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#286044] border border-[#D4AF37]/40 text-xs font-semibold text-[#F5F4EF] hover:bg-[#327354] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{currentLang === 'en' ? 'English' : currentLang === 'ur' ? 'اردو' : 'سنڌي'}</span>
                <ChevronDown className="w-3 h-3 text-[#D4AF37] shrink-0" />
              </button>

              {langDropdownOpen && (
                <div className="absolute end-0 mt-2 w-36 bg-[#183C2B] border border-[#D4AF37]/40 rounded-md shadow-xl py-1 z-50">
                  <button 
                    onClick={() => { setLang('en'); setLangDropdownOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-xs hover:bg-[#286044] transition-colors ${currentLang === 'en' ? 'text-[#D4AF37] font-bold bg-[#286044]/50' : 'text-[#F5F4EF]'}`}
                  >
                    English
                  </button>
                  <button 
                    onClick={() => { setLang('ur'); setLangDropdownOpen(false); }}
                    className={`w-full text-right px-4 py-2 text-xs font-urdu hover:bg-[#286044] transition-colors ${currentLang === 'ur' ? 'text-[#D4AF37] font-bold bg-[#286044]/50' : 'text-[#F5F4EF]'}`}
                  >
                    اردو
                  </button>
                  <button 
                    onClick={() => { setLang('sd'); setLangDropdownOpen(false); }}
                    className={`w-full text-right px-4 py-2 text-xs font-sindhi hover:bg-[#286044] transition-colors ${currentLang === 'sd' ? 'text-[#D4AF37] font-bold bg-[#286044]/50' : 'text-[#F5F4EF]'}`}
                  >
                    سنڌي
                  </button>
                </div>
              )}
            </div>

            {/* Member Login Button (md and up) */}
            <button 
              onClick={onOpenLogin}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#183C2B] text-xs font-bold shadow-md hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{t.memberLogin}</span>
            </button>

            {/* Mobile & Tablet Hamburger Button (< xl) */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-md bg-[#286044] text-[#F5F4EF] hover:text-[#D4AF37] transition-colors shrink-0 flex items-center justify-center cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#122B1E] border-t border-[#D4AF37]/30 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <div className="grid grid-cols-3 gap-2 pb-3 border-b border-[#286044]">
            <button 
              onClick={() => { setLang('en'); setMobileMenuOpen(false); }}
              className={`py-2 px-3 rounded text-xs text-center font-medium ${currentLang === 'en' ? 'bg-[#D4AF37] text-[#183C2B] font-bold' : 'bg-[#286044] text-[#F5F4EF]'}`}
            >
              English
            </button>
            <button 
              onClick={() => { setLang('ur'); setMobileMenuOpen(false); }}
              className={`py-2 px-2 rounded text-xs text-center font-urdu ${currentLang === 'ur' ? 'bg-[#D4AF37] text-[#183C2B] font-bold' : 'bg-[#286044] text-[#F5F4EF]'}`}
            >
              اردو
            </button>
            <button 
              onClick={() => { setLang('sd'); setMobileMenuOpen(false); }}
              className={`py-2 px-2 rounded text-xs text-center font-sindhi ${currentLang === 'sd' ? 'bg-[#D4AF37] text-[#183C2B] font-bold' : 'bg-[#286044] text-[#F5F4EF]'}`}
            >
              سنڌي
            </button>
          </div>

          <div className={`flex flex-col space-y-1 pt-1 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
            <button onClick={() => handleNavClick('about')} className="text-start px-3 py-2.5 rounded hover:bg-[#286044] text-sm font-medium">{t.about}</button>
            <button onClick={() => handleNavClick('manifesto')} className="text-start px-3 py-2.5 rounded hover:bg-[#286044] text-sm font-medium">{t.manifesto}</button>
            <button onClick={() => handleNavClick('services')} className="text-start px-3 py-2.5 rounded hover:bg-[#286044] text-sm font-medium">{t.services}</button>
            <button onClick={() => handleNavClick('membership')} className="text-start px-3 py-2.5 rounded hover:bg-[#286044] text-sm font-medium">{t.membership}</button>
            <button onClick={() => handleNavClick('leadership')} className="text-start px-3 py-2.5 rounded hover:bg-[#286044] text-sm font-medium">{t.leadership}</button>
            <button onClick={() => handleNavClick('projects')} className="text-start px-3 py-2.5 rounded hover:bg-[#286044] text-sm font-medium">{t.projects}</button>
            <button onClick={() => handleNavClick('news')} className="text-start px-3 py-2.5 rounded hover:bg-[#286044] text-sm font-medium">{t.news}</button>
            <button onClick={() => handleNavClick('gallery')} className="text-start px-3 py-2.5 rounded hover:bg-[#286044] text-sm font-medium">{t.gallery}</button>
            <button onClick={() => handleNavClick('contact')} className="text-start px-3 py-2.5 rounded hover:bg-[#286044] text-sm font-medium">{t.contact}</button>
          </div>

          <div className="pt-3 border-t border-[#286044] flex flex-col gap-2">
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenLogin(); }}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#183C2B] text-xs font-bold flex items-center justify-center gap-2 shadow"
            >
              <UserCheck className="w-4 h-4" />
              <span>{t.memberLogin}</span>
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenApply(); }}
              className="w-full py-2.5 rounded-lg bg-[#286044] text-[#F5F4EF] text-xs font-semibold border border-[#D4AF37]/40 flex items-center justify-center gap-2"
            >
              <span>{t.applyMembership}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
