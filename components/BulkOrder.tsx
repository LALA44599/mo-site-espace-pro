
import React, { useState } from 'react';
import { Plus, Trash2, ShoppingCart, UploadCloud, Download, FileText, ChevronRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface BulkOrderProps {
  onAddToCart: (product: Product) => void;
  onNavigateHome?: () => void;
}

interface OrderRow {
  reference: string;
  quantity: number;
}

const BulkOrder: React.FC<BulkOrderProps> = ({ onAddToCart, onNavigateHome }) => {
  const [rows, setRows] = useState<OrderRow[]>([{ reference: '', quantity: 1 }]);
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const addRow = () => {
    setRows([...rows, { reference: '', quantity: 1 }]);
  };

  const removeRow = (index: number) => {
    if (rows.length > 1) {
      setRows(rows.filter((_, i) => i !== index));
    }
  };

  const downloadExampleFile = () => {
    // Créer les données du fichier Excel
    const exampleData = [
      ['Référence', 'Quantité'],
      ['2000001', '5'],
      ['2000002', '10'],
      ['2000003', '3']
    ];

    // Convertir en CSV (compatible Excel)
    const csvContent = exampleData
      .map(row => row.map(cell => `"${cell}"`).join(';'))
      .join('\n');

    // Créer un blob et le télécharger
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', 'exemple_commande_en_masse.csv');
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const updateRow = (index: number, field: keyof OrderRow, value: string | number) => {
    const newRows = [...rows];
    newRows[index] = { ...newRows[index], [field]: value };
    setRows(newRows);
  };

  const handleBulkAdd = () => {
    let count = 0;
    rows.forEach(row => {
      if (row.reference.trim()) {
        // Find product by absolute or gtin
        const product = PRODUCTS.find(p =>
          p.absolute === row.reference.trim() ||
          p.gtin.toLowerCase() === row.reference.trim().toLowerCase()
        );
        if (product) {
          for (let i = 0; i < row.quantity; i++) {
            onAddToCart(product);
          }
          count++;
        }
      }
    });

    if (count > 0) {
      alert(`${count} référence(s) ajoutée(s) au panier avec succès.`);
      setRows([{ reference: '', quantity: 1 }]);
    } else {
      alert("Aucun produit correspondant trouvé. Veuillez vérifier les références.");
    }
  };

  return (
    <div className="bg-[#f6f8fb] min-h-screen pb-20 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-8">
          <span className="cursor-pointer hover:text-brand-blue transition-colors" onClick={onNavigateHome}>Accueil</span>
          <ChevronRight size={12} />
          <span className="font-bold text-gray-900 uppercase">Commande Express</span>
        </div>

        <h1 className="text-3xl font-black text-gray-900 mb-2 uppercase tracking-tight">Commande express</h1>
        <p className="text-sm text-gray-500 mb-10">Ajoutez plusieurs produits dans votre panier par référence ou par import de fichier.</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Manual Entry Section */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden h-full">
              <div className="px-8 py-6 border-b border-gray-100 font-black text-[14px] uppercase tracking-wider text-gray-900 flex items-center gap-2">
                <FileText size={18} className="text-brand-teal" />
                Saisie par référence
              </div>

              <div className="p-8">
                <div className="space-y-4 mb-8">
                  {rows.map((row, idx) => (
                    <div key={idx} className="flex gap-4 items-end animate-in slide-in-from-left-2 duration-200">
                      <div className="flex-1">
                        {idx === 0 && <label className="block text-[11px] font-black text-gray-400 uppercase mb-2 tracking-widest">Référence (Absolu ou GTIN)</label>}
                        <input
                          type="text"
                          placeholder="Ex: 2611285"
                          value={row.reference}
                          onChange={(e) => updateRow(idx, 'reference', e.target.value)}
                          className="w-full h-12 bg-gray-50 border border-gray-200 rounded-[6px] px-4 text-sm font-bold outline-none focus:border-brand-teal focus:ring-4 focus:ring-brand-teal/5 transition-all"
                        />
                      </div>
                      <div className="w-24">
                        {idx === 0 && <label className="block text-[11px] font-black text-gray-400 uppercase mb-2 tracking-widest">Quantité</label>}
                        <input
                          type="number"
                          min="1"
                          value={row.quantity}
                          onChange={(e) => updateRow(idx, 'quantity', parseInt(e.target.value) || 1)}
                          className="w-full h-12 bg-gray-50 border border-gray-200 rounded-[6px] px-4 text-sm font-bold outline-none focus:border-brand-teal text-center"
                        />
                      </div>
                      <button
                        onClick={() => removeRow(idx)}
                        className={`h-12 w-12 flex items-center justify-center rounded-[6px] transition-all ${rows.length > 1 ? 'text-brand-red hover:bg-red-50 border border-transparent hover:border-red-100' : 'text-gray-200 cursor-not-allowed'}`}
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 items-center justify-between border-t border-gray-100 pt-8">
                  <button
                    onClick={addRow}
                    className="flex items-center gap-2 px-6 py-3 bg-white border border-brand-teal text-brand-teal rounded-lg text-[12px] font-black uppercase tracking-widest hover:bg-brand-teal/5 transition-all shadow-sm"
                  >
                    <Plus size={18} />
                    Ajouter une ligne
                  </button>

                  <button
                    onClick={handleBulkAdd}
                    className="flex items-center gap-3 px-10 py-4 bg-brand-teal text-white rounded-lg text-[13px] font-black uppercase tracking-[0.1em] hover:bg-brand-blue transition-all shadow-xl active:scale-95"
                  >
                    <ShoppingCart size={20} />
                    Ajouter au panier
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Import Section */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-8 py-6 border-b border-gray-100 font-black text-[14px] uppercase tracking-wider text-gray-900 flex items-center gap-2">
                <UploadCloud size={18} className="text-brand-blue" />
                Importez votre fichier
              </div>

              <div className="p-8">
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center mb-6 hover:border-brand-teal transition-colors group cursor-pointer relative overflow-hidden">
                  <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept=".csv" />
                  <UploadCloud size={40} className="mx-auto text-brand-blue mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-[13px] font-bold text-gray-900 mb-1 uppercase">Choisir un fichier CSV</p>
                  <p className="text-[11px] text-gray-400">Aucun fichier choisi</p>
                </div>

                <button className="w-full py-4 bg-brand-blue text-white rounded-lg text-[12px] font-black tracking-widest hover:bg-brand-teal transition-all shadow-lg flex items-center justify-center gap-2">
                  Importer un CSV
                </button>
              </div>
            </div>

            <div className="bg-brand-blue rounded-[10px] p-8 text-white shadow-xl relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-[14px] font-black uppercase mb-4 tracking-wider flex items-center gap-2">
                  <Download size={18} className="text-brand-teal" />
                  Fichier exemple
                </h3>
                <p className="text-[12px] opacity-80 leading-relaxed mb-8 font-medium">
                  Un fichier exemple est à votre disposition pour vous informer du format attendu (Référence;Quantité) pour effectuer cet import.
                </p>
                <button onClick={downloadExampleFile} className="w-full bg-brand-teal text-white py-3.5 rounded-lg font-black text-[11px] tracking-widest hover:bg-white hover:text-brand-blue transition-all flex items-center justify-center gap-2 shadow-md">
                  <Download size={16} />
                  Télécharger le fichier
                </button>
              </div>
              {/* Decorative detail */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700" />
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-[10px] p-6 flex gap-4 items-start">
              <AlertCircle className="text-amber-500 shrink-0" size={20} />
              <div>
                <p className="text-[11px] text-amber-900 font-bold uppercase mb-1">Important :</p>
                <p className="text-[11px] text-amber-800 leading-relaxed">
                  L'import remplace le contenu actuel de votre panier si les références sont identiques. Les produits non trouvés seront ignorés.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkOrder;
