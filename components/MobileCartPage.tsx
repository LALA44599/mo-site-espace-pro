import React from 'react';
import { ArrowLeft, ShoppingCart, Trash2, Circle, Plus, Minus } from 'lucide-react';
import { CartItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface MobileCartPageProps {
  items: CartItem[];
  onBack: () => void;
  onRemoveItem: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onCheckout: () => void;
}

const MobileCartPage: React.FC<MobileCartPageProps> = ({
  items,
  onBack,
  onRemoveItem,
  onUpdateQty,
  onCheckout,
}) => {
  const { t } = useLanguage();
  const subtotal = items.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0);
  const shipping = items.length > 0 ? 14.99 : 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header fixe */}
      <div className="sticky top-0 z-[50] bg-white border-b border-brand-light-gray px-4 py-3 flex items-center gap-3 shadow-sm">
        <button
          onClick={onBack}
          aria-label="Retour"
          className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft size={22} className="text-brand-black" />
        </button>
        <h1 className="text-[14px] font-black text-brand-black uppercase tracking-widest flex items-center gap-2">
          <ShoppingCart size={18} className="text-brand-teal" />
          {t.header.myCart} ({items.length})
        </h1>
      </div>

      {/* Contenu scrollable */}
      <div className="flex-1 overflow-y-auto pb-52">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
            <ShoppingCart size={56} className="text-brand-light-gray mb-6" />
            <p className="text-[14px] text-brand-gray font-medium">{t.header.emptyCart}</p>
          </div>
        ) : (
          <div className="divide-y divide-brand-light-gray bg-white">
            {items.map((item) => (
              <div key={item.id} className="p-4 flex gap-4">
                <div className="w-20 h-20 border border-gray-100 rounded-lg bg-gray-50 flex-shrink-0 overflow-hidden flex items-center justify-center">
                  <img src={item.image} alt={item.name} className="max-w-[80%] max-h-[80%] object-contain" width="64" height="64" loading="lazy" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[12px] font-black text-gray-900 leading-tight uppercase truncate">{item.name}</h3>
                  <p className="text-[10px] text-brand-gray font-medium mt-0.5">
                    {t.header.absolute} : <span className="text-gray-900 font-bold">{item.absolute}</span>
                  </p>
                  <div className={`flex items-center gap-1.5 text-[10px] font-black mt-1 uppercase ${
                    item.stockStatus === 'in-stock' ? 'text-emerald-500' : item.stockStatus === 'low-stock' ? 'text-amber-500' : 'text-brand-red'
                  }`}>
                    <Circle size={7} fill="currentColor" />
                    {item.stockStatus === 'in-stock' ? t.header.inStock : item.stockStatus === 'low-stock' ? t.header.lowStock : t.header.leadTimeToConfirm}
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label="Diminuer la quantité"
                        className="w-11 h-11 rounded-full border border-brand-light-gray flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-[13px] font-black w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label="Augmenter la quantité"
                        className="w-11 h-11 rounded-full border border-brand-light-gray flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="text-[14px] font-black text-brand-blue">
                      {((item.price || 0) * item.quantity).toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
                    </span>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="flex items-center gap-1 text-[10px] text-brand-red font-black mt-2 hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={12} />
                    {t.header.delete}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Résumé commande fixe en bas */}
      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.1)] z-[50]">
          <div className="px-5 py-3 space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold text-gray-500 uppercase">
              <span>{t.header.subtotalExclVat} :</span>
              <span className="text-gray-900">{subtotal.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold text-gray-500 uppercase">
              <span>{t.header.shippingEstimate} :</span>
              <span className="text-gray-900">{shipping.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
            </div>
            <div className="flex justify-between items-center text-[14px] font-black pt-2 border-t border-gray-100">
              <span className="text-gray-900 uppercase">{t.header.netTotalExclVat} :</span>
              <span className="text-brand-blue text-lg">{total.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
            </div>
          </div>
          <div className="px-5 pb-5 pt-1">
            <button
              onClick={onCheckout}
              className="w-full bg-brand-teal text-white py-4 rounded-xl text-[13px] font-black tracking-widest hover:bg-brand-blue transition-all flex items-center justify-center gap-2 active:scale-[0.98] shadow-lg"
            >
              <ShoppingCart size={18} />
              {t.header.viewYourCart}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileCartPage;
