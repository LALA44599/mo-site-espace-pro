
import React, { useState } from 'react';
import { Mail, Phone, Send, Heart, BadgeCheck } from 'lucide-react';

interface BrandsProps {
  onBrandClick?: (brandName: string) => void;
}

const Brands: React.FC<BrandsProps> = ({ onBrandClick }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const categories = [
    {
      title: 'Transmission',
      brands: [
        { name: 'Carraro', logo: '/assets/logo-carraro.png', count: 42 },
        { name: 'Allison', logo: '/assets/logo-transmission.png', count: 92 },
      ]
    },
    {
      title: 'Hydraulique',
      brands: [
        { name: 'Bosch', logo: '/assets/logo-bosch.png', count: 42 },
        { name: 'Hydac', logo: '/assets/logo-hydraulique.png', count: 56 },
        { name: 'Donaldson', logo: '/assets/logo-donaldson.png', count: 78 },
      ]
    }
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    alert('Votre message a été envoyé avec succès ! ✅');
  };

  return (
    <div className="bg-white min-h-screen pb-20 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero Section - BOXED */}
        <div className="relative h-[450px] flex flex-col justify-center items-center text-center text-white overflow-hidden shadow-xl">
          <div 
            className="absolute inset-0 bg-cover bg-center z-0" 
            style={{ 
              backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1600')"
            }}
          />
          <div className="relative z-10 px-8">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight drop-shadow-2xl">
              Nos marques & partenaires
            </h1>
            <p className="text-xl font-medium opacity-100 leading-relaxed drop-shadow-lg">
              Accédez facilement à tous les produits vendus par marque.
            </p>
          </div>
        </div>

        <div className="py-16">
          <h2 className="text-3xl font-extrabold text-black mb-6">Recherche par marque</h2>
          <p className="text-base text-gray-500 max-w-4xl mb-16">
            Nous savons que la qualité d'origine est primordiale pour le bon fonctionnement des machines. Secodi entretient des partenariats annuels avec des marques reconnues, gages de qualité.
          </p>

          {categories.map((cat, idx) => (
            <div key={idx} className="mb-20">
              <h3 className="text-xl font-black text-brand-blue uppercase tracking-tighter mb-8 flex items-center gap-4">
                {cat.title}
                <div className="flex-1 h-[1px] bg-gray-100"></div>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {cat.brands.map((brand, bIdx) => (
                  <div 
                    key={bIdx} 
                    onClick={() => onBrandClick?.(brand.name)}
                    className="bg-[#f2f5f8] border border-gray-100 rounded-[10px] p-10 flex flex-col items-center justify-center text-center transition-all hover:bg-white hover:shadow-2xl hover:-translate-y-1 cursor-pointer group"
                  >
                    <div className="h-20 mb-8 w-full px-4">
                      <img src={brand.logo} alt={brand.name} className="max-h-full max-w-full object-contain mx-auto transition-transform group-hover:scale-110" />
                    </div>
                    <button className="w-full py-3 bg-brand-teal text-white rounded-[5px] text-[11px] font-black tracking-widest">
                      {brand.count} produits
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form Section - BOXED */}
        <div className="bg-brand-blue rounded-[15px] overflow-hidden shadow-2xl flex flex-col lg:flex-row mb-24">
          <div className="lg:w-2/5 relative min-h-[400px]">
             <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200" alt="Advisor" className="absolute inset-0 w-full h-full object-cover" />
             <div className="absolute inset-0 bg-brand-blue/60" />
             <div className="absolute inset-0 flex flex-col justify-end p-10 text-white">
                <h3 className="text-2xl font-black mb-4 uppercase">Support Technique</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm font-bold bg-white/10 p-3 rounded-lg backdrop-blur-md border border-white/10">
                    <Phone size={18} className="text-brand-teal" /> 02.40.95.13.13
                  </div>
                  <div className="flex items-center gap-3 text-sm font-bold bg-white/10 p-3 rounded-lg backdrop-blur-md border border-white/10">
                    <Mail size={18} className="text-brand-teal" /> <a href="mailto:contact.ht@secodi.fr" className="hover:underline">contact.ht@secodi.fr</a>
                  </div>
                </div>
             </div>
          </div>

          <div className="lg:w-3/5 p-10 md:p-16 text-white">
            <h2 className="text-3xl font-black mb-10 uppercase">Nous contacter</h2>
            <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input required type="text" placeholder="Nom Complet" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-sm" />
              <input required type="text" placeholder="Société" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-sm" />
              <textarea required placeholder="Votre message technique..." className="w-full col-span-2 px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-sm min-h-[120px]" />
              <button type="submit" className="col-span-2 bg-brand-teal text-white py-4 rounded-lg font-black tracking-widest shadow-xl">Envoyer ma demande</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Brands;
