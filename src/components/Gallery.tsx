import React, { useState } from 'react';
import { Language, GalleryImage } from '../types';
import { translations } from '../translations';
import { mockGallery } from '../data';
import { Maximize2, X, Shield } from 'lucide-react';

interface GalleryProps {
  currentLang: Language;
}

export const Gallery: React.FC<GalleryProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  const categories = [
    { id: 'all', label: t.allPhotos },
    { id: 'events', label: t.catEvents },
    { id: 'meetings', label: t.catMeetings },
    { id: 'welfare', label: t.catWelfare },
    { id: 'historical', label: t.catHistorical },
  ];

  const filteredImages = selectedCat === 'all'
    ? mockGallery
    : mockGallery.filter(img => img.category === selectedCat);

  return (
    <section id="gallery" className="py-20 bg-[#F5F4EF] text-[#202923]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#286044] font-bold px-3 py-1 rounded-full bg-[#286044]/10 border border-[#286044]/20">
            {t.galleryTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#183C2B] mt-3 font-serif">
            {t.gallerySubtitle}
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedCat === cat.id
                  ? 'bg-[#183C2B] text-[#D4AF37] shadow-md border border-[#D4AF37]/50'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img: GalleryImage) => (
            <div 
              key={img.id}
              onClick={() => setActiveImage(img)}
              className="group relative rounded-3xl overflow-hidden shadow-lg bg-[#183C2B] cursor-pointer h-72 border border-[#183C2B]/20"
            >
              <img 
                src={img.url} 
                alt={img.title[currentLang]} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#183C2B] via-[#183C2B]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              
              <div className="absolute top-4 right-4 p-2.5 rounded-full bg-[#183C2B]/80 text-[#D4AF37] border border-[#D4AF37]/40 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-2.5 py-1 rounded bg-[#286044] text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider mb-2 border border-[#D4AF37]/30">
                  {img.categoryLabel[currentLang]}
                </span>
                <h4 className="text-lg font-bold text-[#F5F4EF] font-serif leading-tight mb-1">
                  {img.title[currentLang]}
                </h4>
                <p className={`text-xs text-gray-300 line-clamp-1 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                  {img.caption[currentLang]}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-[#183C2B] rounded-3xl overflow-hidden border-2 border-[#D4AF37] shadow-2xl">
            <button 
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 text-white hover:text-[#D4AF37] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="max-h-[65vh] overflow-hidden bg-black flex items-center justify-center">
              <img 
                src={activeImage.url} 
                alt={activeImage.title[currentLang]} 
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>

            <div className="p-6 bg-[#183C2B] text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded bg-[#286044] text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/30">
                  {activeImage.categoryLabel[currentLang]}
                </span>
              </div>
              <h3 className="text-xl font-bold font-serif text-[#F5F4EF] mb-2">
                {activeImage.title[currentLang]}
              </h3>
              <p className={`text-sm text-gray-300 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                {activeImage.caption[currentLang]}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
