
import React, { useState, useMemo, lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';

// Composants chargés à la demande (code splitting)
const ProductSection = lazy(() => import('./components/ProductSection'));
const Partners = lazy(() => import('./components/Partners'));
const Services = lazy(() => import('./components/Services'));
const SupportCards = lazy(() => import('./components/SupportCards'));
const Dashboard = lazy(() => import('./components/Dashboard'));
const Checkout = lazy(() => import('./components/Checkout'));
const Brands = lazy(() => import('./components/Brands'));
const RepairService = lazy(() => import('./components/RepairService'));
const PumpDefinition = lazy(() => import('./components/PumpDefinition'));
const RepairRequest = lazy(() => import('./components/RepairRequest'));
const CylinderRepairRequest = lazy(() => import('./components/CylinderRepairRequest'));
const ProductDetail = lazy(() => import('./components/ProductDetail'));
const Catalog = lazy(() => import('./components/Catalog'));
const Contact = lazy(() => import('./components/Contact'));
const Register = lazy(() => import('./components/Register'));
const ExplodedViews = lazy(() => import('./components/ExplodedViews'));
const BulkOrder = lazy(() => import('./components/BulkOrder'));
const QuotesList = lazy(() => import('./components/QuotesList'));
const MobileWishlistPage = lazy(() => import('./components/MobileWishlistPage'));
const MobileCartPage = lazy(() => import('./components/MobileCartPage'));
const MobileLoginPage = lazy(() => import('./components/MobileLoginPage'));
const Recrutement = lazy(() => import('./components/Recrutement'));
const SupportsOverview = lazy(() => import('./components/SupportsOverview'));
const FAQ = lazy(() => import('./components/FAQ'));
const ShippingInfo = lazy(() => import('./components/ShippingInfo'));
const ForgotPasswordPopup = lazy(() => import('./components/ForgotPasswordPopup'));
const EnterCodePopup = lazy(() => import('./components/EnterCodePopup'));
const ResetPasswordPopup = lazy(() => import('./components/ResetPasswordPopup'));
const SuccessResetPopup = lazy(() => import('./components/SuccessResetPopup'));

// Import du type TabId depuis Dashboard (type-only, pas dans le bundle)
type TabId = 'dashboard' | 'history' | 'tracking' | 'navigation' | 'account' | 'enterprise';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [view, setView] = useState<'home' | 'dashboard' | 'checkout' | 'brands' | 'services' | 'pump-definition' | 'repair-request' | 'cylinder-repair-request' | 'product-detail' | 'catalog' | 'contact' | 'quote-detail' | 'quotes-list' | 'register' | 'exploded-views' | 'bulk-order' | 'recrutement' | 'supports' | 'faq' | 'shipping-info' | 'wishlist-page' | 'cart-page' | 'login-page'>('home');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedQuoteId, setSelectedQuoteId] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [resetFlowStep, setResetFlowStep] = useState<'none' | 'forgot' | 'code' | 'reset' | 'success'>('none');
  const [dashboardTab, setDashboardTab] = useState<TabId>('dashboard');
  
  const wishlistItems = useMemo(() => {
    return PRODUCTS.filter(p => wishlistIds.includes(p.id));
  }, [wishlistIds]);

  const toggleWishlist = (productId: string) => {
    if (!isLoggedIn) {
      setIsLoginPopupOpen(true);
      return;
    }
    setWishlistIds(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1, stockStatus: product.stock && product.stock > 10 ? 'in-stock' : product.stock && product.stock > 0 ? 'low-stock' : 'delay' }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCartItems(prev => prev.map(item =>
      item.id === productId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const clearCart = () => setCartItems([]);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setIsLoginPopupOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setWishlistIds([]);
    setCartItems([]);
    setView('home');
  };

  const navigateToDashboard = (tab: TabId = 'dashboard') => {
    if (isLoggedIn) {
      setDashboardTab(tab);
      setView('dashboard');
      window.scrollTo(0, 0);
    } else {
      setIsLoginPopupOpen(true);
    }
  };

  const navigateToHome = () => {
    setSelectedBrand(null);
    setSelectedQuoteId(null);
    setView('home');
    window.scrollTo(0, 0);
  };
  const navigateToCheckout = () => { setView('checkout'); window.scrollTo(0, 0); };
  const navigateToBrands = () => { setView('brands'); window.scrollTo(0, 0); };
  const navigateToBrand = (brandName: string) => {
    setSelectedBrand(brandName);
    setView('catalog');
    window.scrollTo(0, 0);
  };
  const navigateToServices = () => { setView('services'); window.scrollTo(0, 0); };
  const navigateToPumpDefinition = () => { setView('pump-definition'); window.scrollTo(0, 0); };
  const navigateToRepairRequest = () => { setView('repair-request'); window.scrollTo(0, 0); };
  const navigateToCylinderRepairRequest = () => { setView('cylinder-repair-request'); window.scrollTo(0, 0); };
  const navigateToProductDetail = (id: string) => {
    setSelectedProductId(id);
    setView('product-detail');
    window.scrollTo(0, 0);
  };
  const navigateToContact = () => { setView('contact'); window.scrollTo(0, 0); };
  const navigateToCatalog = () => {
    setSelectedBrand(null);
    setView('catalog');
    window.scrollTo(0, 0);
  };
  const navigateToRegister = () => { setView('register'); window.scrollTo(0, 0); };

  const navigateToExplodedViews = () => {
    if (isLoggedIn) {
      setView('exploded-views');
      window.scrollTo(0, 0);
    } else {
      setIsLoginPopupOpen(true);
    }
  };

  const navigateToBulkOrder = () => {
    if (isLoggedIn) {
      setView('bulk-order');
      window.scrollTo(0, 0);
    } else {
      setIsLoginPopupOpen(true);
    }
  };

  const navigateToQuoteDetail = (id: string) => {
    setSelectedQuoteId(id);
    setView('quote-detail');
    window.scrollTo(0, 0);
  };

  const navigateToQuotesList = () => {
    if (isLoggedIn) {
      setView('quotes-list');
      window.scrollTo(0, 0);
    } else {
      setIsLoginPopupOpen(true);
    }
  };

  const navigateToRecrutement = () => { window.open('https://recrutement.fetis.group/fr/secodi', '_blank'); };
  const navigateToFetisGroup = () => { window.open('https://fetis.group/', '_blank'); };
  const navigateToLinkedIn = () => { window.open('https://www.linkedin.com/company/secodi/posts/?feedView=all', '_blank'); };
  const navigateToFacebook = () => { window.open('https://www.facebook.com/profile.php?id=100078111033435', '_blank'); };
  const navigateToYouTube = () => { window.open('https://www.youtube.com/@secodi-france', '_blank'); };
  const navigateToSupports = () => { setView('supports'); window.scrollTo(0, 0); };
  const navigateToFAQ = () => { setView('faq'); window.scrollTo(0, 0); };
  const navigateToShipping = () => { setView('shipping-info'); window.scrollTo(0, 0); };

  const navigateToWishlistPage = () => { setView('wishlist-page'); window.scrollTo(0, 0); };
  const navigateToCartPage = () => { setView('cart-page'); window.scrollTo(0, 0); };
  const navigateToLoginPage = () => { setView('login-page'); window.scrollTo(0, 0); };

  const handleBrandClick = (brandName: string) => {
    setSelectedBrand(brandName);
    setView('catalog');
    window.scrollTo(0, 0);
  };

  const handleOpenLogin = () => {
    setIsLoginPopupOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-black bg-brand-white">
      <Header
        isLoggedIn={isLoggedIn}
        forceLoginOpen={isLoginPopupOpen}
        onLoginSuccess={handleLoginSuccess}
        onCloseLoginForce={() => setIsLoginPopupOpen(false)}
        onNavigateDashboard={() => navigateToDashboard()}
        onNavigateHome={navigateToHome}
        onNavigateCheckout={navigateToCheckout}
        onNavigateBrands={navigateToBrands}
        onNavigateToBrand={navigateToBrand}
        onNavigateServices={navigateToServices}
        onNavigateSupports={navigateToSupports}
        onNavigatePumpDefinition={navigateToPumpDefinition}
        onNavigateRepairRequest={navigateToRepairRequest}
        onNavigateCylinderRepairRequest={navigateToCylinderRepairRequest}
        onNavigateCatalog={navigateToCatalog}
        onNavigateContact={navigateToContact}
        onNavigateProductDetail={navigateToProductDetail}
        onNavigateQuoteDetail={navigateToQuoteDetail}
        onNavigateQuotesList={navigateToQuotesList}
        onNavigateRegister={navigateToRegister}
        onNavigateExplodedViews={navigateToExplodedViews}
        onNavigateBulkOrder={navigateToBulkOrder}
        wishlistItems={wishlistItems}
        onRemoveFromWishlist={toggleWishlist}
        activeView={view}
        onOpenForgotPassword={() => setResetFlowStep('forgot')}
        cartItems={cartItems}
        onRemoveFromCart={removeFromCart}
        onNavigateWishlistPage={navigateToWishlistPage}
        onNavigateCartPage={navigateToCartPage}
        onNavigateLoginPage={navigateToLoginPage}
        onLogout={handleLogout}
      />

      <Suspense fallback={<div className="flex-1 flex items-center justify-center py-20"><div className="w-8 h-8 border-4 border-brand-teal border-t-transparent rounded-full animate-spin" /></div>}>

      {resetFlowStep === 'forgot' && (
        <ForgotPasswordPopup onClose={() => setResetFlowStep('none')} onBackToLogin={() => setResetFlowStep('none')} onSendCode={() => setResetFlowStep('code')} />
      )}
      {resetFlowStep === 'code' && (
        <EnterCodePopup onClose={() => setResetFlowStep('none')} onContinue={() => setResetFlowStep('reset')} onResend={() => { }} />
      )}
      {resetFlowStep === 'reset' && (
        <ResetPasswordPopup onClose={() => setResetFlowStep('none')} onReset={() => setResetFlowStep('success')} />
      )}
      {resetFlowStep === 'success' && (
        <SuccessResetPopup onClose={() => setResetFlowStep('none')} onLogin={() => setResetFlowStep('none')} onHome={navigateToHome} />
      )}

      <main className="flex-1 bg-brand-white">
        {view === 'home' && (
          <>
            <Hero
              onNavigateCatalog={navigateToCatalog}
              onNavigateRegister={navigateToRegister}
              isLoggedIn={isLoggedIn}
            />
            <ProductSection
              onProductClick={navigateToProductDetail}
              onToggleWishlist={toggleWishlist}
              onSeeAll={navigateToCatalog}
              onLoginClick={handleOpenLogin}
              wishlistIds={wishlistIds}
              isLoggedIn={isLoggedIn}
              onAddToCart={addToCart}
            />
            <Partners />
            <Services
              onNavigateRepairRequest={navigateToRepairRequest}
              onNavigateProcess={navigateToServices}
            />
            <SupportCards />
          </>
        )}

        {view === 'catalog' && (
          <Catalog
            onProductClick={navigateToProductDetail}
            onToggleWishlist={toggleWishlist}
            onLoginClick={handleOpenLogin}
            wishlistIds={wishlistIds}
            isLoggedIn={isLoggedIn}
            filterBrand={selectedBrand}
            onAddToCart={addToCart}
          />
        )}

        {view === 'dashboard' && <Dashboard onLogout={handleLogout} initialTab={dashboardTab} />}
        {view === 'checkout' && (
          <Checkout
            onProductClick={navigateToProductDetail}
            items={cartItems}
            onRemoveItem={removeFromCart}
            onUpdateQty={updateCartQty}
            onClearCart={clearCart}
          />
        )}
        {view === 'quote-detail' && (
          <Checkout
            onProductClick={navigateToProductDetail}
            quoteId={selectedQuoteId}
            items={PRODUCTS.slice(0, 3).map(p => ({ ...p, quantity: 1, stockStatus: p.stock && p.stock > 10 ? 'in-stock' : p.stock && p.stock > 0 ? 'low-stock' : 'delay' }))}
          />
        )}
        {view === 'quotes-list' && (
          <QuotesList
            onQuoteClick={navigateToQuoteDetail}
            onNavigateHome={navigateToHome}
          />
        )}
        {view === 'brands' && <Brands onBrandClick={handleBrandClick} />}
        {view === 'services' && <RepairService onNavigateRepairRequest={navigateToRepairRequest} />}
        {view === 'pump-definition' && (
          <PumpDefinition
            onNavigateHome={navigateToHome}
            onNavigateSupports={navigateToSupports}
          />
        )}
        {view === 'repair-request' && (
          <RepairRequest
            onNavigateHome={navigateToHome}
            onNavigateSupports={navigateToSupports}
          />
        )}
        {view === 'cylinder-repair-request' && (
          <CylinderRepairRequest
            onNavigateHome={navigateToHome}
            onNavigateSupports={navigateToSupports}
          />
        )}
        {view === 'contact' && <Contact />}
        {view === 'register' && <Register onNavigateContact={navigateToContact} />}
        {view === 'recrutement' && <Recrutement />}
        {view === 'supports' && (
          <SupportsOverview
            isLoggedIn={isLoggedIn}
            onNavigateHome={navigateToHome}
            onNavigatePump={navigateToPumpDefinition}
            onNavigateRepair={navigateToRepairRequest}
            onNavigateCylinderRepair={navigateToCylinderRepairRequest}
            onNavigateExploded={navigateToExplodedViews}
            onLoginClick={handleOpenLogin}
          />
        )}
        {view === 'faq' && <FAQ onNavigateHome={navigateToHome} />}
        {view === 'shipping-info' && <ShippingInfo />}
        {view === 'exploded-views' && <ExplodedViews />}
        {view === 'bulk-order' && <BulkOrder onAddToCart={addToCart} onNavigateHome={navigateToHome} />}

        {/* Mobile full-screen pages */}
        {view === 'wishlist-page' && (
          <MobileWishlistPage
            items={wishlistItems}
            isLoggedIn={isLoggedIn}
            onBack={navigateToHome}
            onRemove={toggleWishlist}
            onProductClick={navigateToProductDetail}
            onAddAllToCart={() => {
              wishlistItems.forEach(item => addToCart(item));
            }}
          />
        )}
        {view === 'cart-page' && (
          <MobileCartPage
            items={cartItems}
            onBack={navigateToHome}
            onRemoveItem={removeFromCart}
            onUpdateQty={updateCartQty}
            onCheckout={navigateToCheckout}
          />
        )}
        {view === 'login-page' && (
          <MobileLoginPage
            onBack={navigateToHome}
            onLoginSuccess={handleLoginSuccess}
            onForgotPassword={() => setResetFlowStep('forgot')}
            onNavigateRegister={navigateToRegister}
          />
        )}

        {view === 'product-detail' && (
          <ProductDetail
            productId={selectedProductId || "1"}
            onBack={navigateToHome}
            onNavigateCatalog={navigateToCatalog}
            onToggleWishlist={toggleWishlist}
            onProductClick={navigateToProductDetail}
            onLoginClick={handleOpenLogin}
            wishlistIds={wishlistIds}
            isLoggedIn={isLoggedIn}
            onAddToCart={addToCart}
          />
        )}
      </main>

      </Suspense>

      <Footer
        onNavigateHome={navigateToHome}
        onNavigateCatalog={navigateToCatalog}
        onNavigateBrands={navigateToBrands}
        onNavigateServices={navigateToServices}
        onNavigateSupports={navigateToSupports}
        onNavigateContact={navigateToContact}
        onNavigateRecrutement={navigateToRecrutement}
        onNavigateDashboard={() => navigateToDashboard()}
        onNavigateTracking={() => navigateToDashboard('tracking')}
        onNavigateQuotes={navigateToQuotesList}
        onNavigateFAQ={navigateToFAQ}
        onNavigateShipping={navigateToShipping}
        onNavigateFetisGroup={navigateToFetisGroup}
        onNavigateLinkedIn={navigateToLinkedIn}
        onNavigateFacebook={navigateToFacebook}
        onNavigateYouTube={navigateToYouTube}
      />
    </div>
  );
};

export default App;
