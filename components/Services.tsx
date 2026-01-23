
import React from 'react';
import { Plus } from 'lucide-react';

interface ServicesProps {
  onNavigateRepairRequest?: () => void;
  onNavigateProcess?: () => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigateRepairRequest, onNavigateProcess }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Harmonized Header - Removed 'Voir tout' button */}
      <div className="relative flex items-center justify-center border-b border-brand-light-gray pb-3 mb-16">
        <h2 className="text-[20px] font-black text-brand-black tracking-tight uppercase">Nos services</h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:items-stretch">
        {/* Left Image - Now fills height to match right column perfectly */}
        <div className="lg:w-1/2 rounded-[10px] overflow-hidden shadow-xl border border-brand-light-gray/30 flex">
          <img
            src="/assets/hero-services-repair.png"
            alt="Repair Service"
            className="w-full h-full object-cover min-h-[450px]"
          />
        </div>

        {/* Right Content */}
        <div className="lg:w-1/2 flex flex-col justify-center">
          <h3 className="text-3xl font-black text-brand-black mb-6 leading-tight tracking-tight uppercase">
            Des réparations traçables, conformes et garanties.
          </h3>
          <p className="text-brand-gray mb-8 font-medium leading-relaxed">
            Nos ateliers sont certifiés par les plus grands fabricants. Chaque réparation est documentée, testée et livrée avec un rapport de qualité complet pour assurer la pérennité de vos installations.
          </p>
          
          <div className="space-y-6 mb-10">
            {[
              { title: 'Expertise complète', desc: 'Du diagnostic aux bancs de tests hydrauliques de pointe.' },
              { title: 'Délais de traitement rapides', desc: 'Processus optimisés pour limiter l\'immobilisation de vos machines.' },
              { title: 'Livraison & Logistique', desc: 'Envoi et expédition pro pour vos composants réparés.' },
              { title: 'Multi-marques', desc: 'Intervention sur les plus grandes marques du marché.' }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-0.5">
                  {/* Blue rounded square with 5px radius and Plus icon */}
                  <div className="w-8 h-8 rounded-[5px] bg-brand-blue flex items-center justify-center text-white shadow-md">
                    <Plus size={16} strokeWidth={3} />
                  </div>
                </div>
                <div>
                  <h4 className="font-black text-brand-blue text-[13px] uppercase tracking-tight">{item.title}</h4>
                  <p className="text-[12px] text-brand-gray font-medium leading-tight">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={onNavigateRepairRequest}
              className="bg-brand-teal text-white px-8 py-3.5 rounded-[5px] text-[12px] font-black tracking-widest hover:bg-brand-blue transition-all shadow-lg"
            >
              Demander une réparation
            </button>
            <button
              onClick={onNavigateProcess}
              className="border-2 border-brand-teal text-brand-teal px-8 py-3.5 rounded-[5px] text-[12px] font-black tracking-widest hover:bg-brand-teal hover:text-white transition-all"
            >
              Voir notre processus
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
