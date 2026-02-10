
import React from 'react';
import { PRODUCTS } from '../constants';
import { Heart, CheckCircle2, AlertCircle } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ProductSectionProps {
  onProductClick?: (productId: string) => void;
  onToggleWishlist?: (productId: string) => void;
  onSeeAll?: () => void;
  onLoginClick?: () => void;
  wishlistIds?: string[];
  isLoggedIn?: boolean;
  onAddToCart?: (product: Product) => void;
}

const ProductSection: React.FC<ProductSectionProps> = ({
  onProductClick,
  onToggleWishlist,
  onSeeAll,
  onLoginClick,
  wishlistIds = [],
  isLoggedIn = false,
  onAddToCart
}) => {
  const { t } = useLanguage();
  const featuredProducts = PRODUCTS.slice(0, 5);

  return (
    <section className="bg-brand-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative flex items-center justify-center border-b border-brand-light-gray pb-3 mb-12">
          <h2 className="text-[20px] font-black text-brand-black tracking-tight uppercase">{t.productSection.newProducts}</h2>
          <div className="absolute right-0 bottom-3">
            <button
              onClick={onSeeAll}
              className="text-[13px] font-bold text-brand-black hover:text-brand-teal transition-colors uppercase flex items-center gap-1"
            >
              {t.productSection.seeAll} →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {featuredProducts.map((product) => {
            const isLiked = wishlistIds.includes(product.id);
            return (
              <div key={product.id} className="flex flex-col group h-full cursor-pointer bg-white" onClick={() => onProductClick?.(product.id)}>
                <div className="relative aspect-square border border-brand-light-gray rounded-[5px] overflow-hidden p-6 bg-brand-white mb-4 hover:shadow-xl transition-all">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist?.(product.id);
                    }}
                    className={`absolute top-3 right-3 transition-colors z-20 p-1.5 rounded-full hover:bg-gray-100 ${isLiked ? 'text-brand-red' : 'text-brand-teal/40 group-hover:text-brand-teal'}`}
                  >
                    <Heart size={20} className={isLiked ? 'fill-brand-red' : ''} />
                  </button>
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                </div>

                <div className="flex-1 flex flex-col px-1">
                  <h3 className="text-[12px] font-black text-brand-black mb-1 line-clamp-2 min-h-[32px] leading-tight text-center uppercase">
                    {product.name}
                  </h3>

                  <div className="flex flex-col items-center gap-0.5 mb-4">
                    <p className="text-[10px] text-brand-gray font-medium">
                      {t.productSection.absolute} : <span className="text-brand-black font-bold">{product.absolute}</span>
                    </p>
                    <p className="text-[10px] text-brand-gray font-medium">
                      {t.productSection.supplier} : <span className="text-brand-black font-bold">{product.brand}</span>
                    </p>
                    {isLoggedIn && (
                      <p className="text-[10px] text-brand-blue font-bold mt-0.5 bg-brand-blue/5 px-2 py-0.5 rounded">
                        GTIN : {product.gtin}
                      </p>
                    )}
                  </div>

                  {isLoggedIn ? (
                    <div className="mb-4 text-center">
                      {product.price != null ? (
                        <p className="text-lg font-black text-brand-blue">
                          {product.price.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} € HT
                        </p>
                      ) : (
                        <p className="text-[11px] text-amber-600 font-bold">{t.productSection.contactForPrice}</p>
                      )}
                      <div className={`flex items-center justify-center gap-1.5 text-[10px] font-bold mt-1 ${
                        product.stockStatus === 'not-stocked' ? 'text-gray-400' :
                        product.stock && product.stock > 0 ? 'text-emerald-500' : 'text-brand-red'
                      }`}>
                        {product.stockStatus === 'not-stocked' ? (
                          <>
                            <AlertCircle size={12} />
                            {t.productSection.notStocked}
                          </>
                        ) : product.stock && product.stock > 0 ? (
                          <>
                            <CheckCircle2 size={12} />
                            {t.productSection.inStock}
                          </>
                        ) : (
                          <>
                            <AlertCircle size={12} />
                            {t.productSection.onOrder}
                          </>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="mb-4 text-center">
                      <p className="text-[11px] text-brand-gray">{t.productSection.loginToSeePrice}</p>
                    </div>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isLoggedIn) {
                        onLoginClick?.();
                      } else if (onAddToCart) {
                        onAddToCart(product);
                      }
                    }}
                    className="w-full bg-brand-teal text-brand-white py-3 rounded-[5px] text-[11px] font-bold hover:bg-brand-blue transition-all mt-auto shadow-sm tracking-wide uppercase"
                  >
                    {!isLoggedIn ? t.productSection.seePrice : product.price != null ? t.productSection.addToCart : t.productSection.contactUs}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
