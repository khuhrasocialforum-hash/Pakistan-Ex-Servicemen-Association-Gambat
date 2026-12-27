import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { Award, Shield, User, Star } from 'lucide-react';

interface LeadershipProps {
  currentLang: Language;
}

export const Leadership: React.FC<LeadershipProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';

  return (
    <section id="leadership" className="py-20 bg-[#F5F4EF] text-[#202923]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#286044] font-bold px-3 py-1 rounded-full bg-[#286044]/10 border border-[#286044]/20">
            {t.leadershipTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#183C2B] mt-3 font-serif">
            {t.leadershipSubtitle}
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* President Profile Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-3xl border-2 border-[#D4AF37]/50 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
            
            {/* President Photo / Emblem Column */}
            <div className="md:col-span-5 bg-gradient-to-b from-[#183C2B] to-[#10291D] p-8 flex flex-col items-center justify-center text-center relative text-white">
              <div className="absolute top-4 left-4 p-2 rounded-full bg-[#D4AF37]/20 text-[#D4AF37]">
                <Star className="w-5 h-5 fill-current" />
              </div>

              <div className="w-36 h-36 rounded-full bg-gradient-to-br from-[#286044] to-[#183C2B] border-4 border-[#D4AF37] flex items-center justify-center shadow-2xl mb-6 relative group">
                <User className="w-20 h-20 text-[#D4AF37]" />
                <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#D4AF37] text-[#183C2B] flex items-center justify-center text-xs font-bold shadow">
                  ★
                </div>
              </div>

              <h3 className="text-2xl font-bold font-serif text-[#F5F4EF] mb-1">
                {currentLang === 'ur' ? 'ممتاز علی کھوڑو' : currentLang === 'sd' ? 'ممتاز علي کوهڙو' : 'Mumtaz Ali Khuhro'}
              </h3>
              <p className="text-xs text-[#D4AF37] font-semibold uppercase tracking-wider mb-2 font-urdu">
                {t.presidentNameUrdu}
              </p>
              <div className="px-4 py-1.5 rounded-full bg-[#286044] text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/30">
                {currentLang === 'ur' ? 'صدر تنظیم' : currentLang === 'sd' ? 'تنظيم جو صدر' : 'Association President'}
              </div>
            </div>

            {/* President Bio & Info Column */}
            <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#286044] font-bold mb-2">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t.presidentTitle}</span>
                </div>

                <h4 className="text-2xl font-bold text-[#183C2B] mb-4 font-serif">
                  {currentLang === 'ur' ? 'پیغامِ صدرِ تنظیم' : currentLang === 'sd' ? 'صدر تنظيم جو پيغام' : "President's Address"}
                </h4>

                <p className={`text-base text-gray-700 leading-relaxed mb-6 font-light ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                  {t.presidentBio}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F5F4EF] border border-[#183C2B]/10 flex items-center justify-between text-xs text-[#183C2B]">
                <span className="font-semibold">{currentLang === 'ur' ? 'مقام: تحصیل گمبٹ، سندھ' : currentLang === 'sd' ? 'مقام: تحصيل گمبٽ، سنڌ' : 'Location: Tehsil Gambat, Sindh'}</span>
                <span className="text-[#D4AF37] font-bold font-serif">PESA Gambat</span>
              </div>
            </div>

          </div>
        </div>

        {/* Future Cabinet Notice */}
        <div className="max-w-2xl mx-auto text-center p-6 rounded-2xl bg-white border border-[#183C2B]/20 shadow-sm">
          <h4 className="font-bold text-[#183C2B] text-base mb-2 font-serif">{t.cabinetNoticeTitle}</h4>
          <p className={`text-sm text-gray-600 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
            {t.cabinetNoticeDesc}
          </p>
        </div>

      </div>
    </section>
  );
};
