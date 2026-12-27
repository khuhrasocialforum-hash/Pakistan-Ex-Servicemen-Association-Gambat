import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { Shield, Eye, Target, Heart, Users, Award, CheckCircle } from 'lucide-react';

interface AboutProps {
  currentLang: Language;
}

export const About: React.FC<AboutProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';

  const values = [
    { title: t.val1Title, desc: t.val1Desc, icon: Award },
    { title: t.val2Title, desc: t.val2Desc, icon: Users },
    { title: t.val3Title, desc: t.val3Desc, icon: Shield },
    { title: t.val4Title, desc: t.val4Desc, icon: Heart },
    { title: t.val5Title, desc: t.val5Desc, icon: CheckCircle },
    { title: t.val6Title, desc: t.val6Desc, icon: Target },
  ];

  return (
    <section id="about" className="py-20 bg-[#F5F4EF] text-[#202923]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#286044] font-bold px-3 py-1 rounded-full bg-[#286044]/10 border border-[#286044]/20">
            {t.aboutTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#183C2B] mt-3 font-serif">
            {t.aboutSubtitle}
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Introduction Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#183C2B] font-serif leading-tight">
              {t.aboutIntroTitle}
            </h3>
            <p className={`text-base sm:text-lg text-[#202923]/80 leading-relaxed font-light ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
              {t.aboutIntroText}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-white border border-[#183C2B]/10 shadow-sm flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#183C2B] text-[#D4AF37] mt-1">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#183C2B] text-sm">{currentLang === 'ur' ? 'ریٹائرڈ اہلکاروں کا تعاون' : currentLang === 'sd' ? 'رٽائرڊ اهلڪارن جو سهڪار' : 'Veterans Welfare'}</h4>
                  <p className="text-xs text-gray-600 mt-1">{currentLang === 'ur' ? 'سابق فوجیوں کے حقوق اور بہبود' : currentLang === 'sd' ? 'اڳوڻن فوجين جا حق ۽ بهبود' : 'Rights and social support for retired personnel'}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#183C2B]/10 shadow-sm flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#183C2B] text-[#D4AF37] mt-1">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#183C2B] text-sm">{currentLang === 'ur' ? 'شہداء کے خاندان' : currentLang === 'sd' ? 'شهيدن جا خاندان' : "Martyrs' Families"}</h4>
                  <p className="text-xs text-gray-600 mt-1">{currentLang === 'ur' ? 'خصوصی اخلاقی و فلاحی سرپرستی' : currentLang === 'sd' ? 'خاص اخلاقي ۽ فلاحي سرپرستي' : 'Special moral and benevolent guidance'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-[#183C2B]">
              <img 
                src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=80" 
                alt="Veterans Association Meeting" 
                className="w-full h-[400px] object-cover opacity-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#183C2B] via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#183C2B]/90 border border-[#D4AF37]/40 backdrop-blur-md">
                <p className="text-sm font-semibold text-[#D4AF37] italic font-serif">
                  {currentLang === 'ur' ? '”خدمت، اتحاد، وقار اور فلاح کے اصولوں پر کاربند۔“' : currentLang === 'sd' ? '”خدمت، اتحاد، وقار ۽ فلاح جي اصولن تي ڪاربند۔“' : '"Committed to Service, Unity, Dignity, and Welfare."'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="p-8 rounded-2xl bg-white border-t-4 border-[#183C2B] shadow-xl relative overflow-hidden">
            <div className="absolute top-4 right-4 p-3 rounded-full bg-[#183C2B]/10 text-[#183C2B]">
              <Eye className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-[#183C2B] mb-3 font-serif">{t.visionTitle}</h4>
            <p className={`text-[#202923]/80 text-base leading-relaxed ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
              {t.visionText}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white border-t-4 border-[#D4AF37] shadow-xl relative overflow-hidden">
            <div className="absolute top-4 right-4 p-3 rounded-full bg-[#D4AF37]/15 text-[#AA7C11]">
              <Target className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-[#183C2B] mb-3 font-serif">{t.missionTitle}</h4>
            <p className={`text-[#202923]/80 text-base leading-relaxed ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
              {t.missionText}
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#183C2B] font-serif">{t.coreValuesTitle}</h3>
            <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all hover:border-[#D4AF37] group">
                  <div className="w-12 h-12 rounded-xl bg-[#183C2B]/10 group-hover:bg-[#183C2B] text-[#183C2B] group-hover:text-[#D4AF37] flex items-center justify-center mb-4 transition-colors">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h5 className="text-lg font-bold text-[#183C2B] mb-2 font-serif">{val.title}</h5>
                  <p className={`text-sm text-gray-600 leading-relaxed ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
