import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { Shield, Heart, DollarSign, Activity, AlertCircle, Users } from 'lucide-react';

interface ServicesProps {
  currentLang: Language;
}

export const Services: React.FC<ServicesProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';

  const servicesList = [
    {
      title: t.service1Title,
      desc: t.service1Desc,
      icon: Shield,
      badge: 'Veterans'
    },
    {
      title: t.service2Title,
      desc: t.service2Desc,
      icon: Heart,
      badge: "Martyrs' Families"
    },
    {
      title: t.service3Title,
      desc: t.service3Desc,
      icon: DollarSign,
      badge: 'Benevolent Fund'
    },
    {
      title: t.service4Title,
      desc: t.service4Desc,
      icon: Activity,
      badge: 'Healthcare'
    },
    {
      title: t.service5Title,
      desc: t.service5Desc,
      icon: AlertCircle,
      badge: 'Rapid Aid'
    },
    {
      title: t.service6Title,
      desc: t.service6Desc,
      icon: Users,
      badge: 'Community Outreach'
    }
  ];

  return (
    <section id="services" className="py-20 bg-[#F5F4EF] text-[#202923]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#286044] font-bold px-3 py-1 rounded-full bg-[#286044]/10 border border-[#286044]/20">
            {t.servicesTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#183C2B] mt-3 font-serif">
            {t.servicesSubtitle}
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((srv, idx) => {
            const IconComponent = srv.icon;
            return (
              <div 
                key={idx} 
                className="p-8 rounded-2xl bg-white border border-[#183C2B]/10 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 group relative overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#183C2B]/5 rounded-bl-full pointer-events-none group-hover:bg-[#D4AF37]/10 transition-colors"></div>

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#183C2B] group-hover:bg-[#D4AF37] text-[#D4AF37] group-hover:text-[#183C2B] flex items-center justify-center shadow-lg transition-colors">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#286044]/10 text-[#286044] group-hover:bg-[#183C2B] group-hover:text-white transition-colors">
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#183C2B] mb-3 font-serif group-hover:text-[#286044] transition-colors">
                    {srv.title}
                  </h3>

                  <p className={`text-sm text-gray-600 leading-relaxed font-light ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                    {srv.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between text-xs text-[#286044] font-semibold">
                  <span>{currentLang === 'ur' ? 'تنظیمی ہدف' : currentLang === 'sd' ? 'تنظيمي مقصد' : 'Organizational Objective'}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
