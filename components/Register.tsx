
import React, { useState, useEffect } from 'react';
import {
  Tag,
  Truck,
  ClipboardList,
  Headphones,
  Gift,
  Wrench,
  User
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface RegisterProps {
  onNavigateContact?: () => void;
}

const Register: React.FC<RegisterProps> = ({ onNavigateContact }) => {
  const { t } = useLanguage();
  const [accountNumber, setAccountNumber] = useState('');
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const handleAccountNumberSubmit = () => {
    if (accountNumber.trim()) {
      setShowRegistrationForm(true);
    }
  };

  const advantages = [
    {
      icon: <Tag className="text-brand-blue" size={24} />,
      title: t.register.adv1Title,
      desc: t.register.adv1Desc
    },
    {
      icon: <Truck className="text-brand-blue" size={24} />,
      title: t.register.adv2Title,
      desc: t.register.adv2Desc
    },
    {
      icon: <ClipboardList className="text-brand-blue" size={24} />,
      title: t.register.adv3Title,
      desc: t.register.adv3Desc
    },
    {
      icon: <Headphones className="text-brand-blue" size={24} />,
      title: t.register.adv4Title,
      desc: t.register.adv4Desc
    },
    {
      icon: <Gift className="text-brand-blue" size={24} />,
      title: t.register.adv5Title,
      desc: t.register.adv5Desc
    },
    {
      icon: <Wrench className="text-brand-blue" size={24} />,
      title: t.register.adv6Title,
      desc: t.register.adv6Desc
    }
  ];

  const testimonials = [
    {
      name: t.register.testimonial1Name,
      date: t.register.testimonial1Date,
      rating: 5,
      text: t.register.testimonial1Text
    },
    {
      name: t.register.testimonial2Name,
      date: t.register.testimonial2Date,
      rating: 5,
      text: t.register.testimonial2Text
    },
    {
      name: t.register.testimonial3Name,
      date: t.register.testimonial3Date,
      rating: 5,
      text: t.register.testimonial3Text
    },
    {
      name: t.register.testimonial4Name,
      date: t.register.testimonial4Date,
      rating: 5,
      text: t.register.testimonial4Text
    },
    {
      name: t.register.testimonial5Name,
      date: t.register.testimonial5Date,
      rating: 5,
      text: t.register.testimonial5Text
    }
  ];

  // Défilement automatique des témoignages toutes les 5 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prevIndex) =>
        (prevIndex + 1) % testimonials.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero Section */}
        <section className="relative w-full h-[450px] flex flex-col items-center justify-center py-16 px-8 overflow-hidden shadow-xl">
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ 
              backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600')" 
            }}
          />
          
          <div className="relative z-10 text-center text-white mb-8 max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-black mb-3 uppercase tracking-tight leading-tight drop-shadow-md">
              {t.register.heroTitle}<br />{t.register.heroTitle2}
            </h1>
            <p className="text-sm md:text-base font-medium opacity-90 max-w-2xl mx-auto">
              {t.register.heroSubtitle}
            </p>
          </div>

          <div className="relative z-10 bg-white rounded-[10px] shadow-2xl p-8 w-full max-w-[450px] mx-auto flex flex-col items-center">
            <h2 className="text-[16px] font-black text-brand-black uppercase tracking-tight text-center mb-5 leading-tight">
              {t.register.createAccountNow}
            </h2>

            <div className="w-full mb-5">
              <label className="text-[10px] font-bold text-brand-gray uppercase tracking-widest mb-2 block text-center">
                {t.register.enterAccountNumber}
              </label>
              <input
                type="text"
                placeholder="12345678"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full px-4 py-3 bg-brand-light-gray border border-brand-light-gray rounded-[5px] text-[13px] text-brand-black font-bold text-center outline-none focus:border-brand-teal transition-all"
              />
            </div>

            <button
              onClick={handleAccountNumberSubmit}
              className="w-full h-12 rounded-[5px] font-black text-[12px] flex items-center justify-center gap-3 transition-all shadow-lg tracking-widest bg-brand-teal text-white hover:bg-brand-blue mb-5"
            >
              {t.register.createAccount}
            </button>

            <p className="text-[11px] text-brand-gray text-center">
              {t.register.noSecodiAccount}{' '}
              <button
                onClick={onNavigateContact}
                className="text-brand-teal font-bold hover:underline"
              >
                {t.register.contactUs}
              </button>
            </p>
          </div>
        </section>

        {/* Advantages Section or Registration Form */}
        {!showRegistrationForm ? (
          <section className="py-20">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-brand-black mb-4 tracking-tight uppercase">
                {t.register.advantagesTitle}
              </h2>
              <p className="text-base text-gray-500 max-w-3xl mx-auto">
                {t.register.advantagesSubtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {advantages.map((adv, idx) => (
                <div key={idx} className="bg-[#f2f5f8] p-8 rounded-[10px] border border-gray-200 hover:bg-white hover:shadow-xl transition-all group">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm mb-6 group-hover:bg-brand-teal transition-all">
                    <div className="group-hover:text-white transition-colors">
                      {adv.icon}
                    </div>
                  </div>
                  <h3 className="text-[16px] font-black text-brand-black mb-3 leading-tight uppercase tracking-tight">{adv.title}</h3>
                  <p className="text-[14px] text-gray-600 leading-relaxed">{adv.desc}</p>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="py-20 -mt-16">
            <div className="bg-white border border-brand-light-gray rounded-xl p-10 shadow-lg">
              <h2 className="text-2xl font-black text-brand-black uppercase tracking-tight text-center mb-10 leading-tight">
                {t.register.finalizeRegistration}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-brand-teal uppercase tracking-widest">{t.register.firstName}</label>
                  <input type="text" defaultValue="Kevin" className="w-full px-4 py-3 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-brand-teal uppercase tracking-widest">{t.register.lastName}</label>
                  <input type="text" defaultValue="Gilbert" className="w-full px-4 py-3 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-brand-teal uppercase tracking-widest">{t.register.email}</label>
                  <input type="email" defaultValue="kevin.gilbert@secodi.fr" className="w-full px-4 py-3 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-brand-teal uppercase tracking-widest">{t.register.phone}</label>
                  <input type="text" defaultValue="02 40 74 69 94" className="w-full px-4 py-3 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-brand-teal uppercase tracking-widest">{t.register.position}</label>
                  <input type="text" defaultValue="Technicien de maintenance" className="w-full px-4 py-3 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-brand-teal uppercase tracking-widest">{t.register.company}</label>
                  <input type="text" defaultValue="SOCIETE ETS FAVA" className="w-full px-4 py-3 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-6">
                <label className="text-[11px] font-bold text-brand-teal uppercase tracking-widest">{t.register.password}</label>
                <input type="password" placeholder={t.register.createPassword} className="w-full px-4 py-3 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>

              <div className="flex flex-col gap-2 mt-6">
                <label className="text-[11px] font-bold text-brand-teal uppercase tracking-widest">{t.register.confirmPassword}</label>
                <input type="password" placeholder={t.register.confirmPasswordPlaceholder} className="w-full px-4 py-3 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>

              <button className="w-full h-14 rounded-full font-black text-[13px] flex items-center justify-center gap-3 transition-all shadow-lg tracking-widest bg-brand-teal text-white hover:bg-brand-blue mt-10">
                {t.register.finalizeButton}
              </button>
            </div>
          </section>
        )}

        {/* Testimonials Section */}
        <section className="py-20 bg-gray-50 -mx-4 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-brand-black mb-4 tracking-tight uppercase">
                {t.register.trustTitle}
              </h2>
            </div>
            <div className="max-w-4xl mx-auto relative">
              <div className="bg-white rounded-[15px] shadow-lg p-10 border border-gray-200 transition-all duration-500 ease-in-out">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-brand-teal rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <User size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-brand-black text-lg mb-1">{testimonials[currentTestimonialIndex].name}</h3>
                    <p className="text-sm text-gray-500 mb-3">{testimonials[currentTestimonialIndex].date}</p>
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonials[currentTestimonialIndex].rating)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed text-[15px]">
                  "{testimonials[currentTestimonialIndex].text}"
                </p>
              </div>

              {/* Indicateurs de pagination */}
              <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentTestimonialIndex(idx)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      idx === currentTestimonialIndex
                        ? 'bg-brand-teal w-8'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`${t.register.viewTestimonial} ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Register;
