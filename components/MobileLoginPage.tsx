import React from 'react';
import { ArrowLeft, Eye, ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface MobileLoginPageProps {
  onBack: () => void;
  onLoginSuccess: () => void;
  onForgotPassword: () => void;
  onNavigateRegister: () => void;
}

const MobileLoginPage: React.FC<MobileLoginPageProps> = ({
  onBack,
  onLoginSuccess,
  onForgotPassword,
  onNavigateRegister,
}) => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header fixe */}
      <div className="sticky top-0 z-[50] bg-white border-b border-brand-light-gray px-4 py-3 flex items-center gap-3 shadow-sm">
        <button
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft size={22} className="text-brand-black" />
        </button>
        <h1 className="text-[14px] font-black text-brand-black uppercase tracking-widest">
          {t.login.title}
        </h1>
      </div>

      {/* Formulaire centré */}
      <div className="flex-1 flex items-start justify-center px-5 py-10">
        <div className="w-full max-w-md bg-white rounded-2xl border border-brand-light-gray shadow-lg p-6 flex flex-col gap-6">
          <p className="text-xl font-bold text-brand-black text-center uppercase">
            {t.login.title}
          </p>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-medium text-brand-black">{t.login.email}</label>
              <input
                type="email"
                defaultValue="client@secodi.fr"
                className="w-full h-12 bg-white rounded-lg border border-brand-gray/50 px-4 outline-none focus:border-brand-teal transition-colors text-[14px]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-[14px] font-medium text-brand-black">{t.login.password}</label>
                <button
                  onClick={onForgotPassword}
                  className="text-[13px] text-brand-blue hover:underline"
                >
                  {t.login.forgotPassword}
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  defaultValue="password123"
                  className="w-full h-12 bg-white rounded-lg border border-brand-gray/50 px-4 pr-12 outline-none focus:border-brand-teal transition-colors text-[14px]"
                />
                <div className="absolute top-1/2 -translate-y-1/2 right-4 text-brand-gray cursor-pointer">
                  <Eye size={22} />
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onLoginSuccess}
            className="flex items-center justify-center gap-2 w-full h-12 bg-brand-teal text-white rounded-xl font-black text-[13px] tracking-widest hover:bg-brand-blue transition-all active:scale-[0.98]"
          >
            <span>{t.login.loginButton}</span>
            <ArrowRight size={18} />
          </button>

          <div className="relative flex items-center justify-center py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-brand-gray/30"></div>
            </div>
            <div className="relative px-3 bg-white text-[13px] text-brand-gray">
              {t.login.noAccount}
            </div>
          </div>

          <button
            onClick={onNavigateRegister}
            className="flex items-center justify-center w-full h-12 border-2 border-brand-teal text-brand-teal rounded-xl font-black text-[13px] tracking-widest hover:bg-brand-teal hover:text-white transition-all"
          >
            {t.login.createAccount}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileLoginPage;
