
import React, { useState } from 'react';
import { ChevronDown, ChevronRight, HelpCircle, ShoppingBag, Wrench, ShieldCheck, User } from 'lucide-react';

interface FAQProps {
  onNavigateHome?: () => void;
}

const FAQ: React.FC<FAQProps> = ({ onNavigateHome }) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  const faqData = [
    {
      category: 'Commandes & Devis',
      icon: <ShoppingBag size={20} className="text-brand-teal" />,
      questions: [
        { q: "Comment transformer mon devis en commande ?", a: "Vous pouvez transformer n'importe quel devis valide en commande directement depuis votre espace client 'Mes Devis'. Cliquez sur 'Détails' puis sur 'Commander ce devis'." },
        { q: "Quels sont les délais de traitement des commandes ?", a: "Les articles en stock sont expédiés sous 24h. Pour les produits sur commande, nos experts vous confirment le délai précis sous 4h ouvrées après validation de votre panier." },
        { q: "Puis-je modifier une commande déjà validée ?", a: "Pour toute modification urgente, veuillez contacter notre support commercial au 02.40.95.13.13 avec votre numéro de commande S10XXXXX." }
      ]
    },
    {
      category: 'Support Technique',
      icon: <Wrench size={20} className="text-brand-teal" />,
      questions: [
        { q: "Comment identifier ma pompe hydraulique ?", a: "Utilisez notre outil 'Définir ma pompe' dans la section Supports. Il vous guidera étape par étape pour relever les dimensions et caractéristiques nécessaires." },
        { q: "Où trouver les vues éclatées de mon pont Carraro ?", a: "Les vues éclatées sont réservées à nos clients en compte. Une fois connecté, rendez-vous dans la section 'Vues éclatées' et saisissez la référence à 6 chiffres de votre plaque d'identification." },
        { q: "Proposez-vous des diagnostics à distance ?", a: "Oui, notre assistant IA Expert Secodi peut vous aider pour les questions de premier niveau. Pour des cas complexes, nos techniciens sont joignables par téléphone." }
      ]
    },
    {
      category: 'Compte & Entreprise',
      icon: <User size={20} className="text-brand-teal" />,
      questions: [
        { q: "Comment devenir client professionnel Secodi ?", a: "Cliquez sur 'Devenir client' en haut à droite. Si vous avez déjà un numéro de compte chez nous, vous pourrez activer votre accès web instantanément." },
        { q: "Quels sont vos moyens de paiement ?", a: "Nous acceptons le paiement par carte bancaire sécurisée. Les clients en compte bénéficient également de la facturation à 30 jours fin de mois selon leurs conditions habituelles." }
      ]
    }
  ];

  return (
    <div className="bg-[#f6f8fb] min-h-screen pb-20 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-10">
          <span className="cursor-pointer hover:text-brand-blue transition-colors" onClick={onNavigateHome}>Accueil</span>
          <ChevronRight size={12} />
          <span className="font-bold text-gray-900 uppercase">FAQ</span>
        </div>

        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tight mb-4">Foire aux questions</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto font-medium">
            Trouvez rapidement des réponses à vos questions techniques et administratives.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {faqData.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-6">
              <div className="flex items-center gap-3 border-b border-gray-200 pb-4">
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                  {cat.icon}
                </div>
                <h2 className="text-xl font-black text-brand-blue uppercase tracking-tight">{cat.category}</h2>
              </div>

              <div className="space-y-4">
                {cat.questions.map((item, qIdx) => {
                  const globalIdx = catIdx * 10 + qIdx;
                  const isOpen = activeIdx === globalIdx;
                  return (
                    <div
                      key={qIdx}
                      className={`bg-white border border-gray-100 rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'shadow-lg border-brand-teal/20' : 'shadow-sm hover:shadow-md'}`}
                    >
                      <button
                        onClick={() => setActiveIdx(isOpen ? null : globalIdx)}
                        className="w-full px-8 py-5 flex items-center justify-between text-left group"
                      >
                        <span className={`text-[15px] font-bold ${isOpen ? 'text-brand-teal' : 'text-gray-900 group-hover:text-brand-blue'}`}>
                          {item.q}
                        </span>
                        <ChevronDown size={20} className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-teal' : ''}`} />
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[200px] border-t border-gray-50' : 'max-h-0'}`}
                      >
                        <div className="px-8 py-6 text-[14px] text-gray-500 leading-relaxed font-medium">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still need help? */}
        <div className="mt-20 bg-brand-blue rounded-3xl p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-brand-teal text-white flex items-center justify-center shrink-0 shadow-lg">
              <HelpCircle size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Vous ne trouvez pas votre réponse ?</h3>
              <p className="opacity-80 font-medium">Nos experts techniques sont disponibles du lundi au vendredi.</p>
            </div>
          </div>
          <button className="bg-white text-brand-blue px-10 py-4 rounded-lg font-black text-sm tracking-widest shadow-xl hover:bg-brand-teal hover:text-white transition-all">
            Nous contacter
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
