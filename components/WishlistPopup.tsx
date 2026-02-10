
import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface WishlistPopupProps {
  items: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onProductClick: (id: string) => void;
  isLoggedIn: boolean;
}

const WishlistPopup: React.FC<WishlistPopupProps> = ({ items, onClose, onRemove, onProductClick, isLoggedIn }) => {
  const { t } = useLanguage();
  return (
    <div 
      className="absolute top-[110%] right-0 z-[110] w-[380px] bg-white rounded-[10px] border border-brand-light-gray shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="px-5 py-4 border-b border-brand-light-gray flex justify-between items-center bg-gray-50/50">
        <h3 className="text-[13px] font-black text-brand-black uppercase tracking-widest flex items-center gap-2">
          <Heart size={16} className="text-brand-red fill-brand-red" />
          {t.header.myWishlist} ({items.length})
        </h3>
        <button onClick={onClose} className="text-brand-gray hover:text-brand-black">
          <X size={18} />
        </button>
      </div>

      <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
        {items.length === 0 ? (
          <div className="py-12 px-8 text-center">
            <Heart size={40} className="mx-auto text-brand-light-gray mb-4" />
            <p className="text-[13px] text-brand-gray font-medium">{t.header.emptyWishlist}.</p>
          </div>
        ) : (
          <div className="divide-y divide-brand-light-gray">
            {items.map((product) => (
              <div key={product.id} className="p-4 flex gap-4 hover:bg-gray-50 transition-colors group">
                <div 
                  className="w-16 h-16 bg-white border border-brand-light-gray rounded-md p-1 shrink-0 cursor-pointer"
                  onClick={() => onProductClick(product.id)}
                >
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 
                    className="text-[12px] font-bold text-brand-black truncate cursor-pointer hover:text-brand-blue"
                    onClick={() => onProductClick(product.id)}
                  >
                    {product.name}
                  </h4>
                  <p className="text-[10px] text-brand-gray mb-1">{product.brand}</p>
                  <div className="flex justify-between items-center">
                    {isLoggedIn ? (
                      <span className="text-[12px] font-black text-brand-blue">
                        {product.price?.toLocaleString('fr-FR')} € HT
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-brand-teal uppercase">{t.header.restrictedPrice}</span>
                    )}
                    <button 
                      onClick={() => onRemove(product.id)}
                      className="text-brand-red opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-50 rounded"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="p-4 bg-gray-50 border-t border-brand-light-gray">
          <button className="w-full bg-brand-teal text-white py-3 rounded-[5px] text-[11px] font-black tracking-widest hover:bg-brand-blue transition-all flex items-center justify-center gap-2">
            <ShoppingBag size={14} />
            {t.header.addAllToCart}
          </button>
        </div>
      )}
    </div>
  );
};

export default WishlistPopup;
