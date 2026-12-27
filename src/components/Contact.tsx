import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Shield } from 'lucide-react';

interface ContactProps {
  currentLang: Language;
}

export const Contact: React.FC<ContactProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-[#122B1E] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold px-3 py-1 rounded-full bg-[#286044] border border-[#D4AF37]/30">
            {t.contactTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F4EF] mt-3 font-serif">
            {t.contactSubtitle}
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Information Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#183C2B] border border-[#D4AF37]/30 shadow-2xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#286044] text-[#D4AF37] flex items-center justify-center shadow">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-serif text-[#F5F4EF]">
                    {currentLang === 'ur' ? 'پاکستان ایکس سروس مین ایسوسی ایشن' : currentLang === 'sd' ? 'پاڪستان ايڪس سروسمين ايسوسيئيشن' : 'Pakistan Ex-Servicemen Association'}
                  </h3>
                  <p className="text-xs text-[#D4AF37]">Tehsil Gambat Chapter</p>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#286044]">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#286044] text-[#D4AF37] mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#D4AF37]">{t.officeLocation}</h4>
                    <p className={`text-sm text-gray-200 mt-0.5 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                      {currentLang === 'ur' ? 'مرکزی دفتر، تحصیل گمبٹ، ضلع خیرپور، سندھ، پاکستان' : currentLang === 'sd' ? 'مرڪزي آفيس، تحصيل گمبٽ، ضلعي خيرپور، سنڌ، پاڪستان' : 'Central Office, Tehsil Gambat, District Khairpur, Sindh, Pakistan'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#286044] text-[#D4AF37] mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#D4AF37]">{t.phoneLabel}</h4>
                    <p className="text-sm text-gray-200 mt-0.5" dir="ltr">+92 300 0000000 / Gambat Office</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#286044] text-[#D4AF37] mt-1">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#D4AF37]">{t.emailLabel}</h4>
                    <p className="text-sm text-gray-200 mt-0.5" dir="ltr">contact@pesagambat.org</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#286044] text-[#D4AF37] mt-1">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#D4AF37]">{t.hoursLabel}</h4>
                    <p className={`text-sm text-gray-200 mt-0.5 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
                      {t.hoursValue}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#286044]">
                <p className="text-xs text-[#D4AF37] italic">
                  {currentLang === 'ur' ? 'صدر تنظیم: ممتاز علی کھوڑو' : currentLang === 'sd' ? 'صدر تنظيم: ممتاز علي کوهڙو' : 'Association President: Mumtaz Ali Khuhro'}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#183C2B] border border-[#D4AF37]/30 shadow-2xl relative">
              <h3 className="text-2xl font-bold font-serif text-[#F5F4EF] mb-6">
                {t.sendMessage}
              </h3>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-[#286044] border border-[#D4AF37] text-center space-y-3 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto" />
                  <h4 className="text-lg font-bold text-white">{t.messageSentSuccess}</h4>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">{t.yourName}</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                        placeholder={currentLang === 'ur' ? 'اپنا نام درج کریں' : 'Full Name'}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">{t.yourEmail}</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">{t.subject}</label>
                    <input 
                      type="text" 
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder={currentLang === 'ur' ? 'موضوع' : 'Subject of inquiry'}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">{t.message}</label>
                    <textarea 
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder={currentLang === 'ur' ? 'اپنا پیغام یہاں لکھیں...' : 'Write your message here...'}
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#183C2B] font-bold text-base shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.sendButton}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
