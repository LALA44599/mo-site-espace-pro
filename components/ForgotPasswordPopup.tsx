
import React from 'react';
import { KeyRound, ArrowRight, X } from 'lucide-react';

interface ForgotPasswordPopupProps {
  onClose: () => void;
  onBackToLogin: () => void;
  onSendCode: () => void;
}

const ForgotPasswordPopup: React.FC<ForgotPasswordPopupProps> = ({ onClose, onBackToLogin, onSendCode }) => {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      {/* Modal Container */}
      <div 
        className="w-[424px] bg-white rounded-[10px] border border-brand-gray/50 shadow-2xl p-8 flex flex-col gap-6 text-left relative animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-brand-gray hover:text-black transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex justify-center">
          <KeyRound className="text-brand-gray" size={40} />
        </div>

        <header className="flex flex-col gap-3 text-center">
          <div className="text-2xl font-semibold text-black leading-tight uppercase">
            MOT DE PASSE OUBLIE
          </div>
          <p className="text-sm text-brand-gray leading-relaxed px-2">
            Veuillez saisir l’adresse e-mail ou le numéro de téléphone associé à votre compte Secodi.
          </p>
        </header>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-base font-medium text-black">Adresse e-mail / Téléphone</label>
            <input 
              type="text" 
              className="w-full h-[35px] bg-white rounded-[5px] border border-brand-gray/50 px-3 outline-none focus:border-brand-teal transition-colors"
              placeholder="votre@email.com"
            />
          </div>
          <button 
            onClick={onSendCode}
            className="flex items-center justify-center gap-2 w-full h-[35px] bg-brand-teal text-white rounded-[5px] font-medium text-sm hover:bg-opacity-90 transition-all uppercase shadow-md"
          >
            <span>Envoyer le code</span>
            <ArrowRight size={18} />
          </button>
        </div>

        <p className="text-sm text-brand-gray text-center leading-snug px-4">
          Un code vous sera envoyé si un compte existe avec les informations fournies.
        </p>

        <div className="border-t border-brand-gray/20 pt-4">
          <div 
            onClick={onBackToLogin}
            className="text-sm text-brand-teal text-center font-bold cursor-pointer hover:underline uppercase"
          >
            Retour à la connexion
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPopup;
