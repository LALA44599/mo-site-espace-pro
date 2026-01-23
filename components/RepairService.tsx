
import React from 'react';
import { 
  Wrench, 
  Gauge, 
  Zap, 
  Settings, 
  Droplet, 
  RotateCw, 
  Factory, 
  Boxes, 
  UserCog, 
  Play,
  Plus
} from 'lucide-react';

interface RepairServiceProps {
  onNavigateRepairRequest?: () => void;
}

const RepairService: React.FC<RepairServiceProps> = ({ onNavigateRepairRequest }) => {
  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      {/* Hero Section - Aligned with Header Content */}
      <div className="max-w-7xl mx-auto px-4">
        <section className="relative h-[450px] overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0 bg-cover bg-center z-0 scale-105"
            style={{
              backgroundImage: "url('/assets/hero-services.png')",
              filter: 'brightness(0.9)'
            }}
          ></div>
          <div className="relative z-10 w-full max-w-[480px]">
            <div className="bg-white rounded-[10px] shadow-2xl p-10 text-center border border-gray-100/50">
              <h1 className="text-[15px] font-black tracking-[0.5px] uppercase mb-6 text-gray-900 leading-tight">
                FAITES REPARER VOS PRODUITS<br />DES MAINTENANT
              </h1>
              <button 
                onClick={onNavigateRepairRequest}
                className="w-full bg-brand-teal text-white py-3.5 rounded-[5px] font-bold text-[12px] uppercase tracking-widest hover:bg-[#38b19a] transition-all shadow-md"
              >
                Faire une demande de réparation
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Nos chiffres clés */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-12">Nos chiffres clés</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: <Wrench size={24} />, val: '+5000', label: 'Réparations depuis 2007' },
              { icon: <Gauge size={24} />, val: '500 L/min', label: 'Débit en test au banc' },
              { icon: <Zap size={24} />, val: '400 bar', label: 'Pression maximale' }
            ].map((kpi, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 bg-white border border-gray-100 rounded-[10px] shadow-sm relative overflow-hidden group">
                <div className="absolute left-0 top-1/4 bottom-1/4 w-[2px] bg-brand-teal opacity-60"></div>
                <div className="absolute right-0 top-1/4 bottom-1/4 w-[2px] bg-brand-teal opacity-60"></div>
                
                <div className="w-14 h-14 rounded-full bg-brand-teal text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  {kpi.icon}
                </div>
                <strong className="block text-3xl font-black text-brand-blue mb-2">{kpi.val}</strong>
                <span className="block text-[13px] text-gray-500 font-medium">{kpi.label}</span>
              </div>
            ))}
          </div>

          <div className="text-center max-w-5xl mx-auto px-4">
            <h3 className="text-lg font-bold text-gray-900 mb-6 uppercase tracking-tight">
              Expert en réparation hydraulique de pompes et moteurs pour machines off-road
            </h3>
            <p className="text-[13px] text-gray-500 leading-relaxed space-y-4">
              <span className="block mb-4">
                Spécialistes de la réparation hydraulique de pompes, moteurs hydrauliques et transmissions hydrostatiques pour machines off-road, nous accompagnons les professionnels du BTP, de l'agricole, de la manutention et des engins industriels depuis près de 10 ans.
              </span>
              <span className="block">
                Plus de 5000 composants hydrauliques ont déjà été pris en charge et remis en état dans nos ateliers : pompes hydrauliques, moteurs hydrauliques, systèmes hydrostatiques et composants haute pression. Chaque intervention est réalisée à partir de pièces d'Origine, garantissant fiabilité, performance et longévité de vos équipements off-road.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Nos domaines de réparations - Light Gray Background */}
      <section className="py-16 bg-[#f8fafc] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-12 uppercase tracking-wide">Nos domaines de réparations</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { img: '/assets/ponts-reducteurs.png', title: 'Ponts et réducteurs', desc: 'Réparation complète de tous les réducteurs industriels et mobiles (Kloutchki et oreilles).', bgColor: 'bg-brand-teal' },
              { img: '/assets/boite-vitesses.png', title: 'Boîtes de vitesses', desc: 'Intervention sur toutes marques manuelles et powershift.', bgColor: 'bg-brand-teal' },
              { img: '/assets/pompe-hydraulique.png', title: 'Pompes et moteurs hydrauliques', desc: 'Nous réparons tous types à pistons, à engrenages et rotatifs.', bgColor: 'bg-brand-teal' },
              { img: '/assets/transmission-hydrostatique.png', title: 'Transmissions hydrostatiques', desc: 'Diagnostic, réparation d\'éléments diesels et convertis.', bgColor: 'bg-brand-teal' }
            ].map((domain, i) => (
              <article key={i} className="bg-white border border-gray-200 rounded-[10px] p-8 text-center shadow-sm hover:shadow-lg transition-all flex flex-col items-center">
                <div className={`w-20 h-20 rounded-full overflow-hidden mb-6 border-4 border-gray-50 shadow-inner flex items-center justify-center ${domain.bgColor}`}>
                  <img src={domain.img} alt={domain.title} className="max-w-[80%] max-h-[80%] object-contain" />
                </div>
                <h3 className="text-[14px] font-black text-brand-blue uppercase mb-4 min-h-[40px] flex items-center">{domain.title}</h3>
                <p className="text-[11px] text-gray-500 leading-relaxed">{domain.desc}</p>
              </article>
            ))}
          </div>

          {/* Marques partenaires & certifications - Adjusted width to match the grid above */}
          <div className="bg-white border border-gray-200 rounded-[10px] p-10 shadow-sm w-full mb-6">
            <h4 className="text-[14px] font-bold text-center mb-8 uppercase tracking-widest text-gray-900">Marques partenaires & certifications</h4>
            <div className="flex flex-wrap justify-center items-center gap-8">
              {['Rexroth', 'Carraro', 'Danfoss', 'ZF', 'Linde', 'Spicer'].map((brand) => (
                <div key={brand} className="flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full border-[4px] border-brand-blue bg-white flex items-center justify-center text-center shadow-md transition-transform hover:scale-105 relative">
                    {/* SVG for curved text */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 120">
                      <defs>
                        <path
                          id={`circle-${brand}`}
                          d="M 60,60 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                        />
                      </defs>
                      <text fill="#00529B" fontSize="10" fontWeight="900" letterSpacing="2">
                        <textPath href={`#circle-${brand}`} startOffset="50%" textAnchor="middle">
                          RÉPARATEUR AGRÉÉ • RÉPARATEUR AGRÉÉ
                        </textPath>
                      </text>
                    </svg>
                    {/* Center brand name */}
                    <span className="text-[13px] font-black text-brand-blue uppercase z-10 relative">{brand}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Marques traitées - Adjusted width to match the grid above */}
          <div className="w-full p-8 bg-white border border-gray-200 rounded-[10px] text-center shadow-sm">
            <h4 className="text-[14px] font-bold mb-4 uppercase text-gray-900 tracking-widest">Marques traitées</h4>
            <p className="text-[12px] text-gray-500 font-medium">
              Carraro, Dana, ZF, Poclain, Bosch Rexroth, Danfoss, Parker/Voleo, Sauer, Linde, Eaton, etc.
            </p>
          </div>
        </div>
      </section>

      {/* Nos moyens techniques */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-16 uppercase tracking-widest">Nos moyens techniques</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-12">
            <div className="rounded-[10px] border border-gray-100 overflow-hidden shadow-xl">
              <img
                src="/assets/atelier-hydraulique.png"
                alt="Hydraulic Workshop"
                className="w-full h-[320px] object-cover"
              />
            </div>

            <div className="space-y-6">
              {[
                { title: 'Atelier dédié', desc: 'Un espace entièrement spécialisé pour la réparation des pompes, moteurs et transmissions hydrauliques.' },
                { title: 'Banc de test systématique', desc: 'Chaque équipement réparé est contrôlé sur banc d\'essai pour garantir une conformité totale aux préconisations constructeurs.' },
                { title: 'Stock de pièces disponible', desc: 'Un stock important de composants pour limiter les délais et assurer une continuité de service rapide.' },
                { title: 'Techniciens spécialisés', desc: 'Une équipe de six techniciens qualifiés, formés par nos marques partenaires.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <div className="w-8 h-8 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal shrink-0 mt-0.5 shadow-sm">
                    <Plus size={18} strokeWidth={3} />
                  </div>
                  <div>
                    <h5 className="text-[14px] font-black text-gray-900 uppercase mb-1">{item.title}</h5>
                    <p className="text-[12px] text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-5xl mx-auto">
            <p className="text-[12px] text-gray-500 leading-relaxed text-center px-6">
              Notre équipe de 6 techniciens hydrauliques qualifiés et formés en continu assure une prise en charge complète, de l'expertise technique à la remise en service. Tous les composants réparés subissent des tests de performance rigoureux grâce à notre banc d'essai hydraulique, et sont garantis 6 mois.
            </p>
          </div>
        </div>
      </section>

      {/* Video Section - Gray Card */}
      <section className="py-20 bg-[#f8fafc] border-t border-gray-100 pb-32">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-16 uppercase tracking-tight">Suivez le démontage et le remontage d’une pompe en vidéo</h2>
          
          <div className="bg-white border border-gray-200 rounded-[10px] p-10 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
            <div className="md:col-span-7">
              <p className="text-[12px] text-gray-500 leading-relaxed text-justify">
                Le processus de rénovation commence par un diagnostic complet afin d’identifier les pièces défectueuses ou usées. La pompe est ensuite démontée avec soin, chaque composant étant inspecté individuellement. Les pièces usées ou endommagées sont remplacées par des composants d'origine. Un nettoyage complet est réalisé pour éliminer toute trace de contamination, garantissant ainsi le bon fonctionnement du système hydraulique après remontage.
              </p>
            </div>
            <div className="md:col-span-5 relative rounded-[10px] overflow-hidden border border-gray-200 shadow-xl aspect-video bg-black">
              <video
                className="w-full h-full object-cover"
                controls
              >
                <source src="/assets/videos/pompe-reparation.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RepairService;
