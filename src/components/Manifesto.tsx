import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { Shield, CheckCircle, Flag, Award } from 'lucide-react';

interface ManifestoProps {
  currentLang: Language;
}

export const Manifesto: React.FC<ManifestoProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';

  return (
    <section id="manifesto" className="py-20 bg-[#183C2B] text-white relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold px-3 py-1 rounded-full bg-[#286044] border border-[#D4AF37]/30">
            {t.manifestoTitle}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F4EF] mt-3 font-serif">
            {t.manifestoSubtitle}
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Foundation Quote Card */}
        <div className="max-w-4xl mx-auto mb-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#122B1E] to-[#183C2B] border-2 border-[#D4AF37]/50 shadow-2xl relative text-center">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-[#D4AF37] text-[#183C2B] flex items-center justify-center font-bold text-lg shadow-md">
            ★
          </div>
          
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#D4AF37] mb-4 font-urdu leading-loose">
            "افواج پاکستان کے ریٹائرڈ غازیوں، شہداء کی فیملیز اور ان کے اہلِ خانہ کی فی سبیل اللہ مدد کرنا۔"
          </h3>

          <p className={`text-base sm:text-lg text-[#F5F4EF]/90 italic font-serif ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
            "{t.manifestoQuoteTranslation}"
          </p>
        </div>

        {/* Eligible Forces & Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          {/* Eligible Forces */}
          <div className="p-8 rounded-2xl bg-[#122B1E]/90 border border-[#D4AF37]/30 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-[#286044] text-[#D4AF37]">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-[#F5F4EF] font-serif">{t.eligibleForcesTitle}</h4>
            </div>

            <p className="text-sm text-[#F5F4EF]/80 mb-4">{t.eligibleForcesDesc}</p>

            <ul className="space-y-3">
              {[t.forceArmy, t.forceNavy, t.forceAirForce, t.forceRangers, t.forceOther].map((force, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-[#F5F4EF]">
                  <CheckCircle className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                  <span className={isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}>{force}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Membership Rule & Verification */}
          <div className="p-8 rounded-2xl bg-[#122B1E]/90 border border-[#D4AF37]/30 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-[#286044] text-[#D4AF37]">
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-[#F5F4EF] font-serif">{t.membershipRuleTitle}</h4>
              </div>

              <p className={`text-sm text-[#F5F4EF]/90 leading-relaxed mb-6 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                {t.membershipRuleDesc}
              </p>
            </div>

            {/* Non-Political Notice Box */}
            <div className="p-4 rounded-xl bg-[#286044]/60 border border-[#D4AF37]/40 flex items-start gap-3">
              <Flag className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-sm text-[#D4AF37]">{currentLang === 'ur' ? 'غیر سیاسی تنظیم' : currentLang === 'sd' ? 'غير سياسي تنظيم' : 'Non-Political Status'}</h5>
                <p className={`text-xs text-[#F5F4EF]/90 mt-1 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                  {t.nonPoliticalNotice}
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
