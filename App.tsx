
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from '././components/Hero';
import ProductSection from './components/ProductSection';
import Partners from './components/Partners';
import Services from './components/Services';
import SupportCards from './components/SupportCards';
import Footer from './components/Footer';
import Dashboard, { TabId } from './components/Dashboard';
import Checkout from './components/Checkout';
import Brands from './components/Brands';
import RepairService from './components/RepairService';
import PumpDefinition from './components/PumpDefinition';
import RepairRequest from './components/RepairRequest';
import CylinderRepairRequest from './components/CylinderRepairRequest';
import ProductDetail from './components/ProductDetail';
import Catalog from './components/Catalog';
import Contact from './components/Contact';
import Register from './components/Register';
import ExplodedViews from './components/ExplodedViews';
import BulkOrder from './components/BulkOrder';
import QuotesList from './components/QuotesList';
import MobileWishlistPage from './components/MobileWishlistPage';
import MobileCartPage from './components/MobileCartPage';
import MobileLoginPage from './components/MobileLoginPage';
import Recrutement from './components/Recrutement';
import SupportsOverview from './components/SupportsOverview';
import FAQ from './components/FAQ';
import ShippingInfo from './components/ShippingInfo';
import ForgotPasswordPopup from './components/ForgotPasswordPopup';
import EnterCodePopup from './components/EnterCodePopup';
import ResetPasswordPopup from './components/ResetPasswordPopup';
import SuccessResetPopup from './components/SuccessResetPopup';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';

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
