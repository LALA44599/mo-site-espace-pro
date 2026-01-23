
import React from 'react';
import { Truck, Clock, ShieldCheck, Globe, MapPin, Package, CheckCircle2, ChevronRight, AlertCircle, Phone } from 'lucide-react';

const ShippingInfo: React.FC = () => {
  return (
    <div className="bg-[#f6f8fb] min-h-screen pb-24 animate-in fade-in duration-500">
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <section className="relative w-full h-[350px] flex items-center overflow-hidden rounded-[15px] shadow-2xl mt-4">
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ 
              backgroundImage: "linear-gradient(rgba(0,82,155,0.8), rgba(0,82,155,0.6)), url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1600')" 
            }}
          />
          <div className="relative z-10 px-12 text-white">
            <span className="text-brand-teal font-black text-[12px] uppercase tracking-[0.4em] mb-4 block">Services Logistiques</span>
            <h1 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tight leading-tight">
              Une logistique réactive<br />pour limiter vos temps d'arrêt
            </h1>
            <p className="text-lg opacity-90 max-w-2xl font-medium leading-relaxed">
              Expédition quotidienne depuis notre plateforme logistique de Loire-Atlantique vers toute l'Europe.
            </p>
          </div>
        </section>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: <Clock className="text-brand-teal" size={28} />, title: "24/48H Express", desc: "Pour toute commande d'articles en stock passée avant 15h, expédition le jour même." },
            { icon: <ShieldCheck className="text-brand-teal" size={28} />, title: "Emballage Sécurisé", desc: "Composants lourds et fragiles protégés par des conditionnements spécifiques industriels." },
            { icon: <Globe className="text-brand-teal" size={28} />, title: "Europe & Monde", desc: "Gestion des formalités douanières et expéditions internationales via nos partenaires certifiés." }
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-inner">
                {item.icon}
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-4 uppercase tracking-tight">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-20">
          <div className="bg-white border border-gray-200 rounded-3xl p-12 shadow-sm">
            <h2 className="text-2xl font-black text-gray-900 mb-8 uppercase border-b border-gray-100 pb-4">Nos Partenaires Transport</h2>
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center shrink-0 border border-gray-100 font-black text-brand-blue">TNT</div>
                <div>
                  <h4 className="font-bold text-gray-900 uppercase text-sm mb-1">Livraison Express 24H</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">Solution standard pour vos colis jusqu'à 30kg. Livraison le lendemain avant 13h sur toute la France métropolitaine.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center shrink-0 border border-gray-100 font-black text-brand-blue">DHL</div>
                <div>
                  <h4 className="font-bold text-gray-900 uppercase text-sm mb-1">International & Spécifique</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">Service premium pour vos envois hors France et livraisons urgentes par coursier.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center shrink-0 border border-gray-100 font-black text-brand-blue">K+N</div>
                <div>
                  <h4 className="font-bold text-gray-900 uppercase text-sm mb-1">Affrètement Lourd</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">Pour l'expédition de moteurs complets et pompes gros débit sur palettes sécurisées.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-brand-blue text-white rounded-3xl p-12 shadow-2xl flex flex-col justify-between relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal opacity-10 rounded-full blur-2xl -mr-16 -mt-16" />
             <div>
                <h2 className="text-2xl font-black mb-8 uppercase border-b border-white/10 pb-4">Frais de Livraison</h2>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-bold uppercase tracking-widest text-brand-teal">Forfait Fixe Express</span>
                    <span className="text-3xl font-black">14,99 € HT</span>
                  </div>
                  <p className="text-xs opacity-70 leading-relaxed">
                    Ce tarif inclut la préparation prioritaire, l'emballage industriel et l'expédition en service Express 24/48h. Offre valable pour la France Métropolitaine.
                  </p>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                  <AlertCircle className="text-brand-teal shrink-0" size={20} />
                  <p className="text-[11px] opacity-70">Pour les commandes de pièces exceptionnellement lourdes (moteurs), un devis de transport spécifique pourra être calculé.</p>
                </div>
             </div>
             <button className="mt-10 w-full py-4 bg-brand-teal text-white rounded-lg font-black text-sm tracking-widest hover:bg-white hover:text-brand-blue transition-all shadow-xl">
                Suivre ma commande en temps réel
             </button>
          </div>
        </div>

        {/* Tracking Flow */}
        <div className="bg-white border border-gray-200 rounded-3xl p-12 shadow-sm">
          <h2 className="text-2xl font-black text-gray-900 mb-12 text-center uppercase">Votre colis étape par étape</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Package />, title: "Préparation", desc: "Picking et contrôle qualité dans notre entrepôt." },
              { icon: <CheckCircle2 />, title: "Validation", desc: "Édition des documents de traçabilité." },
              { icon: <Truck />, title: "En Transit", desc: "Prise en charge par le transporteur sélectionné." },
              { icon: <MapPin />, title: "Livré", desc: "Remise en main propre contre signature." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center relative group">
                <div className="w-16 h-16 rounded-full bg-gray-50 border border-gray-200 text-brand-blue flex items-center justify-center mb-6 z-10 group-hover:bg-brand-blue group-hover:text-white transition-all shadow-sm">
                  {step.icon}
                </div>
                <h4 className="font-bold text-gray-900 uppercase text-sm mb-2">{step.title}</h4>
                <p className="text-[11px] text-gray-500 font-medium px-4">{step.desc}</p>
                {i < 3 && <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-[2px] bg-gray-100" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingInfo;
