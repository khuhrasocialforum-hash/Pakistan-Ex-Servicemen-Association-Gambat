import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { Award, UserCheck, Shield, FileText, QrCode, CheckCircle2 } from 'lucide-react';

interface MembershipProps {
  currentLang: Language;
  onOpenApply: () => void;
}

export const Membership: React.FC<MembershipProps> = ({ currentLang, onOpenApply }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';

  const futurePhases = [
    { title: currentLang === 'ur' ? 'آن لائن رجسٹریشن' : currentLang === 'sd' ? 'آن لائن رجسٽريشن' : 'Online Registration', desc: currentLang === 'ur' ? 'سروس پروفائل اور ذاتی تفصیلات' : currentLang === 'sd' ? 'سروس پروفائل ۽ ذاتي تفصيل' : 'Digital service profile submission' },
    { title: currentLang === 'ur' ? 'انتظامی تصدیق' : currentLang === 'sd' ? 'انتظامي تصديق' : 'Admin Verification', desc: currentLang === 'ur' ? 'تنظیمی کمیٹی کے ذریعہ جانچ پڑتال' : currentLang === 'sd' ? 'تنظيمي ڪميٽي طرفان چڪاس' : 'Committee clearance and approval' },
    { title: currentLang === 'ur' ? 'ڈیجیٹل شناختی کارڈ' : currentLang === 'sd' ? 'ڊجيٽل شناختي ڪارڊ' : 'Digital ID Card', desc: currentLang === 'ur' ? 'کیو آر کوڈ سے لیس ممبرشپ کارڈ' : currentLang === 'sd' ? 'ڪيو آر ڪوڊ وارو ميمبرشپ ڪارڊ' : 'QR-verified digital membership card' },
  ];

  return (
    <section id="membership" className="py-20 bg-[#122B1E] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold px-3 py-1 rounded-full bg-[#286044] border border-[#D4AF37]/30">
              {t.membershipTitle}
            </span>

            <h2 className={`text-3xl sm:text-5xl font-extrabold text-[#F5F4EF] font-serif ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
              {t.membershipSubtitle}
            </h2>

            <h3 className="text-xl font-bold text-[#D4AF37] font-serif">
              {t.membershipCriteriaTitle}
            </h3>

            <p className={`text-base sm:text-lg text-[#F5F4EF]/90 leading-relaxed font-light ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
              {t.membershipCriteriaDesc}
            </p>

            <div className="p-6 rounded-2xl bg-[#183C2B] border border-[#D4AF37]/30 shadow-xl space-y-4">
              <h4 className="font-bold text-sm text-[#D4AF37] uppercase tracking-wider">
                {currentLang === 'ur' ? 'آئندہ ترقیاتی مراحل (فیز 2 تا فیز 5)' : currentLang === 'sd' ? 'ايندڙ ترقياتي مرحلا (فیز 2 کان فیز 5)' : 'Upcoming Development Phases (Phase 2 - 5)'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {futurePhases.map((ph, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#122B1E] border border-[#286044] flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{ph.title}</span>
                    </div>
                    <p className="text-[11px] text-gray-300">{ph.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <button 
                onClick={onOpenApply}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#183C2B] font-bold text-base shadow-2xl hover:brightness-110 transform hover:-translate-y-0.5 transition-all flex items-center gap-3"
              >
                <UserCheck className="w-5 h-5" />
                <span>{t.applyMembership}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#183C2B] to-[#122B1E] border-2 border-[#D4AF37]/50 shadow-2xl relative">
              <div className="absolute top-4 right-4 p-3 rounded-full bg-[#D4AF37]/20 text-[#D4AF37]">
                <Shield className="w-8 h-8" />
              </div>

              <h4 className="text-2xl font-bold text-[#F5F4EF] mb-4 font-serif">
                {currentLang === 'ur' ? 'ممبرشپ کی اہلیت' : currentLang === 'sd' ? 'ميمبرشپ جي اهليت' : 'Membership Eligibility'}
              </h4>

              <ul className="space-y-4 text-sm text-[#F5F4EF]/90">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 flex-shrink-0"></div>
                  <span>{currentLang === 'ur' ? 'پاک فوج، بحریہ، فضائیہ، رینجرز یا دیگر دفاعی اداروں کے تمام ریٹائرڈ افسران اور جوان۔' : currentLang === 'sd' ? 'پاڪستان فوج، بحريہ، فضائيہ، رينجرز يا ٻين دفاعي ادارن جا سڀ رٽائرڊ آفيسر ۽ جوان.' : 'All retired officers, JCOs, soldiers, and personnel of Pakistan Army, Navy, Air Force, and Rangers.'}</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 flex-shrink-0"></div>
                  <span>{currentLang === 'ur' ? 'تحصیل گمبٹ کا مستقل رہائشی ہونا ضروری ہے۔' : currentLang === 'sd' ? 'تحصيل گمبٽ جو مستقل رهواسي هجڻ ضروري آهي.' : 'Must be a resident or settled in Tehsil Gambat.'}</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 flex-shrink-0"></div>
                  <span>{currentLang === 'ur' ? 'تنظیمی ضابطوں اور بائی لاز پر مکمل اتفاق اور پابندی۔' : currentLang === 'sd' ? 'تنظيمي ضابطن ۽ بائي لاز تي مڪمل اتفاق ۽ پابندي.' : 'Commitment to association bylaws, code of conduct, and welfare objectives.'}</span>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t border-[#286044] flex items-center justify-between text-xs text-[#D4AF37]">
                <span>{currentLang === 'ur' ? 'غیر سیاسی فلاحی ادارہ' : currentLang === 'sd' ? 'غير سياسي فلاحي ادارو' : 'Non-Political Association'}</span>
                <span className="font-bold">Tehsil Gambat Chapter</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
