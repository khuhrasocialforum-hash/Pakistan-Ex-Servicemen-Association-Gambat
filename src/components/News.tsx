import React, { useState } from 'react';
import { Language, NewsItem } from '../types';
import { translations } from '../translations';
import { mockNews } from '../data';
import { Calendar, Bell, ArrowRight, X, Shield } from 'lucide-react';

interface NewsProps {
  currentLang: Language;
}

export const News: React.FC<NewsProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';
  const [activeNews, setActiveNews] = useState<NewsItem | null>(null);

  return (
    <section id="news" className="py-20 bg-[#122B1E] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold px-3 py-1 rounded-full bg-[#286044] border border-[#D4AF37]/30">
            {t.newsTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F4EF] mt-3 font-serif">
            {t.newsSubtitle}
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockNews.map((news: NewsItem) => (
            <div 
              key={news.id}
              className={`p-8 rounded-3xl bg-[#183C2B] border ${news.featured ? 'border-[#D4AF37] shadow-2xl ring-2 ring-[#D4AF37]/20' : 'border-[#286044] shadow-lg'} flex flex-col justify-between group hover:border-[#D4AF37] transition-all`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#286044] text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/30">
                    {news.category[currentLang]}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-gray-300">
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{news.date}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#F5F4EF] mb-3 font-serif group-hover:text-[#D4AF37] transition-colors leading-snug">
                  {news.title[currentLang]}
                </h3>

                <p className={`text-sm text-gray-300 leading-relaxed font-light mb-6 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                  {news.summary[currentLang]}
                </p>
              </div>

              <button 
                onClick={() => setActiveNews(news)}
                className="pt-4 border-t border-[#286044] flex items-center justify-between text-xs text-[#D4AF37] font-bold hover:text-white transition-colors w-full group"
              >
                <span>{t.readMore}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* News Details Modal */}
      {activeNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#183C2B] border-2 border-[#D4AF37] rounded-3xl max-w-2xl w-full p-8 shadow-2xl text-white relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setActiveNews(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#286044] text-white hover:text-[#D4AF37] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-bold uppercase mb-2">
              <Bell className="w-4 h-4" />
              <span>{activeNews.category[currentLang]}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#F5F4EF] mb-4">
              {activeNews.title[currentLang]}
            </h3>

            <div className="flex items-center gap-2 text-xs text-gray-300 mb-6 pb-4 border-b border-[#286044]">
              <Calendar className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.publishedOn}: {activeNews.date}</span>
            </div>

            <p className={`text-base text-gray-200 leading-relaxed mb-8 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
              {activeNews.content[currentLang]}
            </p>

            <div className="flex justify-end">
              <button 
                onClick={() => setActiveNews(null)}
                className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-[#183C2B] font-bold text-sm shadow hover:brightness-110 transition-all"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
