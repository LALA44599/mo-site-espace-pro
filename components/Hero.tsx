
import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroProps {
  onNavigateCatalog?: () => void;
  onNavigateRegister?: () => void;
  isLoggedIn?: boolean;
}

const Hero: React.FC<HeroProps> = ({ onNavigateCatalog, onNavigateRegister, isLoggedIn = false }) => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Bannières disponibles (la bannière "Créer un compte" n'est visible que si non connecté)
  const slides = [
    {
      id: 1,
      type: 'expertise',
      bgColor: 'bg-[#f6f8fb]',
      title: t.hero.slide1Title,
      description: t.hero.slide1Desc,
      buttonText: t.hero.slide1Button,
      buttonAction: onNavigateCatalog,
      image: "/assets/hero-main.png",
      imageFallback: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      type: 'promo',
      bgColor: 'bg-gradient-to-r from-brand-teal to-brand-blue',
      title: t.hero.slide2Title,
      description: t.hero.slide2Desc,
      buttonText: t.hero.slide2Button,
      buttonAction: onNavigateCatalog,
      image: "/assets/hero-promo-image.png",
      badge: "-5%",
      textColor: 'text-white'
    },
    {
      id: 3,
      type: 'register',
      bgColor: 'bg-gradient-to-r from-brand-blue to-indigo-600',
      title: t.hero.slide3Title,
      description: t.hero.slide3Desc,
      buttonText: t.hero.slide3Button,
      buttonAction: onNavigateRegister,
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800",
      textColor: 'text-white',
      showOnlyWhenLoggedOut: true
    }
  ];

  // Filtrer les slides en fonction du statut de connexion
  const availableSlides = slides.filter(slide =>
    !slide.showOnlyWhenLoggedOut || !isLoggedIn
  );

  // Changement automatique toutes les 5 secondes
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % availableSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [availableSlides.length]);

  const currentSlideData = availableSlides[currentSlide];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-brand-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:items-stretch">

        {/* Main Hero Banner (2/3) - Carousel */}
        <div className={`lg:col-span-8 ${currentSlideData.bgColor} rounded-[10px] p-12 relative overflow-hidden flex flex-col justify-center min-h-[520px] transition-all duration-500`}>
          <div className="relative z-10 max-w-lg">
            {currentSlideData.badge && (
              <div className="absolute -top-6 right-0 bg-brand-red text-white text-2xl font-black px-6 py-3 rounded-lg shadow-xl">
                {currentSlideData.badge}
              </div>
            )}
            <h1 className={`text-[28px] md:text-[32px] font-black ${currentSlideData.textColor || 'text-brand-black'} leading-tight mb-6 tracking-tight`}>
              {currentSlideData.title}
            </h1>
            <p className={`${currentSlideData.textColor ? 'text-white/90' : 'text-brand-gray'} text-[15px] leading-relaxed mb-10 max-w-sm font-medium`}>
              {currentSlideData.description}
            </p>
            <button
              onClick={currentSlideData.buttonAction}
              className="bg-brand-teal text-brand-white px-10 py-4 rounded-[5px] font-bold text-[13px] shadow-lg hover:bg-brand-blue transition-all inline-flex items-center justify-center gap-2 w-fit tracking-wider"
            >
              {currentSlideData.buttonText} <ArrowRight size={16} />
            </button>
          </div>

          {/* Main Visual */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[55%] pointer-events-none opacity-95">
            <img
              src={currentSlideData.image}
              alt={currentSlideData.title}
              className="w-full h-auto object-contain"
              width="440"
              height="400"
              loading="eager"
              onError={(e) => {
                if (currentSlideData.imageFallback) {
                  e.currentTarget.src = currentSlideData.imageFallback;
                }
              }}
            />
          </div>

          {/* Slider Dots */}
          <div className="absolute bottom-10 left-12 flex space-x-2" role="tablist" aria-label="Navigation du carrousel">
            {availableSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Diapositive ${index + 1}`}
                aria-selected={currentSlide === index}
                role="tab"
                className={`h-3 rounded-full transition-all ${currentSlide === index
                  ? 'bg-brand-black w-8'
                  : 'w-3 bg-brand-gray-50 hover:bg-brand-gray'
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Side Promo Cards (1/3) - Light Blue */}
        <div className="lg:col-span-4 flex flex-col gap-6">

          {/* Promo Card 1: DANA */}
          <div className="bg-[#8eb2d1] rounded-[10px] p-10 flex-1 relative overflow-hidden flex flex-col justify-center cursor-pointer group" onClick={onNavigateCatalog}>
            <div className="absolute top-4 right-4 bg-brand-blue text-brand-white text-[10px] font-black px-3 py-1 rounded">5% Off</div>
            <div className="relative z-10">
              <span className="text-[10px] font-black text-brand-black tracking-[0.2em] uppercase block mb-2">{t.hero.webExclusive}</span>
              <h2 className="text-[20px] font-black text-brand-blue mb-8 leading-tight">{t.hero.onPumps}<br />DANA</h2>
              <button className="bg-brand-teal text-brand-white px-10 py-4 rounded-[5px] text-[13px] font-bold inline-flex items-center justify-center gap-2 group-hover:bg-brand-blue transition-colors shadow-lg tracking-wider">
                {t.hero.order} <ArrowRight size={16} />
              </button>
            </div>
            <img src="/assets/dana-promo.png" className="absolute right-[-20px] bottom-[-10px] w-[55%] object-contain" alt="Pompes DANA" width="200" height="180" loading="lazy" />
          </div>

          {/* Promo Card 2: Pumps */}
          <div className="bg-[#8eb2d1] rounded-[10px] p-10 flex-1 relative overflow-hidden flex flex-col justify-center cursor-pointer group" onClick={onNavigateCatalog}>
            <div className="absolute top-4 right-4 bg-brand-blue text-brand-white text-[10px] font-black px-3 py-1 rounded">5% Off</div>

            {/* Logo Bosch Rexroth - Top center, smaller */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-20 flex items-center justify-center z-20">
              <img src="/assets/logo-bosch-rexroth.png" className="w-full h-full object-contain" alt="Bosch Rexroth" width="80" height="80" loading="lazy" />
            </div>

            <div className="relative z-10">
              <span className="text-[10px] font-black text-brand-black tracking-[0.2em] uppercase block mb-2">{t.hero.webExclusive}</span>
              <h2 className="text-[20px] font-black text-brand-blue mb-8 leading-tight">{t.hero.onPumps}<br />{t.hero.hydraulic}</h2>
              <button className="bg-brand-teal text-brand-white px-10 py-4 rounded-[5px] text-[13px] font-bold inline-flex items-center justify-center gap-2 group-hover:bg-brand-blue transition-colors shadow-lg tracking-wider">
                {t.hero.order} <ArrowRight size={16} />
              </button>
            </div>

            {/* Pump image - Bottom right */}
            <img src="/assets/pompe-hydraulique-promo.png" className="absolute right-2 bottom-2 w-[38%] object-contain" alt="Pompe hydraulique" width="150" height="150" loading="lazy" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
