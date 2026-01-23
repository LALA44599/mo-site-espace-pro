
import React, { useState, useMemo } from 'react';
import {
  FileText,
  Search,
  Filter,
  ArrowUpDown,
  ChevronRight,
  Globe,
  Database,
  Download,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ArrowRight,
  ChevronLeft
} from 'lucide-react';
import { Quote } from '../types';

interface QuotesListProps {
  onQuoteClick: (id: string) => void;
  onNavigateHome: () => void;
}

const MOCK_QUOTES: Quote[] = [
  { id: 'D2025-042', date: '2025-02-02', amount: 1250.00, status: 'VALIDE', type: 'WEB', itemsCount: 3 },
  { id: 'QT-885421', date: '2025-01-28', amount: 4450.50, status: 'VALIDE', type: 'IFS', itemsCount: 12 },
  { id: 'D2025-015', date: '2025-01-20', amount: 450.00, status: 'EN ATTENTE', type: 'WEB', itemsCount: 1 },
  { id: 'QT-884302', date: '2025-01-15', amount: 12890.00, status: 'TRANSFORMÉ', type: 'IFS', itemsCount: 24 },
  { id: 'D2024-892', date: '2024-12-15', amount: 3890.00, status: 'EXPIRÉ', type: 'WEB', itemsCount: 5 },
  { id: 'QT-882105', date: '2024-11-30', amount: 920.00, status: 'VALIDE', type: 'IFS', itemsCount: 2 },
  { id: 'D2024-789', date: '2024-11-15', amount: 2150.75, status: 'VALIDE', type: 'WEB', itemsCount: 8 },
  { id: 'QT-881001', date: '2024-10-30', amount: 6780.00, status: 'EN ATTENTE', type: 'IFS', itemsCount: 15 },
  { id: 'D2024-654', date: '2024-10-15', amount: 1890.50, status: 'TRANSFORMÉ', type: 'WEB', itemsCount: 6 },
  { id: 'QT-880502', date: '2024-09-30', amount: 3450.25, status: 'VALIDE', type: 'IFS', itemsCount: 10 },
  { id: 'D2024-521', date: '2024-09-15', amount: 5670.00, status: 'EXPIRÉ', type: 'WEB', itemsCount: 4 },
  { id: 'QT-880103', date: '2024-08-30', amount: 2340.75, status: 'VALIDE', type: 'IFS', itemsCount: 7 },
  { id: 'D2024-345', date: '2024-08-15', amount: 1980.50, status: 'EN ATTENTE', type: 'WEB', itemsCount: 3 },
  { id: 'QT-879504', date: '2024-07-30', amount: 4560.00, status: 'TRANSFORMÉ', type: 'IFS', itemsCount: 12 },
  { id: 'D2024-210', date: '2024-07-15', amount: 3210.25, status: 'VALIDE', type: 'WEB', itemsCount: 9 },
  { id: 'QT-878905', date: '2024-06-30', amount: 1870.50, status: 'EXPIRÉ', type: 'IFS', itemsCount: 5 },
];

const QuotesList: React.FC<QuotesListProps> = ({ onQuoteClick, onNavigateHome }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'WEB' | 'IFS'>('ALL');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredQuotes = useMemo(() => {
    return MOCK_QUOTES
      .filter(q => {
        const matchesSearch = q.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = typeFilter === 'ALL' || q.type === typeFilter;
        return matchesSearch && matchesType;
      })
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
      });
  }, [searchTerm, typeFilter, sortOrder]);

  const paginatedQuotes = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredQuotes.slice(startIndex, endIndex);
  }, [filteredQuotes, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredQuotes.length / itemsPerPage);

  const getStatusStyle = (status: Quote['status']) => {
    switch (status) {
      case 'VALIDE': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'EN ATTENTE': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'EXPIRÉ': return 'bg-red-50 text-red-600 border-red-100';
      case 'TRANSFORMÉ': return 'bg-blue-50 text-blue-600 border-blue-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  return (
    <div className="bg-[#f6f8fb] min-h-screen pb-20 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-8">
          <span className="cursor-pointer hover:text-brand-blue transition-colors" onClick={onNavigateHome}>Accueil</span>
          <ChevronRight size={12} />
          <span className="font-bold text-gray-900 uppercase">Mes Devis</span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Mes Devis</h1>
            <p className="text-sm text-gray-500 mt-1">Gérez vos devis Web et vos offres commerciales IFS synchronisées.</p>
          </div>
          <button className="bg-brand-blue text-white px-6 py-3 rounded-lg font-black text-[12px] tracking-widest hover:bg-brand-teal transition-all shadow-lg flex items-center gap-2">
            Demander un nouveau devis
          </button>
        </div>

        {/* Filters Bar */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm mb-8 flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-[240px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Rechercher par numéro de devis..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-11 pl-10 pr-4 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-teal focus:bg-white transition-all"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 h-11">
              <Filter size={16} className="text-gray-400" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as any)}
                className="bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer"
              >
                <option value="ALL">Tous les types</option>
                <option value="WEB">Devis WEB</option>
                <option value="IFS">Devis IFS</option>
              </select>
            </div>

            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 h-11">
              <ArrowUpDown size={16} className="text-gray-400" />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer"
              >
                <option value="desc">Plus récents</option>
                <option value="asc">Plus anciens</option>
              </select>
            </div>
          </div>
        </div>

        {/* Quotes Table */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Référence</th>
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Origine</th>
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Articles</th>
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Statut</th>
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest text-right">Montant HT</th>
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginatedQuotes.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-20 text-center">
                    <div className="flex flex-col items-center opacity-30">
                      <FileText size={48} className="mb-4" />
                      <p className="text-sm font-bold uppercase tracking-widest">Aucun devis trouvé</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedQuotes.map((quote) => (
                  <tr key={quote.id} className="group hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <span className="text-[13px] font-black text-gray-900 group-hover:text-brand-blue transition-colors">{quote.id}</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[10px] font-black uppercase tracking-widest ${quote.type === 'WEB' ? 'bg-brand-teal/5 text-brand-teal border-brand-teal/20' : 'bg-brand-blue/5 text-brand-blue border-brand-blue/20'
                        }`}>
                        {quote.type === 'WEB' ? <Globe size={12} /> : <Database size={12} />}
                        DEVIS {quote.type}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[12px] text-gray-500 font-medium">{new Date(quote.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[12px] text-gray-500 font-bold">{quote.itemsCount} pièces</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-black uppercase ${getStatusStyle(quote.status)}`}>
                        {quote.status === 'VALIDE' && <CheckCircle2 size={12} />}
                        {quote.status === 'EN ATTENTE' && <Clock size={12} />}
                        {quote.status === 'EXPIRÉ' && <XCircle size={12} />}
                        {quote.status === 'TRANSFORMÉ' && <CheckCircle2 size={12} />}
                        {quote.status}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <span className="text-[15px] font-black text-gray-900">{quote.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => onQuoteClick(quote.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-brand-teal/10 text-brand-teal rounded-lg text-[11px] font-black uppercase tracking-widest hover:bg-brand-teal hover:text-white transition-all"
                        >
                          Détails
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-8 flex justify-center">
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-400 hover:text-brand-blue disabled:opacity-30"
            >
              <ChevronLeft size={20} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 flex items-center justify-center rounded-lg border font-bold text-sm ${currentPage === page ? 'border-brand-blue bg-brand-blue text-white' : 'border-gray-200 bg-white text-gray-600 hover:border-brand-blue'}`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-400 hover:text-brand-blue disabled:opacity-30"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuotesList;
