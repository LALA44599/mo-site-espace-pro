
import React, { useState } from 'react';
import {
  FileText,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  Heart,
  Circle,
  RefreshCw,
  Save,
  Printer,
  ShoppingCart,
  Download,
  AlertCircle,
  Truck,
  Package,
  Clock,
  X,
  CheckCircle2,
  Info,
  MapPin,
  CreditCard,
  Building2,
  ChevronLeft
} from 'lucide-react';
import { CartItem } from '../types';
import { PRODUCTS } from '../constants';

interface CheckoutProps {
  onProductClick?: (id: string) => void;
  quoteId?: string | null;
  items?: CartItem[];
  onRemoveItem?: (id: string) => void;
  onUpdateQty?: (id: string, delta: number) => void;
  onClearCart?: () => void;
}

type CheckoutStep = 'cart' | 'addresses' | 'shipping' | 'payment' | 'confirmation' | 'waiting_confirmation';

const Checkout: React.FC<CheckoutProps> = ({ 
  onProductClick, 
  quoteId = null, 
  items = [], 
  onRemoveItem, 
  onUpdateQty, 
  onClearCart 
}) => {
  const [step, setStep] = useState<CheckoutStep>('cart');
  const [showDeliveryPopup, setShowDeliveryPopup] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<'complete' | 'partial' | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'account' | 'card' | null>(null);
  
  const [shippingAddress, setShippingAddress] = useState({
    name: 'Kevin Gilbert - ETS FAVA',
    street: '12 Rue Des Frênes',
    zip: '44000',
    city: 'Nantes',
    country: 'France'
  });
  const [isEditingShipping, setIsEditingShipping] = useState(false);

  const subtotal = items.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0);
  const shippingFee = items.length > 0 ? 14.99 : 0;
  const taxes = (subtotal + shippingFee) * 0.2;
  const total = subtotal + shippingFee + taxes;

  const generatePDF = async () => {
    const { default: jsPDF } = await import('jspdf');
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const today = new Date();
    const dateStr = today.toLocaleDateString('fr-FR');
    const expiryDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('fr-FR');

    // Couleurs Secodi
    const purple = [102, 45, 145];
    const gray = [100, 100, 100];

    // === EN-TÊTE ===
    // Logo Secodi (texte stylisé)
    doc.setFontSize(24);
    doc.setTextColor(purple[0], purple[1], purple[2]);
    doc.setFont('helvetica', 'bold');
    doc.text('.Secodi', 14, 20);
    doc.setFontSize(7);
    doc.setTextColor(gray[0], gray[1], gray[2]);
    doc.text('INNOVATIVE POWER SOLUTIONS', 14, 25);
    doc.setFontSize(6);
    doc.text('SECODI  |  A FETIS GROUP COMPANY', 14, 29);

    // Titre "Devis"
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'bold');
    doc.text('Devis', 90, 18);

    // Informations devis
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`N° Devis:`, 90, 26);
    doc.text(`${quoteId || 'WEB-' + Date.now()}`, 125, 26);
    doc.text(`Date Devis:`, 90, 31);
    doc.text(dateStr, 125, 31);
    doc.text(`Date d'échéance Devis:`, 90, 36);
    doc.text(expiryDate, 125, 36);
    doc.text(`Votre n° client:`, 90, 41);
    doc.text('29125', 125, 41);

    // Interlocuteurs
    doc.setFontSize(8);
    doc.text('Votre interlocuteur :', 14, 38);
    doc.setFont('helvetica', 'bold');
    doc.text('Service Commercial', 14, 43);

    doc.setFont('helvetica', 'normal');
    doc.text('Interlocuteur client :', 150, 38);
    doc.setFont('helvetica', 'bold');
    doc.text('Client Web', 150, 43);

    // === ADRESSES ===
    let yPos = 55;

    // Cadre Adresse Livraison
    doc.setDrawColor(200, 200, 200);
    doc.setFillColor(250, 250, 250);
    doc.rect(14, yPos, 85, 35, 'FD');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Adresse Livraison', 16, yPos + 6);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('CLIENT WEB', 16, yPos + 13);
    doc.text('Adresse de livraison', 16, yPos + 18);
    doc.text('Code Postal - Ville', 16, yPos + 23);
    doc.text('FR - FRANCE', 16, yPos + 28);

    // Cadre Adresse Facturation
    doc.setFillColor(250, 250, 250);
    doc.rect(105, yPos, 90, 35, 'FD');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Adresse Facturation', 107, yPos + 6);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('CLIENT WEB', 107, yPos + 13);
    doc.text('Adresse de facturation', 107, yPos + 18);
    doc.text('Code Postal - Ville', 107, yPos + 23);
    doc.text('FR - FRANCE', 107, yPos + 28);

    // === INFOS COMMERCIALES ===
    yPos = 98;
    doc.setFontSize(8);
    doc.text('Incoterm :', 14, yPos);
    doc.text('Delivered Duty Paid', 50, yPos);
    doc.text('Conditions de paiement :', 105, yPos);
    doc.text('30 jours fin de mois', 160, yPos);

    doc.text('Mode d\'expédition :', 14, yPos + 5);
    doc.text('Road', 50, yPos + 5);
    doc.text('Mode de règlement :', 105, yPos + 5);
    doc.text('Virement', 160, yPos + 5);

    // === TABLEAU PRODUITS ===
    yPos = 115;

    // En-tête tableau
    doc.setFillColor(240, 240, 240);
    doc.rect(14, yPos, pageWidth - 28, 12, 'F');
    doc.setDrawColor(200, 200, 200);
    doc.rect(14, yPos, pageWidth - 28, 12, 'S');

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('N°', 16, yPos + 8);
    doc.text('Article', 28, yPos + 8);
    doc.text('Qté', 95, yPos + 8);
    doc.text('PU Net (EUR)', 120, yPos + 8);
    doc.text('Montant Net (EUR)', 160, yPos + 8);

    // Lignes du tableau
    yPos += 12;
    doc.setFont('helvetica', 'normal');

    items.forEach((item, index) => {
      const rowHeight = 15;
      doc.setDrawColor(220, 220, 220);
      doc.rect(14, yPos, pageWidth - 28, rowHeight, 'S');

      const productName = item.name.length > 35 ? item.name.substring(0, 35) + '...' : item.name;
      const unitPrice = (item.price || 0).toLocaleString('fr-FR', { minimumFractionDigits: 2 });
      const totalPrice = ((item.price || 0) * item.quantity).toLocaleString('fr-FR', { minimumFractionDigits: 2 });

      doc.setFontSize(8);
      doc.text(`${index + 1}`, 18, yPos + 6);
      doc.setFont('helvetica', 'bold');
      doc.text(item.absolute || `REF-${item.id}`, 28, yPos + 6);
      doc.setFont('helvetica', 'normal');
      doc.text(productName, 28, yPos + 11);
      doc.text(`${item.quantity}`, 98, yPos + 8);
      doc.text(unitPrice, 125, yPos + 8);
      doc.text(totalPrice, 168, yPos + 8);

      yPos += rowHeight;
    });

    // === PAGE 2 - RÉCAPITULATIF ===
    doc.addPage();

    // En-tête page 2
    doc.setFontSize(24);
    doc.setTextColor(purple[0], purple[1], purple[2]);
    doc.setFont('helvetica', 'bold');
    doc.text('.Secodi', 14, 20);
    doc.setFontSize(7);
    doc.setTextColor(gray[0], gray[1], gray[2]);
    doc.text('INNOVATIVE POWER SOLUTIONS', 14, 25);

    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('Devis', 90, 18);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Devis N° ${quoteId || 'WEB'} du ${dateStr}`, 140, 25);

    // Récapitulatif
    yPos = 50;
    doc.setFontSize(10);

    doc.text('Montant sous-total', 100, yPos);
    doc.text(`${subtotal.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} EUR`, 170, yPos);
    doc.setDrawColor(150, 150, 150);
    doc.line(100, yPos + 3, 195, yPos + 3);

    yPos += 20;
    doc.setFont('helvetica', 'bold');
    doc.text('Frais', 100, yPos);
    doc.line(100, yPos + 3, 195, yPos + 3);

    yPos += 10;
    doc.setFont('helvetica', 'normal');
    doc.text('FRAIS DE TRANSPORT', 100, yPos);
    doc.text(`${shippingFee.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} EUR`, 170, yPos);

    yPos += 15;
    doc.text('Total Hors Taxe', 100, yPos);
    doc.text(`${(subtotal + shippingFee).toLocaleString('fr-FR', { minimumFractionDigits: 2 })} EUR`, 170, yPos);
    doc.line(100, yPos + 3, 195, yPos + 3);

    yPos += 10;
    doc.text('Total TVA', 100, yPos);
    doc.text(`${taxes.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} EUR`, 170, yPos);
    doc.line(100, yPos + 3, 195, yPos + 3);

    yPos += 15;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('TOTAL TTC', 100, yPos);
    doc.text(`${total.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} EUR`, 165, yPos);
    doc.line(100, yPos + 3, 195, yPos + 3);

    // === PIED DE PAGE (sur les deux pages) ===
    const addFooter = (pageNum: number, totalPages: number) => {
      doc.setPage(pageNum);

      // Mentions légales
      doc.setFontSize(6);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(80, 80, 80);
      const legalText = "Le client reconnaît que les biens, technologies ou logiciels fournis peuvent être soumis à des réglementations nationales ou internationales en matière de contrôle des exportations et de sanctions. Les conditions générales de ventes sont consultables sur notre site internet.";
      const splitLegal = doc.splitTextToSize(legalText, pageWidth - 28);
      doc.text(splitLegal, 14, pageHeight - 25);

      // Ligne de séparation
      doc.setDrawColor(purple[0], purple[1], purple[2]);
      doc.setLineWidth(0.5);
      doc.line(14, pageHeight - 18, pageWidth - 14, pageHeight - 18);

      // Infos entreprise
      doc.setFontSize(7);
      doc.setTextColor(0, 0, 0);
      doc.setFont('helvetica', 'bold');
      doc.text('SECODI - S.A.S. au capital de 1 000 000 Euros - Siège social : 15 rue Marcel Sembat 44100 NANTES', pageWidth / 2, pageHeight - 13, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.text('Tel : 02 40 95 13 13 - Mail : contact@secodi.fr - Siret : 314451 91500032 - RCS NANTES B 314 451 915', pageWidth / 2, pageHeight - 9, { align: 'center' });

      doc.text(`Page ${pageNum} sur ${totalPages}`, pageWidth - 20, pageHeight - 5);
    };

    addFooter(1, 2);
    addFooter(2, 2);

    // Télécharger le PDF
    doc.save(`Devis_${quoteId || 'panier'}.pdf`);
  };

  const handleNextFromCart = () => {
    if (items.length === 0) return;
    
    const inStockItems = items.filter(i => i.stockStatus === 'in-stock' || i.stockStatus === 'low-stock');
    const outOfStockItems = items.filter(i => i.stockStatus === 'delay');

    // Cas 1 : Panier Mixte (Produits stockés + produits sur commande)
    if (inStockItems.length > 0 && outOfStockItems.length > 0) {
      setShowDeliveryPopup(true);
    } 
    // Cas 2 : Uniquement des produits sur commande
    else if (outOfStockItems.length === items.length) {
      setStep('waiting_confirmation');
    } 
    // Cas 3 : Uniquement des produits en stock
    else {
      setStep('addresses');
    }
  };

  const selectDeliveryMode = (mode: 'complete' | 'partial') => {
    setDeliveryMode(mode);
    setShowDeliveryPopup(false);
    // Après le choix de livraison pour un panier mixte, on passe en attente de validation
    // car il y a au moins un produit hors stock qui nécessite l'intervention d'un expert.
    setStep('waiting_confirmation');
  };

  const renderProgressBar = () => {
    const steps: { id: CheckoutStep; label: string }[] = [
      { id: 'addresses', label: 'Adresses' },
      { id: 'shipping', label: 'Livraison' },
      { id: 'payment', label: 'Paiement' }
    ];

    const currentIdx = steps.findIndex(s => s.id === step);

    return (
      <div className="max-w-4xl mx-auto mb-16 px-4">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-[18px] left-0 w-full h-[1px] bg-gray-200 z-0"></div>
          
          <div 
            className="absolute top-[18px] left-0 h-[2px] bg-brand-blue z-0 transition-all duration-700"
            style={{ 
                width: currentIdx <= 0 ? '0%' : `${(currentIdx / (steps.length - 1)) * 100}%` 
            }}
          ></div>

          {steps.map((s, idx) => {
            const isActive = idx <= currentIdx;
            const isCurrent = s.id === step;
            return (
              <div key={s.id} className="relative z-10 flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-[13px] transition-all duration-300 ${
                  isCurrent ? 'bg-brand-blue text-white ring-8 ring-brand-blue/5 scale-110' : 
                  isActive ? 'bg-brand-blue text-white' : 'bg-white border border-gray-200 text-gray-400'
                }`}>
                  {idx + 1}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-[0.2em] mt-4 whitespace-nowrap ${isActive ? 'text-brand-blue' : 'text-gray-300'}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  if (step === 'confirmation') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8"><CheckCircle2 size={40} /></div>
        <h1 className="text-3xl font-black text-gray-900 mb-4 uppercase">Merci pour votre commande !</h1>
        <p className="text-gray-500 text-lg mb-10 leading-relaxed">Votre commande <strong>#S1057409</strong> a été validée avec succès.<br />Vous allez recevoir un e-mail de confirmation sous peu.</p>
        <button onClick={() => window.location.reload()} className="bg-brand-teal text-white px-10 py-4 rounded-lg font-black text-sm tracking-widest hover:bg-brand-blue transition-all shadow-xl">Continuer mes achats</button>
      </div>
    );
  }

  if (step === 'waiting_confirmation') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center mx-auto mb-8"><Clock size={40} /></div>
        <h1 className="text-3xl font-black text-gray-900 mb-4 uppercase">Commande en attente de validation technique</h1>
        <p className="text-gray-500 text-lg mb-10 max-w-2xl mx-auto">Votre panier contient des articles hors stock. <span className="block mt-4 font-bold text-brand-blue">Nos experts contactent les usines pour confirmer les délais exacts.</span></p>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 mb-10 text-left max-w-xl mx-auto shadow-sm">
          <h3 className="font-black text-[13px] uppercase mb-4 flex items-center gap-2 text-brand-black"><Info size={18} className="text-brand-teal" /> Prochaines étapes de votre commande :</h3>
          <ul className="space-y-4 text-[13px] text-gray-600">
            <li className="flex gap-3">
              <CheckCircle2 size={18} className="text-brand-teal shrink-0" />
              <span>Vos produits en stock sont <strong>immédiatement réservés</strong> dans notre entrepôt.</span>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 size={18} className="text-brand-teal shrink-0" />
              <span>Une vérification des délais est lancée auprès de nos fournisseurs (réponse sous 4h ouvrées).</span>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 size={18} className="text-brand-teal shrink-0" />
              <span>Dès confirmation, vous recevrez un e-mail pour finaliser le paiement et l'adresse de livraison.</span>
            </li>
          </ul>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => window.location.reload()} className="bg-brand-blue text-white px-10 py-4 rounded-lg font-black text-[12px] tracking-widest hover:bg-brand-teal transition-all shadow-xl">Retourner à l'accueil</button>
          <button className="bg-white border border-gray-200 text-gray-500 px-10 py-4 rounded-lg font-black text-[12px] tracking-widest hover:bg-gray-50 transition-all">Consulter l'historique</button>
        </div>
      </div>
    );
  }

  const pageTitle = quoteId ? `Devis #${quoteId}` : "Votre panier";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in duration-500">
      {/* N'afficher la barre de progression QUE SI on n'est pas sur le panier et que ce n'est pas un devis */}
      {step !== 'cart' && !quoteId && renderProgressBar()}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-8 space-y-8">
          
          {step === 'cart' ? (
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <h1 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">{pageTitle}</h1>
              <p className="text-[13px] text-gray-500 mb-8">
                {quoteId 
                  ? "Ce devis est valable jusqu'au 02 Mars 2025. Vous pouvez le transformer en commande directement."
                  : "Ajustez les quantités, entrez un code promo, ou videz tout rapidement."}
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b-2 border-gray-100">
                      <th className="py-4 text-[11px] font-black text-gray-400 uppercase tracking-widest">Élément</th>
                      <th className="py-4 text-[11px] font-black text-gray-400 uppercase tracking-widest">Prix unitaire HT</th>
                      <th className="py-4 text-[11px] font-black text-gray-400 uppercase tracking-widest">Qté</th>
                      <th className="py-4 text-[11px] font-black text-gray-400 uppercase tracking-widest text-right">Total HT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {items.length === 0 ? (
                      <tr><td colSpan={4} className="py-12 text-center text-gray-400 font-medium">Votre panier est vide.</td></tr>
                    ) : (
                      items.map((item) => (
                        <tr key={item.id} className="group">
                          <td className="py-6">
                            <div className="flex gap-4">
                              <img src={item.image} alt={item.name} className="w-20 h-20 object-contain rounded-lg border border-gray-100 bg-gray-50 p-1" onClick={() => onProductClick?.(item.id)} />
                              <div className="flex-1">
                                <h3 className="text-[13px] font-black text-gray-900 mb-1 cursor-pointer hover:text-brand-blue uppercase" onClick={() => onProductClick?.(item.id)}>{item.name}</h3>
                                <div className="text-[10px] text-gray-500 font-medium leading-snug">
                                  Abedin : <span className="text-gray-900 font-bold">{item.absolute}</span><br />
                                  Fournisseur : <span className="text-gray-900 font-bold">{item.brand}</span><br />
                                  GTINI : <span className="text-gray-900">{item.gtin}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-[10px] font-black mt-2">
                                  {item.stockStatus === 'in-stock' ? <span className="text-emerald-500 flex items-center gap-1 uppercase"><Circle size={8} fill="currentColor" /> En stock</span> :
                                   item.stockStatus === 'low-stock' ? <span className="text-amber-500 flex items-center gap-1 uppercase"><Circle size={8} fill="currentColor" /> Stock faible</span> :
                                   <div className="bg-red-50 text-brand-red px-2 py-0.5 rounded text-[9px] font-black uppercase">Délai à confirmer</div>}
                                </div>
                                {!quoteId && (
                                  <div className="flex gap-4 mt-3">
                                    <button className="flex items-center gap-1.5 text-[10px] text-brand-teal font-black hover:underline"><FileText size={14} /> Fiche technique</button>
                                    <button onClick={() => onRemoveItem?.(item.id)} className="flex items-center gap-1.5 text-[10px] text-brand-red font-black hover:underline"><Trash2 size={14} /> Supprimer</button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="py-6 align-top text-[14px] font-black text-gray-900 whitespace-nowrap">{(item.price || 0).toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</td>
                          <td className="py-6 align-top">
                            {quoteId ? <span className="text-[14px] font-black text-gray-900">{item.quantity}</span> : (
                              <div className="flex items-center border border-gray-200 rounded-md overflow-hidden w-fit shadow-sm bg-gray-50">
                                <button onClick={() => onUpdateQty?.(item.id, -1)} className="w-8 h-9 flex items-center justify-center text-gray-500 hover:bg-gray-200"><Minus size={14} /></button>
                                <input type="text" readOnly value={item.quantity} className="w-10 h-9 text-center text-xs font-black text-gray-900 bg-white border-x border-gray-200" />
                                <button onClick={() => onUpdateQty?.(item.id, 1)} className="w-8 h-9 flex items-center justify-center text-gray-500 hover:bg-gray-200"><Plus size={14} /></button>
                              </div>
                            )}
                          </td>
                          <td className="py-6 align-top text-right text-[14px] font-black text-brand-blue whitespace-nowrap">{((item.price || 0) * item.quantity).toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-4 items-center justify-between">
                {quoteId ? (
                  <div className="flex gap-4 w-full justify-between">
                    <button onClick={generatePDF} className="flex items-center gap-2 px-6 py-3 bg-gray-50 border border-gray-200 text-gray-600 rounded-lg text-[11px] font-black tracking-widest hover:bg-brand-blue hover:text-white transition-all"><Download size={16} /> Télécharger le devis</button>
                    <div className="flex gap-4">
                      <button onClick={handleNextFromCart} className="flex items-center gap-2 px-6 py-3 bg-brand-teal text-white rounded-lg text-[11px] font-black tracking-widest hover:bg-brand-blue transition-all shadow-md"><ShoppingCart size={16} /> Commander ce devis</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button className="flex items-center gap-2 px-6 py-3 bg-gray-50 border border-gray-200 text-gray-600 rounded-lg text-[11px] font-black tracking-widest hover:bg-brand-blue hover:text-white transition-all group">
                      <RefreshCw size={16} className="group-hover:rotate-180 transition-transform duration-500" /> Mettre à jour le panier
                    </button>
                    <div className="flex flex-wrap gap-4">
                      <button className="flex items-center gap-2 px-6 py-3 bg-white border border-brand-blue text-brand-blue rounded-lg text-[11px] font-black tracking-widest hover:bg-brand-blue/5 transition-all"><Save size={16} /> Enregistrer son panier en devis</button>
                      <button className="flex items-center gap-2 px-6 py-3 bg-white border border-brand-teal text-brand-teal rounded-lg text-[11px] font-black tracking-widest hover:bg-brand-teal/5 transition-all" onClick={generatePDF}><Printer size={16} /> Imprimer son panier en devis</button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ) : step === 'addresses' ? (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
               <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
                <h2 className="text-xl font-black uppercase mb-8 flex items-center gap-3"><MapPin className="text-brand-teal" /> Vos adresses</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 relative">
                    <span className="absolute -top-3 left-6 bg-brand-blue text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Facturation</span>
                    <div className="mt-4">
                      <p className="font-black text-gray-900 uppercase">SOCIETE ETS FAVA</p>
                      <p className="text-[13px] text-gray-500 leading-relaxed mt-2">12 Rue Des Frênes<br />Zone Industrielle Sud<br />44000 Nantes, France</p>
                      <div className="mt-4 flex items-center gap-2 text-[10px] text-gray-400"><AlertCircle size={14} /> Adresse légale certifiée - Non modifiable</div>
                    </div>
                  </div>
                  <div className="bg-white border-2 border-brand-teal/20 rounded-xl p-6 relative ring-4 ring-brand-teal/5">
                    <span className="absolute -top-3 left-6 bg-brand-teal text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Livraison</span>
                    {isEditingShipping ? (
                      <div className="mt-4 space-y-3">
                        <input type="text" value={shippingAddress.name} onChange={(e) => setShippingAddress({...shippingAddress, name: e.target.value})} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded text-xs outline-none focus:border-brand-teal" placeholder="Destinataire" />
                        <input type="text" value={shippingAddress.street} onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded text-xs outline-none focus:border-brand-teal" placeholder="Rue" />
                        <div className="flex gap-2"><input type="text" value={shippingAddress.zip} onChange={(e) => setShippingAddress({...shippingAddress, zip: e.target.value})} className="w-1/3 px-3 py-2 bg-gray-50 border border-gray-200 rounded text-xs" placeholder="CP" /><input type="text" value={shippingAddress.city} onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})} className="w-2/3 px-3 py-2 bg-gray-50 border border-gray-200 rounded text-xs" placeholder="Ville" /></div>
                        <button onClick={() => setIsEditingShipping(false)} className="w-full bg-brand-blue text-white py-2 rounded text-[10px] font-black">Valider l'adresse</button>
                      </div>
                    ) : (
                      <div className="mt-4 flex justify-between items-start">
                        <div>
                          <p className="font-black text-gray-900 uppercase">{shippingAddress.name}</p>
                          <p className="text-[13px] text-gray-500 leading-relaxed mt-2">{shippingAddress.street}<br />{shippingAddress.zip} {shippingAddress.city}, {shippingAddress.country}</p>
                        </div>
                        <button onClick={() => setIsEditingShipping(true)} className="text-brand-blue text-[10px] font-black hover:underline">Modifier</button>
                      </div>
                    )}
                  </div>
                </div>
               </div>
            </div>
          ) : step === 'shipping' ? (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
                <h2 className="text-xl font-black uppercase mb-8 flex items-center gap-3"><Truck className="text-brand-teal" /> Frais de transport</h2>
                <div className="border border-gray-200 rounded-xl p-8 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-brand-blue/5 text-brand-blue rounded-full flex items-center justify-center"><Truck size={32} /></div>
                    <div>
                      <h3 className="font-black text-gray-900 uppercase">Transport Express Secodi</h3>
                      <p className="text-[13px] text-gray-500 mt-1">Livraison sécurisée sous 24/48h.</p>
                      {deliveryMode === 'partial' && <div className="mt-2 text-[9px] font-black text-brand-teal bg-brand-teal/5 px-2 py-1 rounded inline-block uppercase tracking-widest">Note : Livraison fractionnée sans surcoût</div>}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-brand-blue">14,99 € HT</span>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Montant Fixe</p>
                  </div>
                </div>
              </div>
            </div>
          ) : step === 'payment' ? (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
               <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
                <h2 className="text-xl font-black uppercase mb-8 flex items-center gap-3"><CreditCard className="text-brand-teal" /> Paiement</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <button onClick={() => setPaymentMethod('account')} className={`flex flex-col items-center text-center p-8 border-2 rounded-xl transition-all ${paymentMethod === 'account' ? 'border-brand-blue bg-brand-blue/5' : 'border-gray-100 hover:border-gray-200'}`}>
                    <Building2 size={32} className={`mb-4 ${paymentMethod === 'account' ? 'text-brand-blue' : 'text-gray-300'}`} />
                    <h4 className="font-black uppercase text-gray-900 mb-2">Compte Professionnel</h4>
                    <p className="text-[11px] text-gray-500">Facturation à 30 jours fin de mois. Réservé clients en compte.</p>
                  </button>
                  <button onClick={() => setPaymentMethod('card')} className={`flex flex-col items-center text-center p-8 border-2 rounded-xl transition-all ${paymentMethod === 'card' ? 'border-brand-teal bg-brand-teal/5' : 'border-gray-100 hover:border-gray-200'}`}>
                    <CreditCard size={32} className={`mb-4 ${paymentMethod === 'card' ? 'text-brand-teal' : 'text-gray-300'}`} />
                    <h4 className="font-black uppercase text-gray-900 mb-2">Carte Bancaire</h4>
                    <p className="text-[11px] text-gray-500">Paiement immédiat via interface sécurisée.</p>
                  </button>
                </div>
               </div>
            </div>
          ) : null}

          {step === 'cart' && !quoteId && (
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-[14px] font-black text-gray-900 uppercase tracking-widest">PRODUITS RECOMMANDÉS</h2>
                <button className="text-brand-teal font-black text-[11px] flex items-center gap-1 hover:underline tracking-wider">Voir tout <ArrowRight size={14} /></button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {PRODUCTS.slice(3, 7).map((product) => (
                  <div key={product.id} className="group flex flex-col items-center text-center p-4 border border-gray-100 rounded-lg hover:shadow-md transition-all cursor-pointer relative" onClick={() => onProductClick?.(product.id)}>
                    <button className="absolute top-2 right-2 text-brand-teal opacity-50 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}><Heart size={18} /></button>
                    <div className="h-28 flex items-center justify-center mb-4"><img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform" /></div>
                    <p className="text-[11px] text-gray-900 leading-snug line-clamp-2 min-h-[30px] font-black uppercase tracking-tighter group-hover:text-brand-blue">{product.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm sticky top-6">
            <h3 className="text-[12px] font-black text-gray-900 uppercase tracking-widest mb-6">Résumé</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between text-[13px] font-medium">
                <span className="text-gray-500 uppercase">Sous-total HT</span>
                <span className="font-black text-gray-900">{subtotal.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
              </div>
              <div className="text-[11px] text-gray-400 font-medium">
                {step === 'cart' ? 'Estimation des frais de livraison HT' : 'Frais de livraison HT'}<br />
                <span className="text-gray-900 font-bold not-italic">{shippingFee.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
              </div>
              
              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between text-[13px] font-black">
                  <span className="text-gray-500 uppercase">Total NET HT</span>
                  <span className="text-brand-blue">{ (subtotal + shippingFee).toLocaleString('fr-FR', { minimumFractionDigits: 2 }) } €</span>
                </div>
                <div className="text-[11px] text-gray-400 mt-2 font-medium">
                  Total de l'ensemble des taxes (20%)<br />
                  <span className="text-gray-900 font-bold">{taxes.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[12px] font-black text-gray-900 uppercase">Total TTC</span>
                  <span className="text-2xl font-black text-brand-blue tracking-tight">
                    {total.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
                  </span>
                </div>
                
                {step === 'cart' ? (
                  <button onClick={handleNextFromCart} disabled={items.length === 0} className="w-full bg-brand-teal text-white py-4 rounded-lg font-black text-[13px] shadow-lg hover:shadow-xl hover:bg-brand-blue transition-all tracking-[0.2em] flex items-center justify-center gap-3 disabled:opacity-50">
                    {quoteId ? "Passer la commande" : "Valider le panier"} <ArrowRight size={18} />
                  </button>
                ) : step === 'addresses' ? (
                  <button onClick={() => setStep('shipping')} className="w-full bg-brand-teal text-white py-4 rounded-lg font-black text-[13px] shadow-lg hover:bg-brand-blue transition-all tracking-[0.2em] flex items-center justify-center gap-3">
                    Suivant <ArrowRight size={18} />
                  </button>
                ) : step === 'shipping' ? (
                  <button onClick={() => setStep('payment')} className="w-full bg-brand-teal text-white py-4 rounded-lg font-black text-[13px] shadow-lg hover:bg-brand-blue transition-all tracking-[0.2em] flex items-center justify-center gap-3">
                    Passer au paiement <ArrowRight size={18} />
                  </button>
                ) : (
                  <button onClick={() => setStep('confirmation')} disabled={!paymentMethod} className="w-full bg-brand-teal text-white py-4 rounded-lg font-black text-[13px] shadow-lg hover:bg-brand-blue transition-all tracking-[0.2em] flex items-center justify-center gap-3 disabled:opacity-50">
                    Confirmer la commande <CheckCircle2 size={18} />
                  </button>
                )}
                
                {step !== 'cart' && (
                  <button onClick={() => {
                    if (step === 'addresses') setStep('cart');
                    if (step === 'shipping') setStep('addresses');
                    if (step === 'payment') setStep('shipping');
                  }} className="w-full flex items-center justify-center gap-2 text-[10px] font-black text-gray-400 hover:text-brand-blue transition-colors pt-2">
                    <ChevronLeft size={14} /> Revenir à l'étape précédente
                  </button>
                )}

                {step === 'cart' && !quoteId && (
                  <div className="text-center pt-2">
                    <button onClick={onClearCart} className="text-[10px] text-brand-red font-black hover:underline tracking-widest">Vider le panier</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDeliveryPopup && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-brand-blue p-6 text-white flex justify-between items-center"><h2 className="text-lg font-black uppercase tracking-widest flex items-center gap-3"><Truck size={24} className="text-brand-teal" /> Options de livraison</h2><button onClick={() => setShowDeliveryPopup(false)} className="hover:rotate-90 transition-transform"><X size={24} /></button></div>
            <div className="p-8">
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg mb-8 flex gap-4 items-start"><AlertCircle className="text-amber-500 shrink-0" size={24} /><p className="text-sm text-amber-800 font-medium leading-relaxed">Votre panier contient à la fois des produits <strong>en stock</strong> et des produits <strong>sur commande</strong>. Comment souhaitez-vous recevoir votre commande ?</p></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <button onClick={() => selectDeliveryMode('complete')} className="flex flex-col items-center text-center p-8 border-2 border-gray-100 rounded-xl hover:border-brand-blue hover:bg-brand-blue/5 transition-all group">
                  <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors"><Package size={32} /></div>
                  <h3 className="font-black text-gray-900 uppercase mb-2">Livraison Complète</h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed">Expédition en une seule fois dès que tous vos articles sont disponibles.</p>
                </button>
                <button onClick={() => selectDeliveryMode('partial')} className="flex flex-col items-center text-center p-8 border-2 border-gray-100 rounded-xl hover:border-brand-teal hover:bg-brand-teal/5 transition-all group">
                  <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-colors"><Truck size={32} /></div>
                  <h3 className="font-black text-gray-900 uppercase mb-2">Livraison Partielle</h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed">Expédition immédiate des articles en stock, puis du reste ultérieurement.</p>
                </button>
              </div>
              <div className="flex gap-4 p-4 bg-gray-50 rounded-lg text-[11px] text-gray-500"><Info size={16} className="shrink-0 text-brand-blue" /><p>Dans les deux cas, votre commande sera examinée par nos experts pour confirmer les délais des produits non disponibles avant validation finale. <strong>Vos produits en stock sont réservés.</strong></p></div>
            </div>
            <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end"><button onClick={() => setShowDeliveryPopup(false)} className="text-gray-400 font-bold text-xs hover:text-gray-600 mr-8">Annuler</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
