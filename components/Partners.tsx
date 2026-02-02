
import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const Partners: React.FC = () => {
  const { t } = useLanguage();

  // Marques partenaires présentes sur le site
  const genericPartners = [
    { id: 1, name: 'Bosch Rexroth', img: '/assets/logo-bosch.png' },
    { id: 2, name: 'Allison Transmission', img: '/assets/logo-transmission.png' },
    { id: 3, name: 'Carraro', img: '/assets/logo-carraro.png' },
    { id: 4, name: 'Hydac', img: '/assets/logo-hydraulique.png' },
    { id: 5, name: 'Donaldson', img: '/assets/logo-donaldson.png' },
  ];

  return (
    <section className="bg-brand-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Gray Frame including the title - Removed rounded corners */}
        <div className="bg-[#f2f5f8] border border-brand-light-gray/50 overflow-hidden">
          {/* Header section inside the gray box */}
          <div className="px-8 pt-8">
            <div className="flex items-center justify-center border-b border-brand-light-gray pb-3 mb-12">
              <h2 className="text-[20px] font-black text-brand-black tracking-tight uppercase">{t.partners.title}</h2>
            </div>
          </div>

          <div className="py-12 text-center">
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14 px-8">
              {genericPartners.map((partner) => (
                <div
                  key={partner.id}
                  className="flex flex-col items-center group cursor-pointer"
                >
                  <div className={`w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-white shadow-md overflow-hidden transition-all duration-300 group-hover:border-brand-teal group-hover:scale-110 mb-4 bg-white flex items-center justify-center ${partner.name === 'Bosch Rexroth' ? 'p-2' : 'p-1'}`}>
                    <img
                      src={partner.img}
                      alt={partner.name}
                      className="max-w-full max-h-full object-contain transition-all"
                    />
                  </div>
                  <span className="text-[10px] font-black text-brand-gray group-hover:text-brand-blue uppercase tracking-widest transition-colors">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>

            <button className="text-[10px] text-gray-400 mt-10 font-bold hover:text-brand-blue transition-colors tracking-[0.2em]">
              {t.partners.viewAll} →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
