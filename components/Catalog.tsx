
import React, { useState, useMemo } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Heart,
  Settings,
  Droplet,
  Zap,
  Filter,
  Layers,
  Link as LinkIcon,
  Plus,
  CheckCircle2,
  AlertCircle,
  Menu,
  ShieldCheck,
  CreditCard,
  Truck,
  Headphones,
  X,
  ArrowLeft
} from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface CatalogProps {
  onProductClick?: (id: string) => void;
  onToggleWishlist?: (productId: string) => void;
  onLoginClick?: () => void;
  wishlistIds?: string[];
  isLoggedIn?: boolean;
  filterBrand?: string | null;
  onAddToCart?: (product: Product) => void;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'Pompes hydrauliques': <Zap size={14} />,
  'Vérins': <Plus size={14} />,
  'Moteurs hydrauliques': <Settings size={14} />,
  'Distributeurs': <Layers size={14} />,
  'Filtres': <Filter size={14} />,
  'Flexibles': <Droplet size={14} />,
  'Raccords': <LinkIcon size={14} />,
  'Joints': <Layers size={14} />,
  'Pièces moteur': <Settings size={14} />,
  'Autres accessoires': <Plus size={14} />,
};

const Catalog: React.FC<CatalogProps> = ({
  onProductClick,
  onToggleWishlist,
  onLoginClick,
  wishlistIds = [],
  isLoggedIn = false,
  filterBrand = null,
  onAddToCart
}) => {
  const { t } = useLanguage();
  // État pour la catégorie sélectionnée
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  // État pour les filtres de marque
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  // État pour les filtres de type de produit
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>([]);
  // État pour les filtres de disponibilité
  const [selectedStockStatuses, setSelectedStockStatuses] = useState<string[]>([]);
  // État pour les onglets (quand pas de catégorie sélectionnée)
  const [activeTab, setActiveTab] = useState<'nouveautes' | 'meilleures-ventes' | 'promotions'>('nouveautes');

  const displayProducts = filterBrand
    ? PRODUCTS.filter(p => p.brand.toLowerCase() === filterBrand.toLowerCase())
    : PRODUCTS;

  const uniqueCategories = Array.from(new Set(displayProducts.map(p => p.category)));

  const defaultCategories = [
    'Pompes hydrauliques', 'Vérins', 'Moteurs hydrauliques', 'Distributeurs',
    'Filtres', 'Flexibles', 'Raccords', 'Autres accessoires'
  ];

  const categoriesToShow = filterBrand ? uniqueCategories : defaultCategories;

  // Helper pour déterminer le statut de stock d'un produit
  const getProductStockStatus = (p: Product): string => {
    if (p.stockStatus === 'not-stocked') return 'not-stocked';
    if (p.stock && p.stock > 0) return 'in-stock';
    return 'on-order';
  };

  // Filtrer les produits selon la catégorie, les marques, les types, la dispo et l'onglet actif
  const filteredProducts = useMemo(() => {
    let products = displayProducts;

    if (selectedCategory) {
      products = products.filter(p => p.category === selectedCategory);

      if (selectedBrands.length > 0) {
        products = products.filter(p => selectedBrands.includes(p.brand));
      }

      if (selectedProductTypes.length > 0) {
        products = products.filter(p => p.productType && selectedProductTypes.includes(p.productType));
      }

      if (selectedStockStatuses.length > 0) {
        products = products.filter(p => selectedStockStatuses.includes(getProductStockStatus(p)));
      }
    } else {
      switch (activeTab) {
        case 'meilleures-ventes':
          products = [...products].sort((a, b) => (b.stock || 0) - (a.stock || 0));
          break;
        case 'promotions':
          products = [...products].sort((a, b) => (a.price || 0) - (b.price || 0));
          break;
        case 'nouveautes':
        default:
          break;
      }
    }

    return products;
  }, [displayProducts, selectedCategory, selectedBrands, selectedProductTypes, selectedStockStatuses, activeTab]);

  // Obtenir les marques disponibles pour la catégorie sélectionnée
  const availableBrands = useMemo(() => {
    const productsInCategory = selectedCategory
      ? displayProducts.filter(p => p.category === selectedCategory)
      : displayProducts;
    return Array.from(new Set(productsInCategory.map(p => p.brand))).sort();
  }, [displayProducts, selectedCategory]);

  // Obtenir les types de produits disponibles (tient compte des marques sélectionnées)
  const availableProductTypes = useMemo(() => {
    if (!selectedCategory) return [];
    let products = displayProducts.filter(p => p.category === selectedCategory);
    if (selectedBrands.length > 0) {
      products = products.filter(p => selectedBrands.includes(p.brand));
    }
    return Array.from(new Set(products.map(p => p.productType).filter(Boolean) as string[])).sort();
  }, [displayProducts, selectedCategory, selectedBrands]);

  // Pagination
  const PRODUCTS_PER_PAGE = 8;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  // Sélectionner une catégorie
  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setSelectedBrands([]);
    setSelectedProductTypes([]);
    setSelectedStockStatuses([]);
    setCurrentPage(1);
  };

  // Retour à toutes les catégories
  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedBrands([]);
    setSelectedProductTypes([]);
    setSelectedStockStatuses([]);
    setCurrentPage(1);
  };

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
    setSelectedProductTypes([]);
    setCurrentPage(1);
  };

  const handleProductTypeToggle = (type: string) => {
    setSelectedProductTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
    setCurrentPage(1);
  };

  const handleStockStatusToggle = (status: string) => {
    setSelectedStockStatuses(prev =>
      prev.includes(status)
        ? prev.filter(s => s !== status)
        : [...prev, status]
    );
    setCurrentPage(1);
  };

  const handleClearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedProductTypes([]);
    setSelectedStockStatuses([]);
    setCurrentPage(1);
  };

  const hasActiveFilters = selectedBrands.length > 0 || selectedProductTypes.length > 0 || selectedStockStatuses.length > 0;

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  // Get products for current page
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  return (
    <div className="bg-brand-white animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          <aside className="w-full lg:w-[280px] shrink-0 lg:sticky lg:top-8 lg:self-start space-y-4">
            {/* Bloc Catégories */}
            <div>
              <div className="bg-brand-blue text-brand-white px-5 py-4 rounded-t-[5px] flex items-center gap-3">
                <Menu size={20} strokeWidth={2.5} />
                <span className="font-black text-[14px] uppercase tracking-wider">
                  {selectedCategory ? 'Catégorie' : 'Catégories'}
                </span>
              </div>
              <div className="bg-brand-white border-x border-b border-brand-light-gray rounded-b-[5px] overflow-hidden shadow-sm">
                {selectedCategory ? (
                  // Afficher uniquement la catégorie sélectionnée avec bouton retour
                  <>
                    <button
                      onClick={handleBackToCategories}
                      className="w-full flex items-center gap-3 px-5 py-3 text-[12px] text-brand-blue hover:bg-gray-50 transition-colors border-b border-brand-light-gray"
                    >
                      <ArrowLeft size={14} />
                      <span className="font-bold tracking-wider">Toutes les catégories</span>
                    </button>
                    <div className="w-full flex items-center justify-between px-5 py-3.5 text-[13px] bg-brand-blue/5 text-brand-blue">
                      <div className="flex items-center gap-3">
                        <span className="text-brand-blue">
                          {CATEGORY_ICONS[selectedCategory] || <Plus size={14} />}
                        </span>
                        <span className="font-bold">{selectedCategory}</span>
                      </div>
                      <CheckCircle2 size={14} className="text-brand-teal" />
                    </div>
                  </>
                ) : (
                  // Afficher toutes les catégories
                  categoriesToShow.map((cat, i) => (
                    <button
                      key={i}
                      onClick={() => handleCategoryClick(cat)}
                      className="w-full flex items-center justify-between px-5 py-3.5 text-[13px] text-brand-black hover:bg-gray-50 hover:text-brand-blue transition-colors border-b border-brand-light-gray last:border-0 group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-gray-400 group-hover:text-brand-blue transition-colors">
                          {CATEGORY_ICONS[cat] || <Plus size={14} />}
                        </span>
                        <span className="font-medium">{cat}</span>
                      </div>
                      <ChevronRight size={14} className="text-gray-300" />
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Bloc Filtres - Affiché uniquement quand une catégorie est sélectionnée */}
            {selectedCategory && (
              <div className="animate-in slide-in-from-top-2 duration-300 space-y-3">
                {/* Header Filtres */}
                <div className="bg-brand-teal text-brand-white px-5 py-4 rounded-[5px] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Filter size={18} strokeWidth={2.5} />
                    <span className="font-black text-[14px] uppercase tracking-wider">
                      Filtres
                    </span>
                  </div>
                  {hasActiveFilters && (
                    <button
                      onClick={handleClearAllFilters}
                      className="text-[10px] font-bold tracking-wider opacity-80 hover:opacity-100 transition-opacity"
                    >
                      Tout effacer
                    </button>
                  )}
                </div>

                {/* Section Marques - masquée si filterBrand est défini */}
                {!filterBrand && availableBrands.length > 0 && (
                  <div className="bg-brand-white border border-brand-light-gray rounded-[5px] overflow-hidden shadow-sm">
                    <div className="px-5 py-3 border-b border-brand-light-gray bg-gray-50">
                      <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
                        Marques
                      </span>
                    </div>
                    <div className="max-h-[200px] overflow-y-auto">
                      {availableBrands.map((brand, i) => (
                        <button
                          key={i}
                          onClick={() => handleBrandToggle(brand)}
                          className={`w-full flex items-center gap-3 px-5 py-3 text-[13px] transition-colors border-b border-brand-light-gray last:border-0 ${selectedBrands.includes(brand)
                            ? 'bg-brand-teal/5 text-brand-teal'
                            : 'text-brand-black hover:bg-gray-50'
                            }`}
                        >
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${selectedBrands.includes(brand)
                            ? 'border-brand-teal bg-brand-teal'
                            : 'border-gray-300'
                            }`}>
                            {selectedBrands.includes(brand) && (
                              <CheckCircle2 size={10} className="text-white" />
                            )}
                          </div>
                          <span className="font-medium">{brand}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Section Type de produit */}
                {availableProductTypes.length > 0 && (
                  <div className="bg-brand-white border border-brand-light-gray rounded-[5px] overflow-hidden shadow-sm">
                    <div className="px-5 py-3 border-b border-brand-light-gray bg-gray-50">
                      <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
                        Type de produit
                      </span>
                    </div>
                    <div className="max-h-[200px] overflow-y-auto">
                      {availableProductTypes.map((type, i) => (
                        <button
                          key={i}
                          onClick={() => handleProductTypeToggle(type)}
                          className={`w-full flex items-center gap-3 px-5 py-3 text-[13px] transition-colors border-b border-brand-light-gray last:border-0 ${selectedProductTypes.includes(type)
                            ? 'bg-brand-teal/5 text-brand-teal'
                            : 'text-brand-black hover:bg-gray-50'
                            }`}
                        >
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${selectedProductTypes.includes(type)
                            ? 'border-brand-teal bg-brand-teal'
                            : 'border-gray-300'
                            }`}>
                            {selectedProductTypes.includes(type) && (
                              <CheckCircle2 size={10} className="text-white" />
                            )}
                          </div>
                          <span className="font-medium">{type}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Section Disponibilité */}
                <div className="bg-brand-white border border-brand-light-gray rounded-[5px] overflow-hidden shadow-sm">
                  <div className="px-5 py-3 border-b border-brand-light-gray bg-gray-50">
                    <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
                      Disponibilité
                    </span>
                  </div>
                  <div>
                    {[
                      { value: 'in-stock', label: 'En stock', color: 'text-emerald-500' },
                      { value: 'on-order', label: 'Sur commande', color: 'text-amber-500' },
                      { value: 'not-stocked', label: 'Non stocké', color: 'text-red-500' }
                    ].map((status, i) => (
                      <button
                        key={i}
                        onClick={() => handleStockStatusToggle(status.value)}
                        className={`w-full flex items-center gap-3 px-5 py-3 text-[13px] transition-colors border-b border-brand-light-gray last:border-0 ${selectedStockStatuses.includes(status.value)
                          ? 'bg-brand-teal/5 text-brand-teal'
                          : 'text-brand-black hover:bg-gray-50'
                          }`}
                      >
                        <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${selectedStockStatuses.includes(status.value)
                          ? 'border-brand-teal bg-brand-teal'
                          : 'border-gray-300'
                          }`}>
                          {selectedStockStatuses.includes(status.value) && (
                            <CheckCircle2 size={10} className="text-white" />
                          )}
                        </div>
                        <span className="font-medium">{status.label}</span>
                        <span className={`ml-auto ${status.color}`}>●</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </aside>

          <main className="flex-1 max-w-5xl">
            <div className="relative rounded-[5px] overflow-hidden h-[340px] mb-8 bg-black shadow-xl group">
              {filterBrand === 'Bosch' ? (
                <div className="relative w-full h-full">
                  <video
                    src="/assets/videos/bosch-rexroth-video.mp4"
                    controls
                    className="w-full h-full object-cover"
                    autoPlay
                  />
                  <button
                    onClick={() => window.scrollTo(0, 0)}
                    className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded z-10"
                  >
                    Fermer
                  </button>
                </div>
              ) : filterBrand === 'Carraro' ? (
                <div className="relative w-full h-full">
                  <video
                    src="/assets/videos/carraro-new.mp4"
                    controls
                    className="w-full h-full object-cover"
                    autoPlay
                  />
                  <button
                    onClick={() => window.scrollTo(0, 0)}
                    className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded z-10"
                  >
                    Fermer
                  </button>
                </div>
              ) : filterBrand === 'Donaldson' ? (
                <div className="relative w-full h-full">
                  <video
                    src="/assets/videos/donaldson-video.mp4"
                    controls
                    className="w-full h-full object-cover"
                    autoPlay
                  />
                  <button
                    onClick={() => window.scrollTo(0, 0)}
                    className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded z-10"
                  >
                    Fermer
                  </button>
                </div>
              ) : filterBrand === 'Allison' ? (
                <div className="relative w-full h-full">
                  <video
                    src="/assets/videos/Dana_compressed.mp4"
                    controls
                    className="w-full h-full object-cover"
                    autoPlay
                  />
                  <button
                    onClick={() => window.scrollTo(0, 0)}
                    className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded z-10"
                  >
                    Fermer
                  </button>
                </div>
              ) : filterBrand === 'Hydac' ? (
                <div className="relative w-full h-full">
                  <img
                    src="/assets/hydac-hero.jpg"
                    alt="Hydac - Pièces hydrauliques"
                    className="w-full h-full object-cover"
                    width="1400"
                    height="340"
                  />
                </div>
              ) : filterBrand ? (
                <>
                  <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-70 scale-105 group-hover:scale-100 transition-transform duration-1000">
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-mechanical-gears-and-machinery-in-motion-41258-large.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/60 via-brand-blue/20 to-transparent flex flex-col justify-center px-12 text-brand-white">
                    <span className="text-brand-teal font-black text-[12px] uppercase tracking-[0.4em] mb-3">EXCLUSIVITÉ WEB</span>
                    <h1 className="text-4xl font-black mb-6 tracking-tight leading-[1.1] max-w-xl uppercase">
                      Solutions {filterBrand}<br />Hautes Performances
                    </h1>
                    <button className="bg-brand-teal text-brand-white px-10 py-4 rounded-[5px] font-black text-[12px] w-fit shadow-2xl hover:bg-brand-blue transition-all tracking-widest">
                      Voir la sélection
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1400" alt="Machines hydrauliques industrielles" className="absolute inset-0 w-full h-full object-cover" width="1400" height="340" loading="eager" />
                  <div className="absolute inset-0 bg-brand-blue/60 flex flex-col justify-center px-12 text-brand-white">
                    <span className="text-brand-teal font-black text-sm uppercase tracking-[0.2em] mb-2">Exclusivité Web</span>
                    <h1 className="text-3xl font-black mb-4 tracking-tight leading-none max-w-lg">
                      Solutions Hydrauliques Hautes Performances
                    </h1>
                    <button className="bg-brand-teal text-brand-white px-10 py-3.5 rounded-[5px] font-bold text-[13px] w-fit shadow-xl hover:bg-brand-blue transition-all">
                      Voir la sélection
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="bg-brand-white border border-brand-light-gray rounded-[6px] shadow-sm mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 px-4 py-3">
                {[
                  {
                    icon: <ShieldCheck size={18} className="text-brand-blue" />,
                    title: '100% Satisfaction',
                    subtitle: 'Garantie incluse'
                  },
                  {
                    icon: <CreditCard size={18} className="text-brand-blue" />,
                    title: 'Paiement Sécurisé',
                    subtitle: 'Cartes & Virements'
                  },
                  {
                    icon: <Truck size={18} className="text-brand-blue" />,
                    title: 'Livraison Rapide',
                    subtitle: 'Sous 24/48h'
                  },
                  {
                    icon: <Headphones size={18} className="text-brand-blue" />,
                    title: 'Support Expert',
                    subtitle: 'Conseils techniques'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 border-b border-brand-light-gray/60 pb-3 last:border-none last:pb-0 lg:border-b-0 lg:pb-0">
                    <div className="w-7 h-7 rounded-full bg-brand-blue/5 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-brand-black leading-tight">{item.title}</p>
                      <p className="text-[9px] text-brand-gray font-medium">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Barre Nouveautés / Meilleures Ventes / Promotions - Visible uniquement sans catégorie sélectionnée */}
            {!selectedCategory && (
              <div className="bg-brand-blue rounded-[6px] overflow-hidden shadow-sm mb-10">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 px-6 py-3">
                  <div className="flex items-center gap-6 text-brand-white text-[11px] font-black uppercase tracking-wide">
                    {[
                      { id: 'nouveautes' as const, label: 'Nouveautés' },
                      { id: 'meilleures-ventes' as const, label: 'Meilleures Ventes' },
                      { id: 'promotions' as const, label: 'Promotions' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => handleTabChange(tab.id)}
                        className={`transition-colors cursor-pointer ${activeTab === tab.id ? 'border-b-2 border-brand-teal pb-2 text-brand-white' : 'text-brand-white/80 hover:text-brand-white'}`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Barre de filtres actifs - Visible uniquement avec catégorie sélectionnée */}
            {selectedCategory && (
              <div className="bg-gray-50 border border-gray-200 rounded-[6px] px-4 py-3 mb-6 flex flex-wrap items-center gap-2 animate-in fade-in duration-200">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mr-2">Filtres actifs :</span>

                <span className="inline-flex items-center gap-1.5 bg-brand-blue text-white px-3 py-1.5 rounded-full text-[11px] font-bold">
                  {selectedCategory}
                  <button onClick={handleBackToCategories} aria-label="Retirer le filtre catégorie" className="hover:bg-white/20 rounded-full p-1">
                    <X size={12} />
                  </button>
                </span>

                {filterBrand && (
                  <span className="inline-flex items-center gap-1.5 bg-brand-teal text-white px-3 py-1.5 rounded-full text-[11px] font-bold">
                    {filterBrand}
                  </span>
                )}

                {selectedBrands.map((brand: string) => (
                  <span key={brand} className="inline-flex items-center gap-1.5 bg-brand-teal text-white px-3 py-1.5 rounded-full text-[11px] font-bold">
                    {brand}
                    <button onClick={() => handleBrandToggle(brand)} className="hover:bg-white/20 rounded-full p-0.5">
                      <X size={12} />
                    </button>
                  </span>
                ))}

                {selectedProductTypes.map((type: string) => (
                  <span key={type} className="inline-flex items-center gap-1.5 bg-purple-500 text-white px-3 py-1.5 rounded-full text-[11px] font-bold">
                    {type}
                    <button onClick={() => handleProductTypeToggle(type)} className="hover:bg-white/20 rounded-full p-0.5">
                      <X size={12} />
                    </button>
                  </span>
                ))}

                {selectedStockStatuses.map((status: string) => {
                  const label = status === 'in-stock' ? 'En stock' : status === 'on-order' ? 'Sur commande' : 'Non stocké';
                  return (
                    <span key={status} className="inline-flex items-center gap-1.5 bg-amber-500 text-white px-3 py-1.5 rounded-full text-[11px] font-bold">
                      {label}
                      <button onClick={() => handleStockStatusToggle(status)} className="hover:bg-white/20 rounded-full p-0.5">
                        <X size={12} />
                      </button>
                    </span>
                  );
                })}

                <button
                  onClick={handleClearAllFilters}
                  className="ml-auto text-[11px] font-bold text-gray-500 hover:text-brand-red transition-colors uppercase tracking-wider"
                >
                  Tout effacer
                </button>
              </div>
            )}

            {/* Titre de la section */}
            <div className="mb-6">
              <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">
                {selectedCategory || (activeTab === 'nouveautes' ? 'Nouveautés' : activeTab === 'meilleures-ventes' ? 'Meilleures Ventes' : 'Promotions')}
              </h2>
              <p className="text-[12px] text-gray-500 mt-1">
                {filteredProducts.length} {filteredProducts.length > 1 ? t.catalog.productsFound : t.catalog.productFound}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {paginatedProducts.map((p) => {
                const isLiked = wishlistIds.includes(p.id);
                return (
                  <div key={p.id} className="group flex flex-col bg-white border border-brand-light-gray rounded-[5px] p-3 hover:shadow-2xl transition-all relative cursor-pointer" onClick={() => onProductClick?.(p.id)}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist?.(p.id);
                      }}
                      aria-label={isLiked ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                      className={`absolute top-3 right-3 transition-colors z-20 w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 ${isLiked ? 'text-brand-red' : 'text-brand-teal/30 hover:text-brand-teal'}`}
                    >
                      <Heart size={18} className={isLiked ? 'fill-brand-red' : ''} />
                    </button>

                    <div className="h-40 flex items-center justify-center mb-4 p-3 border border-brand-light-gray rounded-[3px] bg-white group-hover:border-brand-teal/20 transition-colors">
                      <img src={p.image} alt={p.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" width="140" height="140" loading="lazy" />
                    </div>

                    <div className="flex-1 flex flex-col items-center text-center">
                      <h3 className="text-[11px] font-black text-brand-black mb-3 px-1 line-clamp-2 leading-snug h-9 tracking-tighter">
                        {p.name}
                      </h3>
                      <div className="space-y-0.5 mb-4">
                        <p className="text-[9px] text-gray-400 font-medium">{t.catalog.absolute} : <span className="text-brand-black font-black">{p.absolute}</span></p>
                        <p className="text-[9px] text-gray-400 font-medium">{t.catalog.supplier} : <span className="text-brand-black font-black">{p.brand}</span></p>
                      </div>

                      <div className="mb-4">
                        {!isLoggedIn ? (
                          <p className="text-[11px] text-gray-400 font-medium">{t.catalog.loginToSeePrice}</p>
                        ) : (
                          <div className="flex flex-col items-center">
                            {p.price != null ? (
                              <p className="text-lg font-black text-brand-blue mb-1">
                                {p.price.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} € HT
                              </p>
                            ) : (
                              <p className="text-[11px] text-amber-600 font-bold mb-1">{t.catalog.contactForPrice}</p>
                            )}
                            <div className={`flex items-center gap-1.5 text-[9px] font-bold ${
                              p.stockStatus === 'not-stocked' ? 'text-gray-400' :
                              p.stock && p.stock > 0 ? 'text-emerald-500' : 'text-brand-red'
                            }`}>
                              {p.stockStatus === 'not-stocked' ? (
                                <><AlertCircle size={11} />{t.catalog.notStocked}</>
                              ) : p.stock && p.stock > 0 ? (
                                <><CheckCircle2 size={11} />{t.catalog.inStock}</>
                              ) : (
                                <><AlertCircle size={11} />{t.catalog.onOrder}</>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isLoggedIn) {
                            onLoginClick?.();
                          } else if (p.price != null && onAddToCart) {
                            onAddToCart(p);
                          }
                        }}
                        className={`w-full py-2.5 rounded-[5px] text-[10px] font-black tracking-[0.2em] transition-all mt-auto shadow-sm ${
                          isLoggedIn && p.price == null
                            ? 'bg-amber-500 text-white hover:bg-amber-600'
                            : 'bg-brand-teal text-white hover:bg-brand-blue'
                        }`}
                      >
                        {!isLoggedIn ? t.catalog.seePrice : p.price != null ? t.catalog.addToCart : t.catalog.contactUs}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Message si aucun produit */}
            {paginatedProducts.length === 0 && (
              <div className="text-center py-20">
                <div className="text-gray-300 mb-4">
                  <Filter size={48} className="mx-auto" />
                </div>
                <p className="text-gray-500 font-bold">{t.catalog.noProductFound}</p>
                <p className="text-gray-400 text-sm mt-1">{t.catalog.tryModifyFilters}</p>
                <button
                  onClick={handleBackToCategories}
                  className="mt-4 px-6 py-2 bg-brand-teal text-white rounded-lg text-sm font-bold hover:bg-brand-blue transition-colors"
                >
                  {t.catalog.resetFilters}
                </button>
              </div>
            )}
          </main>
        </div>

        {/* Pagination - Full width spanning sidebar to products */}
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-[280px] shrink-0"></aside>
          <main className="flex-1 max-w-5xl">
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mb-4">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={`flex items-center gap-1 px-4 py-2 rounded text-[13px] font-medium transition-all ${currentPage === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
            >
              <ChevronLeft size={16} />
              Précédent
            </button>

            <div className="flex items-center gap-1">
              {(() => {
                const pages = [];
                const showMax = 10;

                if (totalPages <= showMax) {
                  // Afficher toutes les pages si <= 10
                  for (let i = 1; i <= totalPages; i++) {
                    pages.push(i);
                  }
                } else {
                  // Logique pour afficher les pages avec ellipsis
                  if (currentPage <= 5) {
                    for (let i = 1; i <= 7; i++) pages.push(i);
                    pages.push('...');
                    pages.push(totalPages);
                  } else if (currentPage >= totalPages - 4) {
                    pages.push(1);
                    pages.push('...');
                    for (let i = totalPages - 6; i <= totalPages; i++) pages.push(i);
                  } else {
                    pages.push(1);
                    pages.push('...');
                    for (let i = currentPage - 2; i <= currentPage + 2; i++) pages.push(i);
                    pages.push('...');
                    pages.push(totalPages);
                  }
                }

                return pages.map((page, idx) =>
                  page === '...' ? (
                    <span key={`ellipsis-${idx}`} className="px-2 text-gray-400">...</span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page as number)}
                      className={`w-9 h-9 rounded text-[13px] font-medium transition-all ${currentPage === page
                        ? 'bg-brand-blue text-white'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                        }`}
                    >
                      {page}
                    </button>
                  )
                );
              })()}
            </div>

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={`flex items-center gap-1 px-4 py-2 rounded text-[13px] font-medium transition-all ${currentPage === totalPages
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
            >
              Suivant
              <ChevronRight size={16} />
            </button>
              </div>
            )}

            {/* Info pagination */}
            {filteredProducts.length > 0 && (
              <div className="text-center text-[13px] text-gray-500 mb-8">
                Affichage de {((currentPage - 1) * PRODUCTS_PER_PAGE) + 1} à {Math.min(currentPage * PRODUCTS_PER_PAGE, filteredProducts.length)} sur {filteredProducts.length} produits
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
