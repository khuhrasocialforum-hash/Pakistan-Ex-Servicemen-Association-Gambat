import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { Shield, ArrowUp } from 'lucide-react';

interface FooterProps {
  currentLang: Language;
}

export const Footer: React.FC<FooterProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#10291D] text-white border-t border-[#D4AF37]/30 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#286044]">
          
          {/* Logo & Description */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#183C2B] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                <Shield className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg font-serif text-[#F5F4EF]">
                {currentLang === 'ur' ? 'پاکستان ایکس سروس مین ایسوسی ایشن – گمبٹ' : currentLang === 'sd' ? 'پاڪستان ايڪس سروسمين ايسوسيئيشن – گمبٽ' : 'Pakistan Ex-Servicemen Association – Gambat'}
              </span>
            </div>

            <p className={`text-sm text-gray-300 leading-relaxed max-w-xl font-light ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
              {t.footerDesc}
            </p>

            <div className="inline-block px-3 py-1 rounded bg-[#183C2B] text-xs text-[#D4AF37] border border-[#D4AF37]/30">
              {t.phaseNotice}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4AF37] font-serif">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#about" className="hover:text-[#D4AF37] transition-colors">{t.about}</a></li>
              <li><a href="#manifesto" className="hover:text-[#D4AF37] transition-colors">{t.manifesto}</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">{t.services}</a></li>
              <li><a href="#membership" className="hover:text-[#D4AF37] transition-colors">{t.membership}</a></li>
              <li><a href="#leadership" className="hover:text-[#D4AF37] transition-colors">{t.leadership}</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">{t.contact}</a></li>
            </ul>
          </div>

          {/* President & Location */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4AF37] font-serif">
              {currentLang === 'ur' ? 'قیادت اور مقام' : currentLang === 'sd' ? 'قيادت ۽ مقام' : 'Leadership & Location'}
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              {currentLang === 'ur' ? 'صدر: ممتاز علی کھوڑو' : currentLang === 'sd' ? 'صدر: ممتاز علي کوهڙو' : 'President: Mumtaz Ali Khuhro'}
            </p>
            <p className="text-xs text-gray-300 leading-relaxed">
              {currentLang === 'ur' ? 'تحصیل گمبٹ، ضلع خیرپور، سندھ، پاکستان' : currentLang === 'sd' ? 'تحصيل گمبٽ، ضلعي خيرپور، سنڌ، پاڪستان' : 'Tehsil Gambat, District Khairpur, Sindh, Pakistan'}
            </p>
            <p className="text-[11px] text-[#D4AF37] pt-2">
              {t.legalNotice}
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© 2026 Pakistan Ex-Servicemen Association Gambat. {t.rightsReserved}</p>

          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#183C2B] text-[#D4AF37] hover:bg-[#286044] transition-colors border border-[#D4AF37]/30"
          >
            <span>{currentLang === 'ur' ? 'اوپر جائیں' : currentLang === 'sd' ? 'مٿي وڃو' : 'Back to Top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
