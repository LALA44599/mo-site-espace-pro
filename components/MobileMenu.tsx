import React from 'react';
import { X, Home, Layers, Tag, Wrench, HelpCircle, Phone, User, LogOut, FileText, Zap, ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface MobileMenuProps {
  isOpen: boolean;
  isLoggedIn: boolean;
  onClose: () => void;
  onNavigateHome: () => void;
  onNavigateCatalog: () => void;
  onNavigateBrands: () => void;
  onNavigateServices: () => void;
  onNavigateSupports: () => void;
  onNavigateContact: () => void;
  onNavigateDashboard: () => void;
  onNavigateBulkOrder: () => void;
  onNavigateQuotesList: () => void;
  onLogout: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  isLoggedIn,
  onClose,
  onNavigateHome,
  onNavigateCatalog,
  onNavigateBrands,
  onNavigateServices,
  onNavigateSupports,
  onNavigateContact,
  onNavigateDashboard,
  onNavigateBulkOrder,
  onNavigateQuotesList,
  onLogout,
}) => {
  const { language, setLanguage, t } = useLanguage();

  const navigate = (fn: () => void) => {
    fn();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-[500]"
        onClick={onClose}
      />

      {/* Panel slide-in */}
      <div className="fixed inset-y-0 left-0 w-[85%] max-w-[360px] bg-white z-[501] shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
        {/* Header du menu */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-brand-light-gray bg-brand-blue">
          <img src="/assets/logo-secodi.png" alt="Secodi" className="h-8 brightness-0 invert" width="120" height="32" />
          <button
            onClick={onClose}
            aria-label="Fermer le menu"
            className="w-11 h-11 flex items-center justify-center rounded-full text-white hover:bg-white/20 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation principale */}
        <div className="flex-1 overflow-y-auto">
          <nav className="py-2">
            <MenuItem icon={<Home size={20} />} label={t.common.home} onClick={() => navigate(onNavigateHome)} />
            <MenuItem icon={<Layers size={20} />} label={t.header.partsMenu} onClick={() => navigate(onNavigateCatalog)} />
            <MenuItem icon={<Tag size={20} />} label={t.header.brands} onClick={() => navigate(onNavigateBrands)} />
            <MenuItem icon={<Wrench size={20} />} label={t.services.title} onClick={() => navigate(onNavigateServices)} />
            <MenuItem icon={<HelpCircle size={20} />} label={t.header.supports} onClick={() => navigate(onNavigateSupports)} />
            <MenuItem icon={<Phone size={20} />} label={t.header.contact} onClick={() => navigate(onNavigateContact)} />

            {isLoggedIn && (
              <>
                <div className="mx-5 my-2 border-t border-brand-light-gray" />
                <MenuItem icon={<Zap size={20} />} label={t.header.expressOrder} onClick={() => navigate(onNavigateBulkOrder)} accent />
                <MenuItem icon={<FileText size={20} />} label={t.header.myQuotes} onClick={() => navigate(onNavigateQuotesList)} />
                <MenuItem icon={<User size={20} />} label={t.header.myAccount} onClick={() => navigate(onNavigateDashboard)} />
              </>
            )}
          </nav>
        </div>

        {/* Footer du menu */}
        <div className="border-t border-brand-light-gray px-5 py-4">
          {/* Sélecteur de langue */}
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => setLanguage('fr')}
              className={`px-3 py-1.5 rounded-md text-[12px] font-black tracking-wider transition-all ${language === 'fr' ? 'bg-brand-blue text-white' : 'bg-gray-100 text-brand-gray'}`}
            >
              FR
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 rounded-md text-[12px] font-black tracking-wider transition-all ${language === 'en' ? 'bg-brand-blue text-white' : 'bg-gray-100 text-brand-gray'}`}
            >
              EN
            </button>
          </div>

          {isLoggedIn && (
            <button
              onClick={() => navigate(onLogout)}
              className="flex items-center gap-3 w-full py-3 text-brand-red text-[13px] font-bold hover:bg-red-50 rounded-lg px-3 transition-colors"
            >
              <LogOut size={18} />
              {t.dashboard.logout}
            </button>
          )}
        </div>
      </div>
    </>
  );
};

const MenuItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  accent?: boolean;
}> = ({ icon, label, onClick, accent }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-4 w-full px-5 py-3.5 hover:bg-gray-50 transition-colors text-left ${accent ? 'text-brand-teal' : 'text-brand-black'}`}
  >
    <span className={accent ? 'text-brand-teal' : 'text-brand-gray'}>{icon}</span>
    <span className="text-[14px] font-bold flex-1">{label}</span>
    <ChevronRight size={16} className="text-brand-light-gray" />
  </button>
);

export default MobileMenu;
