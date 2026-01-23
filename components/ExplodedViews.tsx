
import React, { useState } from 'react';
import { Search, ChevronRight, Info, MapPin, ArrowRight, Settings, Zap, History, ClipboardList, Wrench } from 'lucide-react';

const ExplodedViews: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'CARRARO' | 'DANA SPICER' | 'ZF AFTERMARKET'>('CARRARO');

  const gravures = [
    { id: '#1', title: 'MOYEU DE ROUE', img: 'https://picsum.photos/seed/hub1/400/400' },
    { id: '#2', title: 'CORPS TRAVERSE CENTRALE', img: 'https://picsum.photos/seed/bridge1/400/400' },
    { id: '#3', title: 'CARTER TOUILLON', img: 'https://picsum.photos/seed/carter1/400/400' },
    { id: '#4', title: 'SUPPORT DIFFÉRENTIEL', img: 'https://picsum.photos/seed/diff1/400/400' },
  ];

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      {/* Hero Section - Alignée sur la largeur du Header */}
      <div className="max-w-7xl mx-auto px-4">
        <section className="relative w-full h-[450px] overflow-hidden shadow-xl">
          {/* Background Image (Non contractuelle) */}
          <div 
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1581092325277-e27520d6f22e?auto=format&fit=crop&q=80&w=1600')",
              filter: 'brightness(0.4) contrast(1.1)'
            }}
          />
          <div className="absolute inset-0 bg-brand-blue/40 mix-blend-multiply" />
          
          <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 text-white">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] mb-6 text-brand-teal">
              <span>Support Technique</span>
              <div className="w-1 h-1 rounded-full bg-brand-teal" />
              <span>Vues Éclatées</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight leading-tight max-w-3xl">
              Accédez à vos <span className="text-brand-teal">Vues Éclatées Techniques</span>
            </h1>
            <p className="text-base md:text-lg opacity-90 leading-relaxed font-medium mb-10 max-w-2xl">
              Le portail officiel pour l'identification et la commande de pièces d'origine Carraro, Dana Spicer et ZF. Accédez aux documents certifiés constructeurs.
            </p>
            
            <div className="flex flex-wrap gap-4">
              {['ZF', 'Carraro', 'Dana Spicer'].map((brand) => (
                <button 
                  key={brand}
                  className="bg-white/10 hover:bg-white/20 px-8 py-3 rounded-full border border-white/20 text-[11px] font-black uppercase tracking-widest transition-all backdrop-blur-md"
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Floating Search Bar */}
      <div className="max-w-7xl mx-auto px-4 -mt-16 mb-24 relative z-20">
        <div className="bg-white rounded-[10px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] p-8 md:p-12 border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6">
              <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">NUMÉRO DE PIÈCE OU RÉFÉRENCE</label>
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-blue" size={22} />
                <input 
                  type="text" 
                  placeholder="Ex: 149362, 212.18.021..."
                  className="w-full h-16 bg-gray-50 border border-gray-200 rounded-[8px] pl-14 pr-6 text-sm font-bold outline-none focus:border-brand-teal focus:ring-4 focus:ring-brand-teal/5 transition-all placeholder:text-gray-300"
                />
              </div>
            </div>
            <div className="lg:col-span-3">
              <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">CONSTRUCTEUR</label>
              <div className="relative">
                <select className="w-full h-16 bg-gray-50 border border-gray-200 rounded-[8px] px-5 text-sm font-bold outline-none focus:border-brand-teal transition-all appearance-none cursor-pointer text-gray-700">
                  <option>Toutes les marques</option>
                  <option>Carraro</option>
                  <option>Dana Spicer</option>
                  <option>ZF</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <ChevronRight size={18} className="rotate-90" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <button className="w-full h-16 bg-brand-blue text-white rounded-[8px] font-black tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-brand-teal transition-all shadow-xl active:scale-95 group">
                RECHERCHER
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Identification Section */}
      <section className="max-w-7xl mx-auto px-4 mb-24">
        <div className="flex items-center gap-4 mb-16">
          <div className="w-2 h-10 bg-brand-blue rounded-full" />
          <h2 className="text-3xl font-black text-brand-black uppercase tracking-tight">OÙ TROUVER LA RÉFÉRENCE PRODUIT ?</h2>
        </div>

        {/* Identification Plates Card */}
        <div className="bg-white border border-gray-100 rounded-[15px] shadow-sm mb-16 overflow-hidden">
          <div className="p-10 border-b border-gray-50 flex items-center gap-4 bg-gray-50/30">
            <div className="w-12 h-12 rounded-lg bg-brand-blue/5 flex items-center justify-center text-brand-blue">
              <ClipboardList size={24} />
            </div>
            <h3 className="text-lg font-black text-brand-black uppercase tracking-tight">Guide des Plaques d'Identification par Marque</h3>
          </div>
          
          <div className="p-10">
            <div className="flex gap-10 border-b border-gray-100 mb-12 overflow-x-auto no-scrollbar">
              {['CARRARO', 'DANA SPICER', 'ZF AFTERMARKET'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`pb-5 text-[12px] font-black uppercase tracking-[0.15em] transition-all relative whitespace-nowrap ${activeTab === tab ? 'text-brand-blue' : 'text-gray-300 hover:text-brand-blue'}`}
                >
                  {tab}
                  {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-[3px] bg-brand-blue rounded-t-full" />}
                </button>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/2 relative bg-gray-50 rounded-[12px] p-12 flex items-center justify-center border border-gray-100 shadow-inner group">
                <div className="w-full aspect-[4/3] bg-white border border-gray-300 rounded-lg shadow-sm overflow-hidden flex items-center justify-center relative p-10">
                   <div className="w-full h-full border-2 border-dashed border-gray-200 rounded flex flex-col items-center justify-center text-center p-6">
                      <span className="text-[10px] font-black text-gray-300 uppercase mb-3 tracking-widest">IT ECHNICAL IDENTIFICATION</span>
                      <div className="text-4xl font-black text-gray-900 mb-3 uppercase tracking-[0.2em] flex items-center gap-6">
                        SATE
                        <div className="w-8 h-8 rounded-full bg-brand-blue text-white text-[12px] flex items-center justify-center shadow-lg ring-4 ring-brand-blue/10 animate-pulse font-black">1</div>
                      </div>
                      <div className="text-4xl font-black text-gray-900 mb-5 uppercase tracking-[0.2em] flex items-center gap-6">
                        ARTE
                        <div className="w-8 h-8 rounded-full bg-brand-blue text-white text-[12px] flex items-center justify-center shadow-lg ring-4 ring-brand-blue/10 animate-pulse font-black">2</div>
                      </div>
                      <span className="text-[14px] font-bold text-gray-400 tracking-tighter uppercase">Original Equipment Part</span>
                   </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-brand-teal/30" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-brand-teal/30" />
              </div>
              
              <div className="lg:w-1/2 space-y-8">
                <div className="bg-[#fbfdff] border border-brand-blue/10 p-8 rounded-xl flex gap-8 items-start shadow-sm hover:border-brand-teal/20 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center font-black shrink-0 text-lg shadow-sm">1</div>
                  <div>
                    <h4 className="text-[15px] font-black text-brand-black uppercase mb-2 tracking-tight">Référence Produit (Type)</h4>
                    <p className="text-[13px] text-brand-gray leading-relaxed font-medium">Composée de 6 chiffres (ex: 149362). C'est l'élément principal indispensable pour identifier la vue éclatée exacte dans nos bases constructeurs.</p>
                  </div>
                </div>
                <div className="bg-[#fbfdff] border border-brand-blue/10 p-8 rounded-xl flex gap-8 items-start shadow-sm hover:border-brand-teal/20 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center font-black shrink-0 text-lg shadow-sm">2</div>
                  <div>
                    <h4 className="text-[15px] font-black text-brand-black uppercase mb-2 tracking-tight">Numéro de Série</h4>
                    <p className="text-[13px] text-brand-gray leading-relaxed font-medium">Permet de définir avec précision la date de fabrication et d'appliquer les correctifs techniques éventuels pour une pièce 100% conforme.</p>
                  </div>
                </div>
                <div className="bg-brand-blue text-white p-8 rounded-xl flex gap-8 items-center shadow-xl border border-white/10">
                  <div className="shrink-0 w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-brand-teal border border-white/20"><MapPin size={28} /></div>
                  <p className="text-[13px] font-bold leading-relaxed">
                    <span className="text-brand-teal uppercase font-black block mb-1 tracking-widest text-[11px]">Emplacement habituel :</span>
                    Généralement rivée sur le corps central du pont ou sur le carter principal de la boite de vitesses.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Alternative Identification Card */}
        <div className="bg-white border border-gray-100 rounded-[15px] shadow-sm overflow-hidden mb-24">
          <div className="p-10 border-b border-gray-50 flex flex-col md:flex-row md:items-center gap-6 bg-gray-50/30">
            <div className="w-12 h-12 rounded-lg bg-brand-teal/5 flex items-center justify-center text-brand-teal">
              <Wrench size={24} />
            </div>
            <div>
              <h3 className="text-lg font-black text-brand-black uppercase tracking-tight">Guide d’identification alternatif (Gravures)</h3>
              <p className="text-[11px] text-gray-400 font-bold mt-1 uppercase tracking-widest">En cas de plaque absente, recherchez les marquages fonderie</p>
            </div>
          </div>
          
          <div className="p-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
              {gravures.map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  <div className="aspect-square bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden mb-6 relative p-10 flex items-center justify-center hover:border-brand-teal/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="absolute top-4 right-4 w-9 h-9 bg-brand-blue text-white rounded-full flex items-center justify-center text-[12px] font-black z-10 shadow-lg ring-4 ring-white/50">{item.id}</div>
                    <img src={item.img} alt={item.title} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-700 mix-blend-multiply opacity-70" />
                  </div>
                  <p className="text-[11px] font-black text-center text-gray-400 uppercase tracking-[0.2em] group-hover:text-brand-blue transition-colors">{item.title}</p>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-100 p-8 rounded-xl flex gap-6 items-center shadow-sm">
              <div className="shrink-0 w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600"><Info size={28} /></div>
              <p className="text-[12px] text-amber-900 font-bold leading-relaxed">
                <span className="uppercase block mb-1">Nota :</span>
                Ces marquages gravés dans la masse permettent à nos experts de remonter à la source de fabrication dans nos archives techniques historiques, garantissant une identification sans erreur.
              </p>
            </div>
          </div>
        </div>

        {/* Consultations Récentes Section */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-2 h-10 bg-brand-blue rounded-full" />
          <h2 className="text-3xl font-black text-brand-black uppercase tracking-tight">CONSULTATIONS RÉCENTES</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-20">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-10 shadow-sm flex flex-col gap-8 animate-pulse">
              <div className="aspect-[4/3] bg-gray-50 rounded-xl border border-gray-100" />
              <div className="space-y-4">
                <div className="h-4 w-3/4 bg-gray-100 rounded-full" />
                <div className="h-3 w-1/2 bg-gray-50 rounded-full" />
              </div>
              <div className="mt-auto flex justify-between items-center pt-6 border-t border-gray-50">
                <div className="h-10 w-32 bg-gray-100 rounded-lg" />
                <div className="h-12 w-12 bg-gray-50 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ExplodedViews;
