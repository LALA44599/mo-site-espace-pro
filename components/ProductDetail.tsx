
import React, { useState, useMemo } from 'react';
import {
  ChevronRight,
  Heart,
  Share2,
  Printer,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
  Circle,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ProductDetailProps {
  productId: string;
  onBack?: () => void;
  onNavigateCatalog?: () => void;
  onToggleWishlist?: (id: string) => void;
  onProductClick?: (id: string) => void;
  onLoginClick?: () => void;
  wishlistIds?: string[];
  isLoggedIn?: boolean;
  onAddToCart?: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({
  productId,
  onBack,
  onNavigateCatalog,
  onToggleWishlist,
  onProductClick,
  onLoginClick,
  wishlistIds = [],
  isLoggedIn = false,
  onAddToCart
}) => {
  const { t } = useLanguage();
  const [qty, setQty] = useState(1);
  const product = useMemo(() => PRODUCTS.find(p => p.id === productId) || PRODUCTS[0], [productId]);
  const isLiked = wishlistIds.includes(product.id);

  const specs = [
    { label: 'Débit nominal', value: '120 L/min' },
    { label: 'Pression maximale', value: '350 bar' },
    { label: 'Vitesse de rotation', value: '500 - 2500 tr/min' },
    { label: 'Type d\'arbre', value: 'Cannelé, 8 dents' },
    { label: 'Matière du corps', value: 'Fonte' },
    { label: 'Poids', value: '14.5 kg' },
  ];

  // Produits associés : même catégorie ou même marque, excluant le produit actuel
  const relatedProducts = useMemo(() => {
    return PRODUCTS
      .filter(p => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
      .slice(0, 4);
  }, [product]);

  return (
    <div className="bg-white min-h-screen pb-20 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-10">
          <span className="cursor-pointer hover:text-brand-blue transition-colors" onClick={onBack}>Accueil</span>
          <ChevronRight size={12} />
          <span className="cursor-pointer hover:text-brand-blue transition-colors" onClick={onNavigateCatalog}>Catalogue</span>
          <ChevronRight size={12} />
          <span className="cursor-pointer hover:text-brand-blue transition-colors" onClick={onNavigateCatalog}>{product.category}</span>
          <ChevronRight size={12} />
          <span className="font-bold text-gray-900 uppercase">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] border border-gray-100 rounded-[5px] flex items-center justify-center p-12 bg-white shadow-sm overflow-hidden group">
              <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <h1 className="text-2xl font-black text-gray-900 mb-4 leading-tight uppercase tracking-tight">{product.name}</h1>

            <div className="space-y-1 text-[12px] text-gray-500 mb-6">
              <p>Absolu : <span className="text-gray-900 font-bold">{product.absolute}</span></p>
              <p>Fournisseur : <span className="text-gray-900 font-bold">{product.brand}</span></p>
              {isLoggedIn && <p className="text-brand-blue font-bold">GTIN : <span className="uppercase bg-brand-blue/10 px-2 py-0.5 rounded">{product.gtin}</span></p>}
            </div>

            <div className="flex items-center gap-8 mb-8 border-b border-gray-50 pb-6">
              <div className={`flex items-center gap-1.5 text-[11px] font-bold uppercase ${
                product.stockStatus === 'not-stocked' ? 'text-gray-400' :
                product.stock && product.stock > 0 ? 'text-emerald-500' : 'text-brand-red'
              }`}>
                <Circle size={8} fill="currentColor" />
                {product.stockStatus === 'not-stocked' ? t.productSection.notStocked :
                 product.stock && product.stock > 0 ? t.productSection.inStock : t.productSection.onOrder}
              </div>
              {product.stockStatus !== 'not-stocked' && (
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 uppercase">
                  <Truck size={16} /> {t.header.expressDelivery}
                </div>
              )}
            </div>

            {isLoggedIn ? (
              product.price != null ? (
                <div className="mb-8">
                  <span className="text-[13px] font-bold text-gray-500 uppercase">{t.catalog.supplier === 'Supplier' ? 'Unit price: ' : 'Prix unitaire : '}</span>
                  <span className="text-3xl font-black text-brand-blue">{product.price.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} € HT</span>
                </div>
              ) : (
                <div className="mb-8 bg-amber-50 p-4 rounded-[5px] border border-amber-200 text-[13px] text-amber-700 font-bold text-center">
                  {t.productSection.contactForPrice}
                </div>
              )
            ) : (
              <div className="mb-8 bg-[#f2f5f8] p-4 rounded-[5px] border border-gray-100 text-[12px] text-gray-500 text-center">{t.productSection.loginToSeePrice}</div>
            )}

            <p className="text-[13px] text-gray-500 leading-relaxed mb-8">{product.description}</p>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-gray-200 rounded-[5px] overflow-hidden bg-white">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-12 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors"><Minus size={16} /></button>
                <input type="text" readOnly value={qty} className="w-12 h-12 text-center font-black text-gray-900 text-sm border-x border-gray-200" />
                <button onClick={() => setQty(qty + 1)} className="w-10 h-12 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors"><Plus size={16} /></button>
              </div>
              <button
                onClick={(e) => {
                  if (!isLoggedIn) {
                    onLoginClick?.();
                  } else if (product.price != null && onAddToCart) {
                    for (let i = 0; i < qty; i++) onAddToCart(product);
                  }
                }}
                className={`flex-1 h-12 rounded-[5px] font-black text-[12px] flex items-center justify-center gap-3 transition-all shadow-md tracking-wider ${
                  isLoggedIn && product.price == null
                    ? 'bg-amber-500 text-white hover:bg-amber-600'
                    : 'bg-brand-teal text-white hover:bg-[#38b19a]'
                }`}
              >
                <ShoppingCart size={18} />
                {!isLoggedIn ? t.productSection.seePrice : product.price != null ? t.productSection.addToCart : t.productSection.contactUs}
              </button>
            </div>

            <div className="flex gap-6 border-t border-gray-100 pt-6">
              <button onClick={() => onToggleWishlist?.(product.id)} className={`flex items-center gap-2 text-[11px] font-bold transition-colors ${isLiked ? 'text-brand-red' : 'text-gray-500 hover:text-brand-blue'}`}>
                <Heart size={16} className={isLiked ? 'fill-brand-red' : ''} /> Mes Favoris
              </button>
              <button className="flex items-center gap-2 text-[11px] font-bold text-gray-500 hover:text-brand-blue transition-colors"><Printer size={16} /> Imprimer fiche</button>
              <button className="flex items-center gap-2 text-[11px] font-bold text-gray-500 hover:text-brand-blue transition-colors"><Share2 size={16} /> Partager</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-stretch">
          <div className="lg:col-span-8">
            <h2 className="text-[15px] font-black text-gray-900 mb-6 uppercase tracking-widest border-b-2 border-brand-blue w-fit pb-1">Spécifications Techniques</h2>
            <div className="border border-gray-100 rounded-[5px] overflow-hidden shadow-sm">
              <table className="w-full text-left text-[13px]">
                <tbody className="divide-y divide-gray-50">
                  {specs.map((spec, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}>
                      <td className="px-8 py-5 font-black text-gray-900 w-1/3 uppercase tracking-tighter">{spec.label}</td>
                      <td className="px-8 py-5 text-gray-500 font-medium">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-brand-blue rounded-[10px] p-10 text-brand-white text-center shadow-xl h-full flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border-4 border-brand-white/20 mb-8 overflow-hidden shadow-inner flex-shrink-0">
                <img src="https://i.pravatar.cc/150?img=12" alt="Conseiller Technique" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-[14px] font-black mb-6 uppercase tracking-tight leading-tight">Besoin d'un conseil technique ?</h3>
              <p className="text-[12px] opacity-80 leading-relaxed mb-10 font-medium">Notre équipe technique est à votre disposition pour toute demande concernant un devis, un produit, un conseil etc.</p>
              <div className="w-full space-y-4 mt-auto">
                <div className="bg-white text-brand-blue py-3.5 rounded-[5px] font-black text-[14px] shadow-md flex items-center justify-center gap-3"><Phone size={18} /> 02.40.95.13.13</div>
                <a href="mailto:contact.ht@secodi.fr" className="bg-transparent border border-brand-white/30 text-brand-white py-3.5 rounded-[5px] font-bold text-[13px] hover:bg-brand-white/10 transition-all flex items-center justify-center gap-3"><Mail size={18} /> contact.ht@secodi.fr</a>
              </div>
            </div>
          </div>
        </div>

        {/* Section Produits Associés */}
        {relatedProducts.length > 0 && (
          <div className="mb-20">
            <h2 className="text-[15px] font-black text-gray-900 mb-8 uppercase tracking-widest border-b-2 border-brand-blue w-fit pb-1">
              Produits Associés
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => {
                const isProductLiked = wishlistIds.includes(p.id);
                return (
                  <div
                    key={p.id}
                    className="group flex flex-col bg-white border border-gray-100 rounded-[5px] p-4 hover:shadow-xl transition-all relative cursor-pointer"
                    onClick={() => onProductClick?.(p.id)}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist?.(p.id);
                      }}
                      className={`absolute top-4 right-4 transition-colors z-20 p-1 rounded-full hover:bg-gray-100 ${isProductLiked ? 'text-brand-red' : 'text-gray-300 hover:text-brand-teal'}`}
                    >
                      <Heart size={18} className={isProductLiked ? 'fill-brand-red' : ''} />
                    </button>

                    <div className="aspect-square flex items-center justify-center mb-4 p-4 border border-gray-50 rounded-[3px] bg-white group-hover:border-brand-teal/20 transition-colors">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    <div className="flex-1 flex flex-col items-center text-center">
                      <h3 className="text-[11px] font-black text-gray-900 mb-3 px-2 line-clamp-2 leading-snug h-9 uppercase tracking-tight">
                        {p.name}
                      </h3>
                      <div className="space-y-0.5 mb-4">
                        <p className="text-[10px] text-gray-400 font-medium">
                          Absolu : <span className="text-gray-900 font-bold">{p.absolute}</span>
                        </p>
                        <p className="text-[10px] text-gray-400 font-medium">
                          Fournisseur : <span className="text-gray-900 font-bold">{p.brand}</span>
                        </p>
                        {isLoggedIn && (
                          <p className="text-[10px] text-brand-blue font-bold">
                            GTIN : <span className="uppercase bg-brand-blue/10 px-1.5 py-0.5 rounded text-[9px]">{p.gtin}</span>
                          </p>
                        )}
                      </div>

                      <div className="mb-4">
                        {!isLoggedIn ? (
                          <p className="text-[10px] text-gray-400 font-medium">
                            {t.productSection.loginToSeePrice}
                          </p>
                        ) : (
                          <div className="flex flex-col items-center">
                            {p.price != null ? (
                              <p className="text-lg font-black text-brand-blue mb-1">
                                {p.price.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} € HT
                              </p>
                            ) : (
                              <p className="text-[10px] text-amber-600 font-bold mb-1">{t.productSection.contactForPrice}</p>
                            )}
                            <div className={`flex items-center gap-1 text-[9px] font-bold ${
                              p.stockStatus === 'not-stocked' ? 'text-gray-400' :
                              p.stock && p.stock > 0 ? 'text-emerald-500' : 'text-brand-red'
                            }`}>
                              {p.stockStatus === 'not-stocked' ? (
                                <><AlertCircle size={10} />{t.productSection.notStocked}</>
                              ) : p.stock && p.stock > 0 ? (
                                <><CheckCircle2 size={10} />{t.productSection.inStock}</>
                              ) : (
                                <><AlertCircle size={10} />{t.productSection.onOrder}</>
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
                        className={`w-full py-3 rounded-[5px] text-[10px] font-black tracking-wider transition-all mt-auto shadow-sm ${
                          isLoggedIn && p.price == null
                            ? 'bg-amber-500 text-white hover:bg-amber-600'
                            : 'bg-brand-teal text-white hover:bg-brand-blue'
                        }`}
                      >
                        {!isLoggedIn ? t.productSection.seePrice : p.price != null ? t.productSection.addToCart : t.productSection.contactUs}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
