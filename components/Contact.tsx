
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, BadgeCheck, ChevronRight, Globe, Linkedin, Facebook, Youtube } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulation d'envoi
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative h-[450px] flex flex-col justify-center items-center text-center text-white overflow-hidden shadow-2xl">
          <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{
              backgroundImage: "linear-gradient(rgba(0, 82, 155, 0.85), rgba(0, 82, 155, 0.7)), url('/assets/contact-hero.png')"
            }}
          ></div>
          <div className="relative z-10 px-6">
            <span className="text-brand-teal font-black text-[12px] uppercase tracking-[0.4em] mb-4 block">{t.contact.atYourService}</span>
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase">
              {t.contact.heroTitle}
            </h1>
            <p className="text-lg opacity-80 max-w-2xl mx-auto font-medium">
              {t.contact.heroSubtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white border border-brand-light-gray p-8 rounded-[10px] shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-brand-blue">
            <div className="w-12 h-12 bg-brand-blue/5 rounded-full flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all">
              <MapPin size={24} />
            </div>
            <h3 className="text-[15px] font-black text-brand-black uppercase mb-4 tracking-tight">{t.contact.headquarters}</h3>
            <p className="text-[13px] text-brand-gray leading-relaxed mb-6 font-medium">
              23 Rue de La Goullanderie<br />
              P.A de Tournebride<br />
              44118 LA CHEVROLIERE, France
            </p>
            <button className="text-brand-teal font-bold text-[12px] flex items-center gap-2 hover:gap-3 transition-all">
              {t.contact.directions} <ChevronRight size={14} />
            </button>
          </div>

          <div className="bg-white border border-brand-light-gray p-8 rounded-[10px] shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-brand-teal">
            <div className="w-12 h-12 bg-brand-teal/5 rounded-full flex items-center justify-center text-brand-teal mb-6 group-hover:bg-brand-teal group-hover:text-white transition-all">
              <Phone size={24} />
            </div>
            <h3 className="text-[15px] font-black text-brand-black uppercase mb-4 tracking-tight">{t.contact.directSupport}</h3>
            <p className="text-[13px] text-brand-gray leading-relaxed mb-6 font-medium">
              {t.contact.needImmediate}<br />
              {t.contact.techListening}
            </p>
            <div className="space-y-1">
              <p className="text-lg font-black text-brand-blue">02.40.95.13.13</p>
              <p className="text-[11px] text-brand-gray font-bold uppercase">{t.contact.monToFri}</p>
            </div>
          </div>

          <div className="bg-white border border-brand-light-gray p-8 rounded-[10px] shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-brand-gray">
            <div className="w-12 h-12 bg-brand-gray/5 rounded-full flex items-center justify-center text-brand-gray mb-6 group-hover:bg-brand-gray group-hover:text-white transition-all">
              <Mail size={24} />
            </div>
            <h3 className="text-[15px] font-black text-brand-black uppercase mb-4 tracking-tight">{t.contact.emailPress}</h3>
            <p className="text-[13px] text-brand-gray leading-relaxed mb-6 font-medium">
              {t.contact.writtenRequest}<br />
              {t.contact.commercialPartnership}
            </p>
            <div className="space-y-1">
              <a href="mailto:contact.ht@secodi.fr" className="text-brand-blue font-bold text-[14px] hover:underline">contact.ht@secodi.fr</a>
              <p className="text-[11px] text-brand-gray font-bold uppercase">{t.contact.responseTime}</p>
            </div>
          </div>
        </div>

        {/* Main Section: Form + Advisor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Form Area */}
          <div className="lg:col-span-8 bg-[#f8fafc] border border-brand-light-gray p-8 md:p-12 rounded-[10px]">
            <div className="mb-10">
              <h2 className="text-2xl font-black text-brand-black mb-2 uppercase tracking-tight">{t.contact.sendMessage}</h2>
              <p className="text-[14px] text-brand-gray font-medium">{t.contact.formSubtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-brand-gray uppercase tracking-widest">{t.contact.yourName} <span className="text-brand-teal">*</span></label>
                  <input required type="text" className="w-full bg-white border border-brand-light-gray rounded-[5px] h-11 px-4 text-sm outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-brand-gray uppercase tracking-widest">{t.contact.companyName} <span className="text-brand-teal">*</span></label>
                  <input required type="text" className="w-full bg-white border border-brand-light-gray rounded-[5px] h-11 px-4 text-sm outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-brand-gray uppercase tracking-widest">{t.contact.email} <span className="text-brand-teal">*</span></label>
                  <input required type="email" className="w-full bg-white border border-brand-light-gray rounded-[5px] h-11 px-4 text-sm outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-brand-gray uppercase tracking-widest">{t.contact.requestType} <span className="text-brand-teal">*</span></label>
                  <select className="w-full bg-white border border-brand-light-gray rounded-[5px] h-11 px-4 text-sm outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all">
                    <option>{t.contact.technicalAdvice}</option>
                    <option>{t.contact.quoteRequest}</option>
                    <option>{t.contact.afterSales}</option>
                    <option>{t.contact.other}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-brand-gray uppercase tracking-widest">{t.contact.yourMessageLabel} <span className="text-brand-teal">*</span></label>
                <textarea required className="w-full bg-white border border-brand-light-gray rounded-[5px] min-h-[150px] p-4 text-sm outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all resize-none"></textarea>
              </div>

              <div className="flex items-center gap-3 py-2">
                <input type="checkbox" id="legal" required className="w-4 h-4 rounded border-brand-light-gray text-brand-teal focus:ring-brand-teal" />
                <label htmlFor="legal" className="text-[11px] text-brand-gray font-medium">
                  {t.contact.privacyConsent} <a href="#" className="text-brand-blue underline">{t.contact.privacyPolicy}</a>.
                </label>
              </div>

              <button type="submit" className="bg-brand-teal text-white px-10 py-4 rounded-[5px] font-black text-[13px] tracking-[0.2em] shadow-lg hover:bg-brand-blue transition-all flex items-center gap-3">
                <Send size={18} />
                {t.contact.sendBtn}
              </button>

              {submitted && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-[5px] text-[13px] font-bold flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                  <BadgeCheck size={20} />
                  {t.contact.successMessage}
                </div>
              )}
            </form>
          </div>

          {/* Advisor Area */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-brand-blue rounded-[10px] p-10 text-brand-white text-center shadow-xl flex-1 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border-4 border-white/20 mb-8 overflow-hidden shadow-inner shrink-0">
                <img src="/images/expert-advisor.jpg" alt="Technical Advisor" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-[14px] font-black mb-4 uppercase tracking-tight leading-tight">{t.contact.dedicatedExpert}</h3>
              <p className="text-[12px] opacity-80 leading-relaxed mb-10 font-medium">
                {t.contact.expertQuote}
              </p>
              <div className="w-full space-y-3 mt-auto">
                <div className="flex items-center justify-center gap-2 text-brand-teal font-black text-[12px] uppercase mb-2">
                  <BadgeCheck size={16} /> {t.contact.certifiedFetis}
                </div>
                <div className="flex flex-col gap-3">
                  <div className="bg-white/10 p-4 rounded-[5px] border border-white/10 flex items-center gap-4 group hover:bg-white/20 transition-all cursor-pointer" onClick={() => window.open('https://fetis.group/', '_blank')}>
                    <Globe size={18} className="text-brand-teal" />
                    <span className="text-[13px] font-bold">Fetis Group Global</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-white/10 p-3 rounded-[5px] border border-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer" onClick={() => window.open('https://www.linkedin.com/company/secodi/posts/?feedView=all', '_blank')}><Linkedin size={18} /></div>
                    <div className="flex-1 bg-white/10 p-3 rounded-[5px] border border-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer" onClick={() => window.open('https://www.facebook.com/profile.php?id=100078111033435', '_blank')}><Facebook size={18} /></div>
                    <div className="flex-1 bg-white/10 p-3 rounded-[5px] border border-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer" onClick={() => window.open('https://www.youtube.com/@secodi-france', '_blank')}><Youtube size={18} /></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-brand-light-gray p-8 rounded-[10px] shadow-sm">
              <h3 className="text-[13px] font-black text-brand-black uppercase mb-6 tracking-tight flex items-center gap-2">
                <Clock size={18} className="text-brand-teal" />
                {t.contact.openingHours}
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between text-[12px] border-b border-gray-50 pb-2">
                  <span className="text-brand-gray font-medium">{t.contact.monThurs}</span>
                  <span className="font-bold text-brand-black">08:00 - 18:00</span>
                </div>
                <div className="flex justify-between text-[12px] border-b border-gray-50 pb-2">
                  <span className="text-brand-gray font-medium">{t.contact.friday}</span>
                  <span className="font-bold text-brand-black">08:00 - 17:00</span>
                </div>
                <div className="flex justify-between text-[12px] text-brand-red opacity-80 font-bold">
                  <span>{t.contact.satSun}</span>
                  <span>{t.contact.closed}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
