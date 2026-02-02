
import React from 'react';
import { Eye, ArrowRight, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface LoginPopupProps {
  onClose: () => void;
  onForgotPassword: () => void;
  onLoginSuccess?: () => void;
  onNavigateRegister?: () => void;
}

const LoginPopup: React.FC<LoginPopupProps> = ({ onClose, onForgotPassword, onLoginSuccess, onNavigateRegister }) => {
  const { t } = useLanguage();
  return (
    <div className="absolute top-[110%] right-0 z-[100] w-[424px] bg-white rounded-[10px] border border-brand-gray/50 shadow-2xl p-8 flex flex-col gap-6 text-left">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-brand-gray hover:text-black transition-colors"
      >
        <X size={20} />
      </button>

      <p className="text-2xl font-semibold text-black text-center leading-tight px-4 uppercase">
        {t.login.title}
      </p>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-base font-medium text-black">{t.login.email}</label>
          <input 
            type="email" 
            defaultValue="client@secodi.fr"
            className="w-full h-[35px] bg-white rounded-[5px] border border-brand-gray/50 px-3 outline-none focus:border-brand-teal transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="text-base font-medium text-black">{t.login.password}</label>
            <p
              onClick={(e) => {
                e.stopPropagation();
                onForgotPassword();
              }}
              className="text-sm text-brand-blue cursor-pointer hover:underline"
            >
              {t.login.forgotPassword}
            </p>
          </div>
          <div className="relative">
            <input 
              type="password" 
              defaultValue="password123"
              className="w-full h-[35px] bg-white rounded-[5px] border border-brand-gray/50 px-3 pr-10 outline-none focus:border-brand-teal transition-colors"
            />
            <div className="absolute top-1/2 -translate-y-1/2 right-3 text-brand-gray cursor-pointer">
              <Eye size={20} />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={onLoginSuccess}
        className="flex items-center justify-center gap-2 w-full h-[35px] bg-brand-teal text-white rounded-[5px] font-medium text-sm hover:bg-opacity-90 transition-all"
      >
        <span>{t.login.loginButton}</span>
        <ArrowRight size={18} />
      </button>

      <div className="relative flex items-center justify-center py-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-brand-gray/30"></div>
        </div>
        <div className="relative px-2 bg-white text-sm text-brand-gray">
          {t.login.noAccount}
        </div>
      </div>

      <button onClick={onNavigateRegister} className="flex items-center justify-center w-full h-[35px] border-2 border-brand-teal text-brand-teal rounded-[5px] font-medium text-sm hover:bg-brand-teal hover:text-white transition-all">
        {t.login.createAccount}
      </button>
    </div>
  );
};

export default LoginPopup;
