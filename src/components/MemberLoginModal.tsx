import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { X, UserCheck, Shield, Lock, ArrowRight } from 'lucide-react';

interface MemberLoginModalProps {
  currentLang: Language;
  onClose: () => void;
}

export const MemberLoginModal: React.FC<MemberLoginModalProps> = ({ currentLang, onClose }) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ur' || currentLang === 'sd';
  const [serviceNo, setServiceNo] = useState('');
  const [password, setPassword] = useState('');
  const [loginMessage, setLoginMessage] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginMessage(currentLang === 'ur' 
      ? 'ممبر پورٹل (فیز 3) فی الحال ترقی کے مرحلے میں ہے۔ جلد ہی فعال ہوگا۔' 
      : currentLang === 'sd' 
      ? 'ميمبر پورٽل (فیز 3) فی الحال ترقي جي مرحلي ۾ آهي. جلد فعال ٿيندو.' 
      : 'Member Dashboard portal (Phase 3) is currently under development. Secure login will be enabled soon.'
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#183C2B] border-2 border-[#D4AF37] rounded-3xl max-w-md w-full p-8 shadow-2xl text-white relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#286044] text-white hover:text-[#D4AF37] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#286044] text-[#D4AF37] flex items-center justify-center shadow">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-serif text-[#F5F4EF]">
              {t.memberLogin}
            </h3>
            <p className="text-xs text-[#D4AF37]">PESA Gambat Portal</p>
          </div>
        </div>

        {loginMessage ? (
          <div className="p-6 rounded-2xl bg-[#122B1E] border border-[#D4AF37] text-center space-y-4">
            <Shield className="w-10 h-10 text-[#D4AF37] mx-auto" />
            <p className={`text-sm text-gray-200 ${isRtl ? (currentLang === 'ur' ? 'font-urdu' : 'font-sindhi') : ''}`}>
              {loginMessage}
            </p>
            <button 
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-[#183C2B] font-bold text-xs shadow"
            >
              {t.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">
                {currentLang === 'ur' ? 'سروس نمبر یا ممبرشپ آئی ڈی' : currentLang === 'sd' ? 'سروس نمبر يا ميمبرشپ آءِ ڊي' : 'Service Number / Membership ID'}
              </label>
              <input 
                type="text" 
                required
                value={serviceNo}
                onChange={(e) => setServiceNo(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                placeholder="e.g. PA-12345 or GAMBAT-001"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#D4AF37] mb-1">
                {currentLang === 'ur' ? 'پاس ورڈ یا پن' : currentLang === 'sd' ? 'پاس ورڊ يا پن' : 'Password / PIN'}
              </label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#122B1E] border border-[#286044] text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                placeholder="••••••••"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#122B1E]/60 border border-[#286044] text-[11px] text-gray-300">
              {currentLang === 'ur' ? 'نوٹ: ڈیجیٹل آئی ڈی اور ممبرشپ ڈیش بورڈ فیز 3 میں جاری کیا جائے گا۔' : currentLang === 'sd' ? 'نوٽ: ڊجيٽل آءِ ڊي ۽ ميمبرشپ ڊيش بورڊ فیز 3 ۾ جاري ڪيو ويندو.' : 'Note: Digital ID and Member Dashboard will be launched in Phase 3.'}
            </div>

            <button 
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#183C2B] font-bold text-sm shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              <span>{t.memberLogin}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
