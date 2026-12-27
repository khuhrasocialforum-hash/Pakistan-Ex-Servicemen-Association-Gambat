import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { X, Award, CheckCircle2, Shield } from 'lucide-react';

interface ApplyModalProps {
  currentLang: Language;
  onClose: () => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({ currentLang, onClose }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    cnic: '',
    serviceNo: '',
    branch: 'Army',
    phone: '',
    address: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.cnic || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#183C2B] border-2 border-[#D4AF37] rounded-3xl max-w-xl w-full p-8 shadow-2xl text-white relative max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#286044] text-white hover:text-[#D4AF37] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#286044] text-[#D4AF37] flex items-center justify-center shadow">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-serif text-[#F5F4EF]">
              {t.applyMembership}
            </h3>
            <p className="text-xs text-[#D4AF37]">PESA Gambat Chapter - Phase 2</p>
          </div>
        </div>

        {submitted ? (
          <div className="p-8 rounded-2xl bg-[#122B1E] border border-[#D4AF37] text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto" />
            <h4 className="text-lg font-bold text-white font-serif">{t.applicationSuccess}</h4>
            <p className="text-xs text-gray-300">
              {currentLang === 'ur' ? 'آپ کی درخواست ریکارڈ کر لی گئی ہے۔ تصدیق کے بعد آپ کو ممبرشپ نمبر اور ڈیجیٹل کارڈ جاری کیا جائے گا۔' : 'Your application has been received and queued for committee verification.'}
            </p>
            <button 
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-[#183C2B] font-bold text-xs shadow"
            >
              {t.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className={`text-xs text-gray-300 mb-4 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
              {t.applyNowText}
            </p>

            <div>
              <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">{t.fullName}</label>
              <input 
                type="text" 
                required
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                placeholder="Ex. Subedar (Rtd) Ahmed Ali"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">{t.cnicNumber}</label>
                <input 
                  type="text" 
                  required
                  value={formData.cnic}
                  onChange={(e) => setFormData({...formData, cnic: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                  placeholder="45203-1234567-1"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">{t.serviceNumber}</label>
                <input 
                  type="text" 
                  required
                  value={formData.serviceNo}
                  onChange={(e) => setFormData({...formData, serviceNo: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                  placeholder="PA-12345 / Rank"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">{t.branchOfService}</label>
                <select 
                  value={formData.branch}
                  onChange={(e) => setFormData({...formData, branch: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Army">Pakistan Army</option>
                  <option value="Navy">Pakistan Navy</option>
                  <option value="AirForce">Pakistan Air Force</option>
                  <option value="Rangers">Pakistan Rangers</option>
                  <option value="Other">Other Defence Service</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">{t.mobileNumber}</label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                  placeholder="+92 300 1234567"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">{t.residentialAddress}</label>
              <input 
                type="text" 
                required
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                placeholder="Tehsil Gambat, District Khairpur"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#122B1E]/60 border border-[#286044] text-[11px] text-gray-300">
              {currentLang === 'ur' ? 'تصدیق: تمام درخواستیں ایسوسی ایشن کے آئین اور قواعد کے تحت جانچھی جاتی ہیں۔' : 'Verification: All applications are reviewed by the Gambat Chapter verification committee.'}
            </div>

            <button 
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#183C2B] font-bold text-base shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              <span>{t.submitApplication}</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
