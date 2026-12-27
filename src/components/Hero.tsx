import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { Shield, Award, Users, ChevronRight, ArrowRight } from 'lucide-react';

interface HeroProps {
  currentLang: Language;
  onOpenApply: () => void;
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ currentLang, onOpenApply, onExplore }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center bg-[#183C2B] text-white overflow-hidden">
      {/* Background Image with Dark Military Green Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=2000&q=85" 
          alt="Pakistan Veterans Gathering" 
          className="w-full h-full object-cover object-center opacity-25 scale-105 animate-pulse duration-[10000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#122B1E] via-[#183C2B]/90 to-[#10291D]/80"></div>
      </div>

      {/* Decorative Gold Border Lines */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        
        {/* Badges */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#286044]/80 border border-[#D4AF37]/50 text-xs sm:text-sm text-[#D4AF37] mb-6 shadow-lg backdrop-blur-sm">
          <Shield className="w-4 h-4 text-[#D4AF37]" />
          <span className="font-semibold tracking-wide">
            {currentLang === 'ur' ? 'آزاد غیر سیاسی فلاحی تنظیم • تحصیل گمبٹ' : currentLang === 'sd' ? 'آزاد غير سياسي فلاحي تنظيم • تحصيل گمبٽ' : 'Independent Non-Political Welfare Organization • Tehsil Gambat'}
          </span>
        </div>

        {/* Main Title */}
        <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F5F4EF] mb-4 font-serif ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
          {currentLang === 'ur' ? 'پاکستان ایکس سروس مین ایسوسی ایشن – گمبٹ' : currentLang === 'sd' ? 'پاڪستان ايڪس سروسمين ايسوسيئيشن – گمبٽ' : 'Pakistan Ex-Servicemen Association – Gambat'}
        </h1>

        {/* Tagline */}
        <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#D4AF37] mb-6 tracking-widest font-serif">
          {t.tagline}
        </div>

        {/* Description */}
        <p className={`max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-[#F5F4EF]/90 mb-10 leading-relaxed font-light ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
          {t.heroDescription}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button 
            onClick={onOpenApply}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#183C2B] font-bold text-base shadow-xl hover:brightness-110 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 border border-[#F9F1D8]"
          >
            <Award className="w-5 h-5" />
            <span>{t.joinAssociation}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button 
            onClick={onExplore}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#286044]/80 hover:bg-[#327354] text-[#F5F4EF] font-semibold text-base border border-[#D4AF37]/50 shadow-lg backdrop-blur-sm transition-all flex items-center justify-center gap-3"
          >
            <Users className="w-5 h-5 text-[#D4AF37]" />
            <span>{t.discoverMission}</span>
          </button>
        </div>

        {/* President Highlight Notice */}
        <div className="mt-16 inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-3 rounded-2xl bg-[#122B1E]/90 border border-[#D4AF37]/30 shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]"></span>
            <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-bold">
              {currentLang === 'ur' ? 'صدر تنظیم:' : currentLang === 'sd' ? 'تنظيم جو صدر:' : 'Association President:'}
            </span>
          </div>
          <span className="text-sm font-bold text-[#F5F4EF] font-serif">
            {currentLang === 'ur' ? 'ممتاز علی کھوڑو (Mumtaz Ali Khuhro)' : currentLang === 'sd' ? 'ممتاز علي کوهڙو (Mumtaz Ali Khuhro)' : 'Mumtaz Ali Khuhro (ممتاز علی کھوڑو)'}
          </span>
        </div>

      </div>
    </section>
  );
};
