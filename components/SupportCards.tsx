
import React from 'react';
import { Phone, Mail, MessageSquare } from 'lucide-react';

declare global {
  interface Window {
    $crisp: any[];
  }
}

const SupportCards: React.FC = () => {
  const openCrispChat = () => {
    if (window.$crisp) {
      window.$crisp.push(["do", "chat:open"]);
    }
  };
  return (
    <section className="bg-brand-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Isolated Gray Container - Removed rounded corners (now square) */}
        <div className="bg-[#f2f5f8] py-16 px-6 md:px-12 border border-brand-light-gray/30 shadow-sm">
          
          {/* Header section from screenshot */}
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-[24px] md:text-[28px] font-black text-brand-black leading-tight mb-4">
              Besoin d'aide ou d'une solution sur mesure ?
            </h2>
            <p className="text-[14px] text-brand-gray font-medium leading-relaxed">
              Nos experts techniques vous accompagnent dans le choix produit, les commandes personnalisées ou les demandes de réparation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Call */}
            <div className="bg-brand-white p-10 rounded-[15px] shadow-md flex flex-col items-center text-center border border-white hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 rounded-full bg-brand-blue flex items-center justify-center text-brand-white mb-6">
                <Phone size={24} />
              </div>
              <h3 className="text-[16px] font-black text-brand-black mb-3 uppercase tracking-tight">Appelez-nous</h3>
              <p className="text-[12px] text-brand-gray mb-10 leading-relaxed font-medium">
                Parlez directement avec notre équipe technique pour une assistance immédiate.
              </p>
              <button className="w-full max-w-[200px] bg-brand-teal text-brand-white py-3 rounded-[5px] text-[12px] font-black shadow-md hover:bg-brand-blue transition-all tracking-widest">
                02.40.95.13.13
              </button>
            </div>

            {/* Card 2: Email */}
            <div className="bg-brand-white p-10 rounded-[15px] shadow-md flex flex-col items-center text-center border border-white hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 rounded-full bg-brand-blue flex items-center justify-center text-brand-white mb-6">
                <Mail size={24} />
              </div>
              <h3 className="text-[16px] font-black text-brand-black mb-3 uppercase tracking-tight">Support e-mail</h3>
              <p className="text-[12px] text-brand-gray mb-10 leading-relaxed font-medium">
                Envoyez-nous vos questions : réponse sous 24 heures.
              </p>
              <a href="mailto:contact.ht@secodi.fr" className="w-full max-w-[200px] bg-brand-teal text-brand-white py-3 rounded-[5px] text-[12px] font-black shadow-md hover:bg-brand-blue transition-all tracking-widest inline-block text-center">
                contact.ht@secodi.fr
              </a>
            </div>

            {/* Card 3: Chat */}
            <div className="bg-brand-white p-10 rounded-[15px] shadow-md flex flex-col items-center text-center border border-white hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 rounded-full bg-brand-blue flex items-center justify-center text-brand-white mb-6">
                <MessageSquare size={24} />
              </div>
              <h3 className="text-[16px] font-black text-brand-black mb-3 uppercase tracking-tight">Chat en direct</h3>
              <p className="text-[12px] text-brand-gray mb-10 leading-relaxed font-medium">
                Discutez avec notre support pour obtenir rapidement des réponses.
              </p>
              <button className="w-full max-w-[200px] bg-brand-teal text-brand-white py-3 rounded-[5px] text-[12px] font-black shadow-md hover:bg-brand-blue transition-all tracking-widest" onClick={openCrispChat}>
                Démarrer le chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportCards;
