
import React, { useState } from 'react';
import { Lock, Eye, EyeOff, ArrowRight, X } from 'lucide-react';

interface ResetPasswordPopupProps {
  onClose: () => void;
  onReset: () => void;
}

const ResetPasswordPopup: React.FC<ResetPasswordPopupProps> = ({ onClose, onReset }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      alert('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    if (password !== confirm) {
      alert('Les mots de passe ne correspondent pas.');
      return;
    }
    onReset();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div 
        className="w-full max-w-[360px] bg-white rounded-[10px] border border-gray-100 shadow-2xl p-6 flex flex-col items-center relative animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-brand-gray hover:text-black transition-colors"
          type="button"
        >
          <X size={18} />
        </button>

        <div className="w-10 h-10 rounded-lg bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-4">
          <Lock size={20} />
        </div>

        <h1 className="text-sm font-bold text-black tracking-wider uppercase mb-2 text-center">
          RÉINITIALISER VOTRE MOT DE PASSE
        </h1>
        <p className="text-xs text-brand-gray text-center leading-relaxed mb-6">
          Veuillez saisir un nouveau mot de passe pour votre compte.
        </p>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" title="Mot de passe" className="text-xs font-semibold text-gray-700">
              Mot de passe
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="8+ caractères"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-10 px-3 bg-white border border-gray-200 rounded-md text-sm outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal transition-all pr-10"
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-gray"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password2" title="Confirmer le mot de passe" className="text-xs font-semibold text-gray-700">
              Confirmer le mot de passe
            </label>
            <div className="relative">
              <input
                id="password2"
                type={showConfirm ? "text" : "password"}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full h-10 px-3 bg-white border border-gray-200 rounded-md text-sm outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal transition-all pr-10"
                required
              />
              <button 
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-gray"
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full h-10 mt-2 bg-brand-teal text-white rounded-md font-bold text-xs tracking-wide uppercase flex items-center justify-center gap-2 hover:bg-brand-teal/90 transition-colors shadow-sm"
          >
            RÉINITIALISER LE MOT DE PASSE
            <ArrowRight size={16} />
          </button>

          <p className="text-[11px] text-brand-gray text-center mt-4">
            Astuce : utilisez au moins 8 caractères.
          </p>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordPopup;
