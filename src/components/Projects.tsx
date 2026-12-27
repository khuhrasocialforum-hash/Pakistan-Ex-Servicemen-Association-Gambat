import React, { useState } from 'react';
import { Language, ProjectItem } from '../types';
import { translations } from '../translations';
import { mockProjects } from '../data';
import { Calendar, Shield, CheckCircle } from 'lucide-react';

interface ProjectsProps {
  currentLang: Language;
}

export const Projects: React.FC<ProjectsProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: t.allProjects },
    { id: 'veterans', label: t.catVeterans },
    { id: 'martyrs', label: t.catMartyrs },
    { id: 'community', label: t.catCommunity },
    { id: 'medical', label: t.catMedical },
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? mockProjects 
    : mockProjects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 bg-[#F5F4EF] text-[#202923]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#286044] font-bold px-3 py-1 rounded-full bg-[#286044]/10 border border-[#286044]/20">
            {t.projectsTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#183C2B] mt-3 font-serif">
            {t.projectsSubtitle}
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#183C2B] text-[#D4AF37] shadow-md border border-[#D4AF37]/50'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map((proj: ProjectItem) => (
            <div 
              key={proj.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#183C2B]/10 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between group"
            >
              <div className="relative h-60 overflow-hidden bg-[#183C2B]">
                <img 
                  src={proj.image} 
                  alt={proj.title[currentLang]} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#183C2B]/80 via-transparent to-transparent"></div>
                
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#183C2B]/90 text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/40 shadow backdrop-blur-sm">
                    {proj.categoryLabel[currentLang]}
                  </span>
                </div>

                <div className="absolute bottom-4 right-4">
                  <span className="px-3 py-1 rounded-full bg-[#D4AF37] text-[#183C2B] text-xs font-bold shadow">
                    {proj.status[currentLang]}
                  </span>
                </div>
              </div>

              <div className="p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <Calendar className="w-4 h-4 text-[#D4AF37]" />
                    <span>{proj.date}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#183C2B] mb-3 font-serif group-hover:text-[#286044] transition-colors">
                    {proj.title[currentLang]}
                  </h3>

                  <p className={`text-sm text-gray-600 leading-relaxed font-light mb-6 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                    {proj.description[currentLang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#183C2B]">
                  <span>{currentLang === 'ur' ? 'گمبٹ چیپٹر' : currentLang === 'sd' ? 'گمبٽ چيپٽر' : 'Gambat Chapter'}</span>
                  <span className="text-[#D4AF37] font-bold">PESA</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
