
import React from 'react';
import { Check, ArrowRight, X } from 'lucide-react';

interface SuccessResetPopupProps {
  onClose: () => void;
  onLogin: () => void;
  onHome: () => void;
}

const SuccessResetPopup: React.FC<SuccessResetPopupProps> = ({ onClose, onLogin, onHome }) => {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div 
        className="w-full max-w-[380px] bg-white rounded-[12px] border border-gray-100 shadow-2xl p-8 flex flex-col items-center relative animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-brand-gray hover:text-black transition-colors"
          type="button"
        >
          <X size={20} />
        </button>

        <div className="w-12 h-12 rounded-full bg-brand-teal flex items-center justify-center text-white mb-4 shadow-sm">
          <Check size={24} strokeWidth={3} />
        </div>

        <h1 className="text-xl font-bold text-gray-900 tracking-tight uppercase mb-3 text-center">
          Mot de passe réinitialisé
        </h1>
        
        <p className="text-sm text-brand-gray text-center leading-relaxed mb-6 max-w-[300px]">
          Votre mot de passe a été réinitialisé avec succès.<br />
          Vous pouvez maintenant vous connecter à votre compte.
        </p>

        <button 
          onClick={onLogin}
          className="w-full h-12 bg-brand-teal text-white rounded-md font-bold text-sm flex items-center justify-center gap-2 hover:bg-brand-teal/90 transition-colors shadow-md mb-3"
        >
          Se connecter
          <ArrowRight size={18} />
        </button>

        <button 
          onClick={onHome}
          className="text-sm text-brand-teal font-semibold hover:underline transition-all"
        >
          Retourner à l'accueil
        </button>
      </div>
    </div>
  );
};

export default SuccessResetPopup;
