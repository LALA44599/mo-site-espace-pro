
import React from 'react';
import {
  ChevronRight,
  Wrench,
  Settings,
  Layers,
  Lock,
  ArrowRight,
  Info,
  Clock,
  ShieldCheck,
  FileText
} from 'lucide-react';

interface SupportsOverviewProps {
  isLoggedIn: boolean;
  onNavigateHome?: () => void;
  onNavigatePump: () => void;
  onNavigateRepair: () => void;
  onNavigateCylinderRepair: () => void;
  onNavigateExploded: () => void;
  onLoginClick: () => void;
}

const SupportsOverview: React.FC<SupportsOverviewProps> = ({
  isLoggedIn,
  onNavigateHome,
  onNavigatePump,
  onNavigateRepair,
  onNavigateCylinderRepair,
  onNavigateExploded,
  onLoginClick
}) => {
  return (
    <div className="bg-[#f6f8fb] min-h-screen pb-24 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Breadcrumb - Fil d'Ariane */}
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex items-center gap-2 text-[12px]">
            <li>
              <button
                onClick={onNavigateHome}
                className="text-gray-500 hover:text-brand-blue transition-colors font-medium flex items-center gap-1.5 group"
              >
                <span>Accueil</span>
              </button>
            </li>
            <li>
              <ChevronRight size={14} className="text-gray-300" />
            </li>
            <li>
              <span className="font-black text-brand-blue uppercase tracking-tight">Nos Supports</span>
            </li>
          </ol>
        </nav>

        <div className="mb-16">
          <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tight mb-4">Supports Techniques</h1>
          <p className="text-lg text-gray-500 max-w-3xl font-medium">
            Accédez à nos outils d'identification, nos demandes de prise en charge et notre documentation technique certifiée.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {/* Support 1: Pump */}
          <div className="bg-white border border-gray-200 rounded-[15px] p-10 shadow-sm hover:shadow-xl transition-all group flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-8 group-hover:scale-110 transition-transform">
              <Wrench size={28} />
            </div>
            <h3 className="text-xl font-black text-gray-900 uppercase mb-4">Définir ma pompe</h3>
            <p className="text-sm text-gray-500 leading-relaxed font-medium mb-10 flex-1">
              Outil interactif pour identifier les caractéristiques techniques de votre pompe hydraulique (cylindrée, rotation, flasque).
            </p>
            <button
              onClick={onNavigatePump}
              className="w-full py-4 bg-brand-teal text-white rounded-lg font-black text-xs uppercase tracking-widest hover:bg-brand-blue transition-all flex items-center justify-center gap-2"
            >
              Lancer l'outil <ArrowRight size={16} />
            </button>
          </div>

          {/* Support 2: Repair */}
          <div className="bg-white border border-gray-200 rounded-[15px] p-10 shadow-sm hover:shadow-xl transition-all group flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-8 group-hover:scale-110 transition-transform">
              <Settings size={28} />
            </div>
            <h3 className="text-xl font-black text-gray-900 uppercase mb-4">Demande de réparation</h3>
            <p className="text-sm text-gray-500 leading-relaxed font-medium mb-10 flex-1">
              Remplissez notre formulaire de prise en charge atelier pour vos composants défectueux. Diagnostic expert sous 24h.
            </p>
            <button
              onClick={onNavigateRepair}
              className="w-full py-4 bg-brand-blue text-white rounded-lg font-black text-xs uppercase tracking-widest hover:bg-brand-teal transition-all flex items-center justify-center gap-2"
            >
              Créer une demande <ArrowRight size={16} />
            </button>
          </div>

          {/* Support 2b: Cylinder Repair */}
          <div className="bg-white border border-gray-200 rounded-[15px] p-10 shadow-sm hover:shadow-xl transition-all group flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-600 mb-8 group-hover:scale-110 transition-transform">
              <Settings size={28} />
            </div>
            <h3 className="text-xl font-black text-gray-900 uppercase mb-4">Réparation vérin</h3>
            <p className="text-sm text-gray-500 leading-relaxed font-medium mb-10 flex-1">
              Formulaire spécifique pour la réparation de vérins hydrauliques. Diagnostic et devis rapide sous 24h.
            </p>
            <button
              onClick={onNavigateCylinderRepair}
              className="w-full py-4 bg-amber-600 text-white rounded-lg font-black text-xs uppercase tracking-widest hover:bg-brand-teal transition-all flex items-center justify-center gap-2"
            >
              Créer une demande <ArrowRight size={16} />
            </button>
          </div>

          {/* Support 3: Exploded Views (Restricted) */}
          <div className="bg-white border border-gray-200 rounded-[15px] p-10 shadow-sm hover:shadow-xl transition-all group flex flex-col relative overflow-hidden">
            {!isLoggedIn && (
              <div className="absolute top-4 right-4 bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-100 flex items-center gap-2 z-20">
                <Lock size={12} /> Réservé Clients
              </div>
            )}
            <div className="w-14 h-14 rounded-2xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-8 group-hover:scale-110 transition-transform">
              <Layers size={28} />
            </div>
            <h3 className="text-xl font-black text-gray-900 uppercase mb-4">Vues éclatées</h3>
            <p className="text-sm text-gray-500 leading-relaxed font-medium mb-10 flex-1">
              Accédez aux bases documentaires officielles Carraro, Dana Spicer et ZF. Identifiez chaque pièce avec précision.
            </p>
            {isLoggedIn ? (
              <button
                onClick={onNavigateExploded}
                className="w-full py-4 bg-brand-teal text-white rounded-lg font-black text-xs uppercase tracking-widest hover:bg-brand-blue transition-all flex items-center justify-center gap-2"
              >
                Accéder au catalogue <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={onLoginClick}
                className="w-full py-4 bg-gray-50 border border-gray-200 text-gray-400 rounded-lg font-black text-xs uppercase tracking-widest hover:bg-brand-teal hover:text-white hover:border-brand-teal transition-all flex items-center justify-center gap-2"
              >
                Se connecter pour voir <Lock size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Technical Promise Banner */}
        <div className="bg-brand-blue rounded-3xl p-12 text-white flex flex-col md:flex-row items-center gap-12 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="shrink-0">
            <div className="w-24 h-24 rounded-full border-4 border-white/20 overflow-hidden shadow-inner">
              <img src="https://i.pravatar.cc/150?img=12" alt="Expert" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Besoin d'un accompagnement personnalisé ?</h3>
            <p className="opacity-80 font-medium leading-relaxed max-w-2xl mb-8">
              "Nos supports digitaux sont conçus pour vous faire gagner du temps, mais nos experts restent disponibles par téléphone pour les cas les plus complexes."
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-8">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-brand-teal" />
                <span className="text-xs font-black uppercase tracking-widest">Support Certifié</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-brand-teal" />
                <span className="text-xs font-black uppercase tracking-widest">Réponse en 4H</span>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="text-brand-teal" />
                <span className="text-xs font-black uppercase tracking-widest">Documents Officiels</span>
              </div>
            </div>
          </div>
          <div className="shrink-0 w-full md:w-auto">
            <button className="w-full md:w-auto bg-white text-brand-blue px-10 py-4 rounded-lg font-black text-sm tracking-widest shadow-xl hover:bg-brand-teal hover:text-white transition-all">
              Nous contacter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportsOverview;
