
import React, { useState, useRef } from 'react';
import { Lock, X } from 'lucide-react';

interface EnterCodePopupProps {
  onClose: () => void;
  onContinue: () => void;
  onResend: () => void;
}

const EnterCodePopup: React.FC<EnterCodePopupProps> = ({ onClose, onContinue, onResend }) => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Move focus to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div 
        className="w-[424px] bg-white rounded-[10px] border border-brand-gray/50 shadow-2xl p-8 flex flex-col items-center relative animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-brand-gray hover:text-black transition-colors"
        >
          <X size={20} />
        </button>

        <Lock className="text-black mb-4" size={40} />

        <header className="flex flex-col gap-3 text-center mb-8">
          <div className="text-2xl font-semibold text-black leading-tight uppercase">
            ENTRER LE CODE
          </div>
          <p className="text-sm text-brand-gray leading-relaxed px-2">
            Veuillez entrer le code à 6 chiffres qui a été envoyé à votre adresse e-mail
          </p>
        </header>

        <div className="flex gap-4 mb-8">
          {code.map((digit, idx) => (
            <input
              key={idx}
              // Fix: Added braces to ensure the ref callback returns void instead of the result of the assignment
              ref={(el) => { inputRefs.current[idx] = el; }}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="w-10 h-10 bg-gray-200 rounded-[5px] text-center text-lg font-bold text-black outline-none focus:ring-2 focus:ring-brand-teal transition-all"
            />
          ))}
        </div>

        <p className="text-sm text-brand-gray mb-4">
          code expirant dans 9:58
        </p>

        <button 
          onClick={onContinue}
          className="w-full h-[35px] bg-brand-teal text-white rounded-[5px] font-medium text-sm hover:bg-opacity-90 transition-all uppercase mb-4"
        >
          Continuer
        </button>

        <button 
          onClick={onResend}
          className="text-sm text-brand-teal font-medium hover:underline transition-all"
        >
          Renvoyer le code
        </button>
      </div>
    </div>
  );
};

export default EnterCodePopup;
