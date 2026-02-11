import React from 'react';
import { ArrowLeft, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface MobileWishlistPageProps {
  items: Product[];
  isLoggedIn: boolean;
  onBack: () => void;
  onRemove: (id: string) => void;
  onProductClick: (id: string) => void;
  onAddAllToCart: () => void;
}

const MobileWishlistPage: React.FC<MobileWishlistPageProps> = ({
  items,
  isLoggedIn,
  onBack,
  onRemove,
  onProductClick,
  onAddAllToCart,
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
        <h1 className="text-[14px] font-black text-brand-black uppercase tracking-widest flex items-center gap-2">
          <Heart size={18} className="text-brand-red fill-brand-red" />
          {t.header.myWishlist} ({items.length})
        </h1>
      </div>

      {/* Contenu scrollable */}
      <div className="flex-1 overflow-y-auto pb-28">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
            <Heart size={56} className="text-brand-light-gray mb-6" />
            <p className="text-[14px] text-brand-gray font-medium">{t.header.emptyWishlist}.</p>
          </div>
        ) : (
          <div className="divide-y divide-brand-light-gray bg-white">
            {items.map((product) => (
              <div key={product.id} className="p-4 flex gap-4">
                <div
                  className="w-20 h-20 bg-white border border-brand-light-gray rounded-lg p-1 shrink-0 cursor-pointer"
                  onClick={() => onProductClick(product.id)}
                >
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4
                    className="text-[13px] font-bold text-brand-black truncate cursor-pointer hover:text-brand-blue"
                    onClick={() => onProductClick(product.id)}
                  >
                    {product.name}
                  </h4>
                  <p className="text-[11px] text-brand-gray mb-2">{product.brand}</p>
                  <div className="flex justify-between items-center">
                    {isLoggedIn ? (
                      <span className="text-[13px] font-black text-brand-blue">
                        {product.price?.toLocaleString('fr-FR')} € HT
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-brand-teal uppercase">{t.header.restrictedPrice}</span>
                    )}
                    <button
                      onClick={() => onRemove(product.id)}
                      className="text-brand-red p-2 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CTA fixe en bas */}
      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-brand-light-gray p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] z-[50]">
          <button
            onClick={onAddAllToCart}
            className="w-full bg-brand-teal text-white py-4 rounded-xl text-[13px] font-black tracking-widest hover:bg-brand-blue transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <ShoppingBag size={18} />
            {t.header.addAllToCart}
          </button>
        </div>
      )}
    </div>
  );
};

export default MobileWishlistPage;
