
import React, { useState, useRef, useEffect } from 'react';
import { Search, User, Heart, ShoppingCart, ChevronDown, Menu, Wrench, Settings, ClipboardList, Droplet, Zap, Layers, Activity, Truck, Boxes, Plus, ArrowRight, FileText, Clock, CheckCircle2, AlertCircle, Zap as FlashIcon } from 'lucide-react';
import LoginPopup from './LoginPopup';
import WishlistPopup from './WishlistPopup';
import CartOverviewPopup from './CartOverviewPopup';
import MobileMenu from './MobileMenu';
import { Product, CartItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { useIsMobile } from '../hooks/useIsMobile';

// Liste des marques disponibles pour la recherche
const ALL_BRANDS = [
  { name: 'Bosch Rexroth', logo: '/assets/logo-bosch-rexroth.png', category: 'Hydraulique' },
  { name: 'Hydac', logo: '/assets/logo-hydraulique.png', category: 'Hydraulique' },
  { name: 'Donaldson', logo: '/assets/logo-donaldson.png', category: 'Hydraulique' },
  { name: 'Parker', logo: 'https://www.secodi.fr/images/logo_parker.png', category: 'Hydraulique' },
  { name: 'Danfoss', logo: 'https://www.secodi.fr/images/logo_danfoss.png', category: 'Hydraulique' },
  { name: 'Perkins', logo: 'https://www.secodi.fr/images/logo_perkins.png', category: 'Moteurs' },
  { name: 'Carraro', logo: '/assets/logo-carraro.png', category: 'Transmission' },
  { name: 'Allison', logo: '/assets/logo-transmission.png', category: 'Transmission' },
  { name: 'Dana', logo: '/assets/dana-promo.png', category: 'Transmission' },
];

interface HeaderProps {
  isLoggedIn: boolean;
  forceLoginOpen?: boolean;
  onLoginSuccess: () => void;
  onCloseLoginForce?: () => void;
  onNavigateDashboard: () => void;
  onNavigateHome: () => void;
  onNavigateCheckout: () => void;
  onNavigateBrands: () => void;
  onNavigateToBrand: (brandName: string) => void;
  onNavigateServices: () => void;
  onNavigateSupports: () => void;
  onNavigatePumpDefinition: () => void;
  onNavigateRepairRequest: () => void;
  onNavigateCylinderRepairRequest: () => void;
  onNavigateCatalog: () => void;
  onNavigateContact: () => void;
  onNavigateProductDetail: (id: string) => void;
  onNavigateQuoteDetail: (id: string) => void;
  onNavigateQuotesList: () => void;
  onNavigateRegister: () => void;
  onNavigateExplodedViews: () => void;
  onNavigateBulkOrder: () => void;
  wishlistItems: Product[];
  onRemoveFromWishlist: (id: string) => void;
  activeView: string;
  onOpenForgotPassword: () => void;
  cartItems: CartItem[];
  onRemoveFromCart: (id: string) => void;
  // Mobile navigation props
  onNavigateWishlistPage?: () => void;
  onNavigateCartPage?: () => void;
  onNavigateLoginPage?: () => void;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  isLoggedIn,
  forceLoginOpen,
  onLoginSuccess,
  onCloseLoginForce,
  onNavigateDashboard,
  onNavigateHome,
  onNavigateCheckout,
  onNavigateBrands,
  onNavigateToBrand,
  onNavigateServices,
  onNavigateSupports,
  onNavigatePumpDefinition,
  onNavigateRepairRequest,
  onNavigateCylinderRepairRequest,
  onNavigateCatalog,
  onNavigateContact,
  onNavigateProductDetail,
  onNavigateQuoteDetail,
  onNavigateQuotesList,
  onNavigateRegister,
  onNavigateExplodedViews,
  onNavigateBulkOrder,
  wishlistItems,
  onRemoveFromWishlist,
  activeView,
  onOpenForgotPassword,
  cartItems,
  onRemoveFromCart,
  onNavigateWishlistPage,
  onNavigateCartPage,
  onNavigateLoginPage,
  onLogout
}) => {
  const isMobile = useIsMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const [activePopup, setActivePopup] = useState<'login' | 'supports' | 'wishlist' | 'cart' | 'pieces' | 'quotes' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const supportsRef = useRef<HTMLDivElement>(null);
  const wishlistRef = useRef<HTMLDivElement>(null);
  const cartRef = useRef<HTMLDivElement>(null);
  const piecesRef = useRef<HTMLDivElement>(null);
  const quotesRef = useRef<HTMLDivElement>(null);

  // Filtrer les marques en fonction de la recherche (commence par)
  const filteredBrands = searchQuery.length >= 1
    ? ALL_BRANDS.filter(brand =>
        brand.name.toLowerCase().startsWith(searchQuery.toLowerCase())
      )
    : [];

  useEffect(() => {
    if (forceLoginOpen && !isLoggedIn) {
      if (isMobile) {
        onNavigateLoginPage?.();
        onCloseLoginForce?.();
      } else {
        setActivePopup('login');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [forceLoginOpen, isLoggedIn, isMobile]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (activePopup === 'login' && accountRef.current && !accountRef.current.contains(target)) {
        setActivePopup(null);
        if (forceLoginOpen) onCloseLoginForce?.();
      }
      if (activePopup === 'supports' && supportsRef.current && !supportsRef.current.contains(target)) {
        setActivePopup(null);
      }
      if (activePopup === 'wishlist' && wishlistRef.current && !wishlistRef.current.contains(target)) {
        setActivePopup(null);
      }
      if (activePopup === 'cart' && cartRef.current && !cartRef.current.contains(target)) {
        setActivePopup(null);
      }
      if (activePopup === 'pieces' && piecesRef.current && !piecesRef.current.contains(target)) {
        setActivePopup(null);
      }
      if (activePopup === 'quotes' && quotesRef.current && !quotesRef.current.contains(target)) {
        setActivePopup(null);
      }
      // Fermer les résultats de recherche si clic en dehors
      if (searchRef.current && !searchRef.current.contains(target)) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activePopup, forceLoginOpen, onCloseLoginForce]);

  const handleBrandClick = (brandName: string) => {
    setSearchQuery('');
    setShowSearchResults(false);
    onNavigateToBrand(brandName);
  };

  const handleHeartClick = () => {
    if (isMobile) {
      if (!isLoggedIn) {
        onNavigateLoginPage?.();
      } else {
        onNavigateWishlistPage?.();
      }
      return;
    }
    if (!isLoggedIn) {
      setActivePopup('login');
    } else {
      setActivePopup(prev => prev === 'wishlist' ? null : 'wishlist');
    }
  };

  const handleCartClick = () => {
    if (isMobile) {
      onNavigateCartPage?.();
      return;
    }
    setActivePopup(prev => prev === 'cart' ? null : 'cart');
  };

  const handleAccountClick = () => {
    if (isMobile) {
      if (isLoggedIn) {
        onNavigateDashboard();
      } else {
        onNavigateLoginPage?.();
      }
      return;
    }
    if (isLoggedIn) {
      onNavigateDashboard();
    } else {
      setActivePopup('login');
    }
  };

  const handleForgotPassword = () => {
    setActivePopup(null);
    onOpenForgotPassword();
  };

  const hydraulicCategories = [
    { label: t.header.pumps, icon: <Zap size={18} /> },
    { label: t.header.motors, icon: <Settings size={18} /> },
    { label: t.header.distributors, icon: <Layers size={18} /> },
    { label: t.header.cylinders, icon: <Plus size={18} /> },
    { label: t.header.filtration, icon: <Droplet size={18} /> },
    { label: t.header.hosesAndFittings, icon: <Boxes size={18} /> },
  ];

  const transmissionCategories = [
    { label: t.header.axlesAndGearboxes, icon: <Activity size={18} /> },
    { label: t.header.gearboxes, icon: <Truck size={18} /> },
    { label: t.header.transferCases, icon: <Layers size={18} /> },
    { label: t.header.driveshaftsAndAxles, icon: <Settings size={18} /> },
    { label: t.header.brakesAndControls, icon: <Plus size={18} /> },
    { label: t.header.reconditionedParts, icon: <ArrowRight size={18} /> },
  ];

  const recentQuotes = [
    { id: 'D2025-042', amount: '1 250,00', date: '02 Fév. 2025', status: 'VALIDE', statusColor: 'text-emerald-500' },
    { id: 'QT-885421', amount: '4 450,50', date: '28 Jan. 2025', status: 'VALIDE', statusColor: 'text-emerald-500' },
    { id: 'D2025-015', amount: '450,00', date: '20 Jan. 2025', status: 'EN ATTENTE', statusColor: 'text-amber-500' },
  ];

  return (
    <header className="w-full flex flex-col relative font-sans z-[100]">
      {/* Top Utility Bar - hidden on mobile */}
      <div className="hidden lg:block bg-brand-blue w-full h-10 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 h-full flex justify-end items-center space-x-4 text-brand-white text-[12px] font-medium">
          <div
            className={`cursor-pointer transition-colors ${language === 'fr' ? 'text-brand-teal font-bold' : 'hover:text-brand-teal'}`}
            onClick={() => setLanguage('fr')}
          >
            <span>FR</span>
          </div>
          <div
            className={`cursor-pointer transition-colors ${language === 'en' ? 'text-brand-teal font-bold' : 'hover:text-brand-teal'}`}
            onClick={() => setLanguage('en')}
          >
            <span>EN</span>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="bg-brand-blue w-full py-3 lg:py-5 relative z-[110]">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4 lg:gap-10">
          {/* Mobile: Hamburger + Logo */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Ouvrir le menu de navigation"
              className="lg:hidden w-11 h-11 flex items-center justify-center text-white hover:text-brand-teal transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={26} />
            </button>
            <a href="#" className="flex-shrink-0 cursor-pointer" onClick={(e) => { e.preventDefault(); onNavigateHome(); }} aria-label="Secodi - Accueil">
              <img src="/assets/logo-secodi-new.png" alt="Secodi - Accueil" className="h-8 lg:h-11 w-auto" width="140" height="44" />
            </a>
          </div>

          <div ref={searchRef} className="hidden lg:block flex-1 max-w-3xl relative">
            <div className="bg-brand-white rounded-md h-12 flex items-center px-4 shadow-sm overflow-hidden">
              <input
                type="text"
                placeholder={t.header.search}
                className="flex-1 outline-none text-[14px] text-brand-black placeholder-brand-gray/60"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchResults(e.target.value.length >= 1);
                }}
                onFocus={() => searchQuery.length >= 1 && setShowSearchResults(true)}
              />
              <button aria-label="Rechercher" className="text-brand-black p-2 cursor-pointer hover:text-brand-teal transition-colors bg-transparent border-none"><Search size={22} /></button>
            </div>

            {/* Dropdown des résultats de recherche */}
            {showSearchResults && filteredBrands.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-brand-light-gray rounded-lg shadow-xl z-[300] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-4 py-2 bg-gray-50 border-b border-brand-light-gray">
                  <span className="text-[11px] font-bold text-brand-gray uppercase tracking-wider">{t.header.matchingBrands}</span>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {filteredBrands.map((brand, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleBrandClick(brand.name)}
                      className="w-full flex items-center gap-4 px-4 py-3 hover:bg-brand-light-gray transition-colors text-left group"
                    >
                      <div className="w-12 h-8 bg-white rounded border border-gray-100 flex items-center justify-center p-1">
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          className="max-w-full max-h-full object-contain"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-[13px] font-bold text-brand-black group-hover:text-brand-teal transition-colors">{brand.name}</p>
                        <p className="text-[10px] text-brand-gray">{brand.category}</p>
                      </div>
                      <ArrowRight size={16} className="text-brand-gray group-hover:text-brand-teal transition-colors" />
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => { onNavigateBrands(); setShowSearchResults(false); setSearchQuery(''); }}
                  className="w-full px-4 py-3 bg-gray-50 border-t border-brand-light-gray text-[12px] font-bold text-brand-blue hover:bg-brand-light-gray transition-colors flex items-center justify-center gap-2"
                >
                  {t.header.viewAllBrands} <ArrowRight size={14} />
                </button>
              </div>
            )}

            {/* Message si pas de résultats */}
            {showSearchResults && searchQuery.length >= 1 && filteredBrands.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-brand-light-gray rounded-lg shadow-xl z-[300] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-4 py-6 text-center">
                  <p className="text-[13px] text-brand-gray mb-2">{t.header.noBrandFound} "{searchQuery}"</p>
                  <button
                    onClick={() => { onNavigateBrands(); setShowSearchResults(false); setSearchQuery(''); }}
                    className="text-[12px] font-bold text-brand-teal hover:underline"
                  >
                    {t.header.viewAllBrands}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-3 lg:space-x-5 text-brand-white">
            <button ref={accountRef} aria-label="Mon compte" className="flex items-center gap-3 cursor-pointer relative group bg-transparent border-none text-brand-white" onClick={handleAccountClick}>
              <div className="w-11 h-11 bg-brand-white rounded-full flex items-center justify-center text-brand-black shadow-sm group-hover:bg-brand-teal group-hover:text-white transition-colors">
                <User size={20} />
              </div>
              <div className="hidden lg:flex flex-col">
                <span className="text-[10px] opacity-80 leading-none">{t.header.myAccount}</span>
                <span className="text-[13px] font-bold leading-tight group-hover:text-brand-teal transition-colors">{isLoggedIn ? t.header.myAccount : t.header.login}</span>
              </div>
              {!isMobile && activePopup === 'login' && !isLoggedIn && (
                <div className="z-[200] absolute top-[110%] right-0">
                  <LoginPopup
                    onClose={() => { setActivePopup(null); onCloseLoginForce?.(); }}
                    onForgotPassword={handleForgotPassword}
                    onLoginSuccess={() => { onLoginSuccess(); onCloseLoginForce?.(); }}
                    onNavigateRegister={onNavigateRegister}
                  />
                </div>
              )}
            </button>

            <button ref={wishlistRef} aria-label="Liste de souhaits" className="relative cursor-pointer group bg-transparent border-none" onClick={handleHeartClick}>
              <div className={`w-11 h-11 bg-brand-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-brand-teal transition-colors ${activePopup === 'wishlist' ? 'text-brand-red bg-brand-light-gray' : 'text-brand-black'}`}>
                <Heart size={20} className={wishlistItems.length > 0 ? 'fill-brand-red text-brand-red' : ''} />
              </div>
              {wishlistItems.length > 0 && (
                <div className="absolute -top-1 -right-1 bg-brand-red text-brand-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-brand-blue">
                  {wishlistItems.length}
                </div>
              )}
              {!isMobile && activePopup === 'wishlist' && isLoggedIn && (
                <div className="z-[200] absolute top-[110%] right-0">
                  <WishlistPopup
                    items={wishlistItems}
                    onClose={() => setActivePopup(null)}
                    onRemove={onRemoveFromWishlist}
                    onProductClick={(id) => { onNavigateProductDetail(id); setActivePopup(null); }}
                    isLoggedIn={isLoggedIn}
                  />
                </div>
              )}
            </button>

            <button ref={cartRef} aria-label="Panier" className="relative cursor-pointer group bg-transparent border-none" onClick={handleCartClick}>
              <div className={`w-11 h-11 bg-brand-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-brand-teal transition-colors ${activePopup === 'cart' ? 'bg-brand-teal text-white' : 'text-brand-black'}`}>
                <ShoppingCart size={20} />
              </div>
              {cartItems.length > 0 && (
                <div className="absolute -top-1 -right-1 bg-brand-teal text-brand-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-brand-blue">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </div>
              )}

              {!isMobile && activePopup === 'cart' && (
                <div className="absolute top-[110%] right-0 z-[200]">
                  <CartOverviewPopup
                    onClose={() => setActivePopup(null)}
                    onViewFullCart={onNavigateCheckout}
                    onCheckout={onNavigateCheckout}
                    items={cartItems}
                    onRemoveItem={onRemoveFromCart}
                  />
                </div>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar - hidden on mobile */}
      <div className="hidden lg:block bg-[#f2f5f8] border-b border-brand-light-gray w-full h-14 relative z-[100]">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <nav className="flex items-center h-full text-[14px] font-bold text-brand-black">
            <div
              ref={piecesRef}
              className="h-full relative group"
              onMouseEnter={() => setActivePopup('pieces')}
              onMouseLeave={() => setActivePopup(null)}
            >
              <button
                onClick={onNavigateCatalog}
                className={`flex items-center gap-2 h-full pr-6 border-r border-brand-gray/20 transition-all hover:text-brand-teal ${activeView === 'catalog' || activePopup === 'pieces' ? 'text-brand-teal bg-white/50 px-4 -mx-4' : ''}`}
              >
                <Menu size={18} /><span>{t.header.partsMenu}</span>
              </button>

              {activePopup === 'pieces' && (
                <div className="absolute top-full left-[-16px] w-[900px] bg-white border border-brand-light-gray shadow-[0_20px_40px_rgba(0,0,0,0.1)] rounded-b-xl z-[200] animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex flex-col p-8">
                    <div className="flex items-center justify-between mb-8 border-b border-brand-light-gray pb-4">
                      <h3 className="text-xl font-black text-brand-black uppercase">{t.header.partsUniverse}</h3>
                      <button
                        onClick={() => { onNavigateCatalog(); setActivePopup(null); }}
                        className="text-[12px] font-black text-brand-blue flex items-center gap-1 hover:text-brand-teal transition-colors"
                      >
                        {t.header.viewAllCatalog.toUpperCase()} <ArrowRight size={14} />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-12">
                      <div>
                        <div className="flex items-center gap-2 mb-6 text-brand-teal uppercase tracking-widest text-[13px] font-black">
                          <Droplet size={18} /> {t.header.hydraulic}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {hydraulicCategories.map((cat, idx) => (
                            <button
                              key={idx}
                              onClick={() => { onNavigateCatalog(); setActivePopup(null); }}
                              className="flex items-center gap-4 p-4 border border-brand-light-gray rounded-lg hover:border-brand-teal hover:shadow-md transition-all text-left bg-white group"
                            >
                              <div className="text-brand-gray group-hover:text-brand-teal transition-colors">
                                {cat.icon}
                              </div>
                              <span className="text-[13px] font-bold text-brand-black">{cat.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-6 text-brand-blue uppercase tracking-widest text-[13px] font-black">
                          <Settings size={18} /> {t.header.transmission}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {transmissionCategories.map((cat, idx) => (
                            <button
                              key={idx}
                              onClick={() => { onNavigateCatalog(); setActivePopup(null); }}
                              className="flex items-center gap-4 p-4 border border-brand-light-gray rounded-lg hover:border-brand-blue hover:shadow-md transition-all text-left bg-white group"
                            >
                              <div className="text-brand-gray group-hover:text-brand-blue transition-colors">
                                {cat.icon}
                              </div>
                              <span className="text-[13px] font-bold text-brand-black">{cat.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 bg-brand-light-gray/30 p-4 rounded-lg flex items-center justify-center gap-8 border border-brand-light-gray/50">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-brand-gray">
                        <BadgeCheck size={16} className="text-brand-teal" /> {t.header.guaranteedOriginalParts.toUpperCase()}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-bold text-brand-gray">
                        <Truck size={16} className="text-brand-blue" /> {t.header.expressDelivery.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center h-full pl-6 space-x-8">
              <button onClick={onNavigateHome} className={`flex items-center gap-1 hover:text-brand-teal transition-colors ${activeView === 'home' ? 'text-brand-blue' : ''}`}>
                <span>{t.common.home}</span>
              </button>
              <button onClick={onNavigateBrands} className={`flex items-center gap-1 hover:text-brand-teal transition-colors ${activeView === 'brands' ? 'text-brand-blue' : ''}`}>
                <span>{t.header.brands}</span>
              </button>
              <button onClick={onNavigateServices} className={`flex items-center gap-1 hover:text-brand-teal transition-colors ${activeView === 'services' ? 'text-brand-blue' : ''}`}>
                <span>{t.services.title}</span>
              </button>
              <div ref={supportsRef} className="relative h-full flex items-center">
                <button
                  onClick={() => setActivePopup(prev => prev === 'supports' ? null : 'supports')}
                  onDoubleClick={() => { onNavigateSupports(); setActivePopup(null); }}
                  className={`flex items-center gap-1 hover:text-brand-teal transition-colors ${activePopup === 'supports' || activeView === 'pump-definition' || activeView === 'repair-request' || activeView === 'cylinder-repair-request' || activeView === 'exploded-views' || activeView === 'supports' ? 'text-brand-blue' : ''}`}
                >
                  <span>{t.header.supports}</span><ChevronDown size={14} className={`transition-transform duration-200 ${activePopup === 'supports' ? 'rotate-180' : ''}`} />
                </button>
                {activePopup === 'supports' && (
                  <div className="absolute top-full left-0 w-64 bg-white border border-brand-light-gray shadow-xl rounded-b-md py-2 animate-in fade-in slide-in-from-top-2 duration-200 z-[200]">
                    <button onClick={() => { onNavigatePumpDefinition(); setActivePopup(null); }} className="w-full flex items-center gap-3 px-5 py-3 hover:bg-brand-light-gray hover:text-brand-teal transition-all text-left group">
                      <Wrench size={16} className="text-brand-gray group-hover:text-brand-teal" /><span className="text-[13px] font-bold">{t.header.definePump}</span>
                    </button>
                    <button onClick={() => { onNavigateRepairRequest(); setActivePopup(null); }} className="w-full flex items-center gap-3 px-5 py-3 hover:bg-brand-light-gray hover:text-brand-teal transition-all text-left group">
                      <Settings size={16} className="text-brand-gray group-hover:text-brand-teal" /><span className="text-[13px] font-bold">{t.header.repairRequest}</span>
                    </button>
                    <button onClick={() => { onNavigateCylinderRepairRequest(); setActivePopup(null); }} className="w-full flex items-center gap-3 px-5 py-3 hover:bg-brand-light-gray hover:text-brand-teal transition-all text-left group">
                      <Activity size={16} className="text-brand-gray group-hover:text-brand-teal" /><span className="text-[13px] font-bold">{t.header.cylinderRepairRequest}</span>
                    </button>
                    {isLoggedIn && (
                      <>
                        <div className="mx-5 my-2 border-t border-brand-light-gray"></div>
                        <button onClick={() => { onNavigateExplodedViews(); setActivePopup(null); }} className="w-full flex items-center gap-3 px-5 py-3 hover:bg-brand-light-gray hover:text-brand-teal transition-all text-left group">
                          <ClipboardList size={16} className="text-brand-gray group-hover:text-brand-teal" /><span className="text-[13px] font-bold">{t.header.explodedViews}</span>
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
              <button onClick={onNavigateContact} className={`hover:text-brand-teal transition-colors ${activeView === 'contact' ? 'text-brand-blue' : ''}`}>{t.header.contact}</button>
            </div>
          </nav>

          <div className="flex items-center gap-4 h-full">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                {/* Commande Express Button */}
                <button
                  onClick={onNavigateBulkOrder}
                  className={`flex items-center gap-2 px-4 h-10 rounded-full border transition-all ${activeView === 'bulk-order' ? 'bg-brand-teal text-white border-brand-teal shadow-md' : 'bg-white border-brand-light-gray text-brand-black hover:border-brand-teal shadow-sm'}`}
                >
                  <FlashIcon size={16} className={activeView === 'bulk-order' ? 'text-white' : 'text-brand-teal'} />
                  <span className="text-[11px] font-black tracking-tight">{t.header.expressOrder}</span>
                </button>

                <div ref={quotesRef} className="h-full flex items-center relative">
                  <button
                    onClick={() => setActivePopup(prev => prev === 'quotes' ? null : 'quotes')}
                    className={`flex items-center gap-2 px-4 h-10 rounded-full border transition-all ${activePopup === 'quotes' ? 'bg-brand-blue text-white border-brand-blue shadow-md' : 'bg-white border-brand-light-gray text-brand-black hover:border-brand-teal shadow-sm'}`}
                  >
                    <FileText size={16} className={activePopup === 'quotes' ? 'text-brand-teal' : 'text-brand-gray'} />
                    <span className="text-[11px] font-black tracking-tight">{t.header.myQuotes}</span>
                    <div className="bg-brand-teal text-white text-[9px] font-black px-1.5 py-0.5 rounded-full min-w-[18px]">3</div>
                    <ChevronDown size={14} className={`transition-transform duration-200 ${activePopup === 'quotes' ? 'rotate-180' : ''}`} />
                  </button>

                  {activePopup === 'quotes' && (
                    <div className="absolute top-[105%] right-0 w-[320px] bg-white border border-brand-light-gray shadow-[0_15px_30px_rgba(0,0,0,0.1)] rounded-xl z-[300] animate-in fade-in slide-in-from-top-2 duration-300 overflow-hidden">
                      <div className="p-4 bg-gray-50 border-b border-brand-light-gray flex items-center justify-between">
                        <span className="text-[11px] font-black text-brand-black uppercase tracking-widest">Derniers devis</span>
                        <button onClick={() => { onNavigateQuotesList(); setActivePopup(null); }} className="text-[10px] font-bold text-brand-blue hover:underline">Voir tout</button>
                      </div>
                      <div className="divide-y divide-brand-light-gray">
                        {recentQuotes.map((quote) => (
                          <div
                            key={quote.id}
                            onClick={() => { onNavigateQuoteDetail(quote.id); setActivePopup(null); }}
                            className="p-4 hover:bg-gray-50 transition-colors cursor-pointer group"
                          >
                            <div className="flex justify-between items-start mb-1">
                              <span className="text-[12px] font-black text-brand-black group-hover:text-brand-blue transition-colors">#{quote.id}</span>
                              <span className="text-[12px] font-black text-brand-black">{quote.amount} € HT</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px]">
                              <span className="text-brand-gray font-medium flex items-center gap-1">
                                <Clock size={12} /> {quote.date}
                              </span>
                              <span className={`font-black uppercase tracking-tighter ${quote.statusColor}`}>
                                {quote.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button className="w-full py-3 bg-brand-light-gray/50 hover:bg-brand-teal hover:text-white transition-all text-[11px] font-black tracking-[0.2em] flex items-center justify-center gap-2">
                        Faire une nouvelle demande <Plus size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : null}

            {!isLoggedIn && (
              <button
                onClick={onNavigateRegister}
                className="bg-brand-teal text-brand-white px-8 py-2.5 rounded-lg text-[13px] font-bold hover:bg-brand-blue transition-all shadow-sm"
              >
                {t.header.becomeClient}
              </button>
            )}
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        isLoggedIn={isLoggedIn}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigateHome={onNavigateHome}
        onNavigateCatalog={onNavigateCatalog}
        onNavigateBrands={onNavigateBrands}
        onNavigateServices={onNavigateServices}
        onNavigateSupports={onNavigateSupports}
        onNavigateContact={onNavigateContact}
        onNavigateDashboard={onNavigateDashboard}
        onNavigateBulkOrder={onNavigateBulkOrder}
        onNavigateQuotesList={onNavigateQuotesList}
        onLogout={onLogout || (() => {})}
      />
    </header>
  );
};

const BadgeCheck = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" />
  </svg>
);

export default Header;
