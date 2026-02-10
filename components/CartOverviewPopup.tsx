
import React from 'react';
import { X, FileText, Trash2, FileDown, ArrowRight, Circle } from 'lucide-react';
import { CartItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface CartOverviewPopupProps {
  onClose: () => void;
  onViewFullCart: () => void;
  onCheckout: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
}

const CartOverviewPopup: React.FC<CartOverviewPopupProps> = ({ onClose, onViewFullCart, onCheckout, items, onRemoveItem }) => {
  const { t } = useLanguage();
  const removeItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onRemoveItem(id);
  };

  const subtotal = items.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0);
  const shipping = items.length > 0 ? 14.99 : 0;
  const total = subtotal + shipping;

  return (
    <div 
      className="w-[440px] bg-white rounded-xl border border-gray-200 shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col animate-in fade-in slide-in-from-top-2 duration-300"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="bg-white px-6 py-5 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h1 className="text-[14px] font-black text-gray-900 uppercase tracking-widest">{t.header.myCart} <span className="text-brand-teal ml-1">({items.length})</span></h1>
        </div>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-brand-red transition-colors p-1"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto max-h-[420px] px-6 custom-scrollbar">
        {items.length === 0 ? (
          <div className="py-16 text-center text-gray-400 text-sm font-medium">{t.header.emptyCart}</div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex gap-5 py-6 border-b border-gray-100 last:border-0">
              <div className="w-[100px] h-[100px] border border-gray-100 rounded-lg bg-gray-50 flex-shrink-0 overflow-hidden flex items-center justify-center shadow-inner">
                <img src={item.image} alt={item.name} className="max-w-[80%] max-h-[80%] object-contain" />
              </div>
              
              <div className="flex-1 min-w-0 flex flex-col">
                <h3 className="text-[13px] font-black text-gray-900 mb-1 leading-tight uppercase">{item.name}</h3>
                <div className="text-[10px] text-brand-gray font-medium mb-2 space-y-0.5">
                  <p>{t.header.absolute} : <span className="text-gray-900 font-bold">{item.absolute}</span> • {t.header.supplier} : <span className="text-gray-900 font-bold">{item.brand}</span></p>
                  <p className="uppercase tracking-tighter">GTIN : {item.gtin}</p>
                </div>
                
                <div className={`flex items-center gap-1.5 text-[10px] font-black mb-2 uppercase ${
                  item.stockStatus === 'in-stock' ? 'text-emerald-500' : item.stockStatus === 'low-stock' ? 'text-amber-500' : 'text-brand-red'
                }`}>
                  <Circle size={8} fill="currentColor" />
                  {item.stockStatus === 'in-stock' ? t.header.inStock : item.stockStatus === 'low-stock' ? t.header.lowStock : t.header.leadTimeToConfirm}
                </div>
                
                <p className="text-[15px] font-black text-brand-blue mb-1">
                  {((item.price || 0) * item.quantity).toLocaleString('fr-FR', { minimumFractionDigits: 2 })} € HT
                </p>
                <p className="text-[10px] text-gray-500 mb-3">{t.header.qty} : {item.quantity}</p>
                
                <div className="flex gap-4 mt-auto">
                  <button className="flex items-center gap-1.5 text-[10px] text-brand-blue font-black hover:text-brand-teal transition-colors">
                    <FileText size={14} />
                    {t.header.technicalSheet}
                  </button>
                  <button
                    onClick={(e) => removeItem(item.id, e)}
                    className="flex items-center gap-1.5 text-[10px] text-brand-red font-black hover:text-red-700 transition-colors"
                  >
                    <Trash2 size={14} />
                    {t.header.delete}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {items.length > 0 && (
        <div className="bg-gray-50/80 border-t border-gray-100">
          <div className="px-6 py-4 space-y-2">
            <div className="flex justify-between text-[11px] font-bold text-gray-500 uppercase tracking-tight">
              <span>{t.header.subtotalExclVat} :</span>
              <span className="text-gray-900">{subtotal.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
            </div>
            <div className="flex justify-between text-[11px] font-bold text-gray-500 uppercase tracking-tight">
              <span>{t.header.shippingEstimate} :</span>
              <span className="text-gray-900">{shipping.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
            </div>
            <div className="flex justify-between items-center text-[14px] font-black pt-3 mt-1 border-t border-gray-200">
              <span className="text-gray-900 uppercase">{t.header.netTotalExclVat} :</span>
              <span className="text-brand-blue text-lg">{total.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
            </div>
          </div>

          <div className="px-6 pb-6 pt-2 flex flex-col gap-3">
            <button
              onClick={(e) => { e.stopPropagation(); onViewFullCart(); onClose(); }}
              className="w-full h-12 bg-brand-teal text-white rounded-lg font-black text-[13px] tracking-[0.1em] flex items-center justify-center gap-3 hover:bg-brand-blue transition-all shadow-lg active:scale-95"
            >
              {t.header.viewYourCart}
              <ArrowRight size={18} />
            </button>
            <button className="w-full h-11 bg-white border border-gray-200 text-brand-blue rounded-lg font-black text-[11px] flex items-center justify-center gap-3 hover:bg-gray-50 transition-all shadow-sm">
              <FileDown size={18} className="text-brand-teal" />
              {t.header.createPdfQuote}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartOverviewPopup;
