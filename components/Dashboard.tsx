
import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  History,
  Box,
  MapPin,
  User,
  Building2,
  LogOut,
  Truck,
  Package,
  Clock,
  Heart,
  ChevronRight,
  ArrowRight,
  Eye,
  EyeOff,
  Building,
  Mail,
  Phone,
  Search,
  Calendar,
  ChevronLeft,
  ClipboardCheck,
  Home,
  ThumbsUp,
  Warehouse,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  CreditCard,
  Settings,
  Handshake,
  Check
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type TabId = 'dashboard' | 'history' | 'tracking' | 'navigation' | 'account' | 'enterprise';

interface DashboardProps {
  onLogout: () => void;
  initialTab?: TabId;
}

interface OrderProduct {
  id: string;
  name: string;
  reference: string;
  quantity: number;
  unitPrice: number;
  image: string;
}

interface Order {
  id: string;
  status: 'TERMINÉE' | 'EN COURS' | 'ANNULÉE';
  date: string;
  total: string;
  itemsCount: number;
  deliveryDate?: string;
  paymentMethod: string;
  billingAddress: {
    company: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  shippingAddress: {
    company: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
    recipient: string;
  };
  products: OrderProduct[];
}

interface NavProduct {
  id: string;
  name: string;
  image: string;
  brandLogo: string;
  isFavorite: boolean;
}

interface NavSection {
  date: string;
  products: NavProduct[];
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout, initialTab = 'dashboard' }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // History tab states
  const [historySearch, setHistorySearch] = useState('');

  // Navigation history states
  const [navSearch, setNavSearch] = useState('');

  // S'assurer que si la prop change, l'onglet change (utile pour la navigation footer)
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const navItems = [
    { id: 'dashboard' as TabId, label: t.dashboard.navDashboard, icon: <LayoutDashboard size={18} /> },
    { id: 'history' as TabId, label: t.dashboard.navHistory, icon: <History size={18} /> },
    { id: 'tracking' as TabId, label: t.dashboard.navTracking, icon: <Box size={18} /> },
    { id: 'navigation' as TabId, label: t.dashboard.navNavigation, icon: <MapPin size={18} /> },
    { id: 'account' as TabId, label: t.dashboard.navAccount, icon: <User size={18} /> },
    { id: 'enterprise' as TabId, label: t.dashboard.navEnterprise, icon: <Building2 size={18} /> },
  ];

  // État pour la pagination
  const [historyPage, setHistoryPage] = useState(1);
  const ordersPerPage = 10;

  const defaultBillingAddress = {
    company: 'SOCIETE ETS FAVA',
    address: '12 Rue Des Frênes, Zone Industrielle Sud',
    city: 'Nantes',
    postalCode: '44000',
    country: 'France'
  };

  const defaultShippingAddress = {
    company: 'SOCIETE ETS FAVA',
    address: '12 Rue Des Frênes, Zone Industrielle Sud',
    city: 'Nantes',
    postalCode: '44000',
    country: 'France',
    recipient: 'Kevin Gilbert'
  };

  const sampleProducts: OrderProduct[] = [
    { id: 'p1', name: 'Pompe hydraulique P3-075', reference: '2534308', quantity: 2, unitPrice: 445.00, image: '/images/product.png' },
    { id: 'p2', name: 'Moteur hydraulique M4-125', reference: '2534309', quantity: 1, unitPrice: 625.00, image: '/images/product.png' },
    { id: 'p3', name: 'Filtre hydraulique F200', reference: '2534310', quantity: 3, unitPrice: 85.00, image: '/images/product.png' },
    { id: 'p4', name: 'Joint torique kit complet', reference: '2534311', quantity: 5, unitPrice: 12.50, image: '/images/product.png' },
    { id: 'p5', name: 'Vérin hydraulique C5-080', reference: '2534312', quantity: 1, unitPrice: 340.00, image: '/images/product.png' },
  ];

  const allOrders: Order[] = [
    { id: 'S1058407', status: 'TERMINÉE', date: '07 DÉC, 2019 23:26', total: '1500€', itemsCount: 5, deliveryDate: '12 DÉC, 2019', paymentMethod: 'Virement bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'EN COURS', date: '30 DÉC, 2019 07:52', total: '1500€', itemsCount: 5, paymentMethod: 'Carte bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'ANNULÉE', date: '07 DÉC, 2019 23:26', total: '1500€', itemsCount: 5, paymentMethod: 'Virement bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'TERMINÉE', date: '5 FÉV, 2019 19:28', total: '1500€', itemsCount: 5, deliveryDate: '10 FÉV, 2019', paymentMethod: 'Prélèvement', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'TERMINÉE', date: '30 MAR, 2019 07:52', total: '1500€', itemsCount: 5, deliveryDate: '04 AVR, 2019', paymentMethod: 'Virement bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'ANNULÉE', date: '04 JUIN, 2019 21:42', total: '1500€', itemsCount: 5, paymentMethod: 'Carte bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'TERMINÉE', date: '24 AOU, 2019 19:28', total: '1500€', itemsCount: 5, deliveryDate: '29 AOU, 2019', paymentMethod: 'Virement bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'TERMINÉE', date: '20 MAR, 2019 23:14', total: '1500€', itemsCount: 5, deliveryDate: '25 MAR, 2019', paymentMethod: 'Prélèvement', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'TERMINÉE', date: '19 JAN, 2019 21:42', total: '1500€', itemsCount: 5, deliveryDate: '24 JAN, 2019', paymentMethod: 'Virement bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'TERMINÉE', date: '5 JUI, 2019 07:52', total: '1500€', itemsCount: 5, deliveryDate: '10 JUI, 2019', paymentMethod: 'Carte bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'ANNULÉE', date: '26 AVR, 2019 05:18', total: '1500€', itemsCount: 5, paymentMethod: 'Virement bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'TERMINÉE', date: '14 JUI, 2019 07:52', total: '1500€', itemsCount: 5, deliveryDate: '19 JUI, 2019', paymentMethod: 'Prélèvement', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'TERMINÉE', date: '14 JUI, 2019 07:52', total: '1500€', itemsCount: 5, deliveryDate: '19 JUI, 2019', paymentMethod: 'Virement bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'TERMINÉE', date: '14 JUI, 2019 07:52', total: '1500€', itemsCount: 5, deliveryDate: '19 JUI, 2019', paymentMethod: 'Carte bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
    { id: 'S1058407', status: 'TERMINÉE', date: '14 JUI, 2019 07:52', total: '1500€', itemsCount: 5, deliveryDate: '19 JUI, 2019', paymentMethod: 'Virement bancaire', billingAddress: defaultBillingAddress, shippingAddress: defaultShippingAddress, products: sampleProducts },
  ];

  const navigationData: NavSection[] = [
    {
      date: 'AUJOURD\'HUI',
      products: [
        { id: 'n1', name: 'Pompe hydraulique – Série P2 Haute Pression', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_danfoss.png', isFavorite: true },
        { id: 'n2', name: 'Moteur Perkins Série 400 - Diesel Industriel', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_perkins.png', isFavorite: false },
        { id: 'n3', name: 'Distributeur Parker D1VW - Valve Directionnelle', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_parker.png', isFavorite: true },
        { id: 'n4', name: 'Filtre Hydraulique Donaldson P164375', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_donaldson.png', isFavorite: false },
        { id: 'n5', name: 'Vérin Hydraulique Bosch Rexroth CDT3', image: '/images/product.png', brandLogo: '/assets/logo-bosch.png', isFavorite: false },
        { id: 'n6', name: 'Joint Haute Pression Parker O-Ring Kit', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_parker.png', isFavorite: true },
      ]
    },
    {
      date: 'HIER',
      products: [
        { id: 'n7', name: 'Moteur Hydraulique Danfoss OMT 315', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_danfoss.png', isFavorite: false },
        { id: 'n8', name: 'Accumulateur Hydraulique Parker A1N0', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_parker.png', isFavorite: true },
        { id: 'n9', name: 'Pompe à Engrenages Bosch Rexroth AZPF', image: '/images/product.png', brandLogo: '/assets/logo-bosch.png', isFavorite: false },
        { id: 'n10', name: 'Filtre à Air Donaldson P608667', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_donaldson.png', isFavorite: false },
        { id: 'n11', name: 'Vanne Proportionnelle Parker D3FP', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_parker.png', isFavorite: true },
        { id: 'n12', name: 'Bloc Hydraulique Danfoss PVG32', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_danfoss.png', isFavorite: false },
      ]
    },
    {
      date: 'CETTE SEMAINE',
      products: [
        { id: 'n13', name: 'Moteur Diesel Perkins 1104D-44T', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_perkins.png', isFavorite: true },
        { id: 'n14', name: 'Pompe Hydraulique Parker PV180', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_parker.png', isFavorite: false },
        { id: 'n15', name: 'Cartouche Filtre Donaldson P551329', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_donaldson.png', isFavorite: false },
        { id: 'n16', name: 'Distributeur Hydraulique Bosch 0811', image: '/images/product.png', brandLogo: '/assets/logo-bosch.png', isFavorite: true },
        { id: 'n17', name: 'Flexible Hydraulique Parker 471TC', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_parker.png', isFavorite: false },
        { id: 'n18', name: 'Manomètre Digital Danfoss AKS', image: '/images/product.png', brandLogo: 'https://www.secodi.fr/images/logo_danfoss.png', isFavorite: true },
      ]
    }
  ];

  const getStatusStyle = (status: Order['status']) => {
    switch (status) {
      case 'TERMINÉE': return 'bg-brand-teal text-brand-white';
      case 'EN COURS': return 'bg-brand-blue-50 text-brand-blue';
      case 'ANNULÉE': return 'bg-brand-red text-brand-white';
      default: return 'bg-brand-gray-50 text-brand-black';
    }
  };

  const renderAccountView = () => (
    <div className="flex flex-col gap-8 w-full py-4 animate-in fade-in duration-300">
      {/* Bloc Compte Utilisateur */}
      <div className="bg-white rounded-lg p-10 shadow-lg w-full">
        <h2 className="text-[12px] font-black text-brand-black uppercase tracking-widest mb-10">{t.dashboard.userAccount}</h2>
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="flex flex-col items-center shrink-0">
            <div className="relative group">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-brand-teal shadow-lg">
                <img src="https://i.pravatar.cc/150?img=11" alt="Kevin Gilbert" className="w-full h-full object-cover" />
              </div>
              <button className="absolute bottom-0 right-0 bg-brand-blue text-brand-white p-2 rounded-full shadow-lg hover:bg-brand-teal transition-colors">
                <Settings size={16} />
              </button>
            </div>
          </div>
          <div className="flex-1 grid gap-6 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-teal uppercase tracking-tighter">{t.dashboard.firstName}</label>
                <input type="text" defaultValue="Kevin" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-teal uppercase tracking-tighter">{t.dashboard.lastName}</label>
                <input type="text" defaultValue="Gilbert" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-teal uppercase tracking-tighter">{t.dashboard.position}</label>
                <input type="text" defaultValue="Technicien de maintenance" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-teal uppercase tracking-tighter">{t.dashboard.proEmail}</label>
                <input type="email" defaultValue="kevin.gilbert@secodi.fr" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-teal uppercase tracking-tighter">{t.dashboard.mobile}</label>
              <input type="text" defaultValue="06 89 58 64 78" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
            </div>
          </div>
        </div>
      </div>

      {/* Bloc Changement de mot de passe */}
      <div className="bg-white rounded-lg p-10 shadow-lg w-full">
        <h2 className="text-[12px] font-black text-brand-black uppercase tracking-widest mb-10">{t.dashboard.changePassword}</h2>
        <div className="max-w-md">
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-teal uppercase">{t.dashboard.currentPassword}</label>
              <div className="relative">
                <input type={showCurrentPassword ? "text" : "password"} className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] outline-none focus:border-brand-teal text-brand-black" />
                <button onClick={() => setShowCurrentPassword(!showCurrentPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray hover:text-brand-teal transition-colors">
                  {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-teal uppercase">{t.dashboard.newPassword}</label>
              <div className="relative">
                <input type={showNewPassword ? "text" : "password"} className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] outline-none focus:border-brand-teal text-brand-black" />
                <button onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray hover:text-brand-teal transition-colors">
                  {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button className="w-full bg-brand-teal text-brand-white px-6 py-3 rounded-lg text-[11px] font-bold tracking-wider hover:bg-brand-blue transition-all shadow-sm">
              {t.dashboard.updatePassword}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEnterpriseView = () => (
    <div className="flex flex-col gap-8 w-full py-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-lg p-10 shadow-lg w-full">
        <h2 className="text-[12px] font-black text-brand-black uppercase tracking-widest mb-10 pb-4">{t.dashboard.companyDetails}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">
          <div className="space-y-6">
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 bg-brand-light-gray border border-brand-light-gray rounded-lg flex items-center justify-center text-brand-blue shrink-0 shadow-inner">
                <Building size={32} />
              </div>
              <div>
                <h3 className="text-[16px] font-black text-brand-black uppercase tracking-tight">SOCIETE ETS FAVA</h3>
                <p className="text-[12px] text-brand-gray font-medium">S.A.S. au capital de 250 000 €</p>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-gray uppercase tracking-tighter">{t.dashboard.siret}</label>
                <div className="px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-bold">440 258 741 00012</div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-gray uppercase tracking-tighter">{t.dashboard.vatNumber}</label>
                <div className="px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-bold">FR 85 440258741</div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-gray uppercase tracking-tighter">{t.dashboard.apeCode}</label>
                <div className="px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-bold">4661Z</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-[13px] font-bold text-brand-black uppercase mb-4">{t.dashboard.billingAddress}</h4>
            <div className="p-6 bg-brand-light-gray border border-brand-light-gray rounded-xl space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-teal mt-0.5" />
                <p className="text-[13px] text-brand-gray leading-relaxed font-medium">
                  12 Rue Des Frênes<br />
                  Zone Industrielle Sud<br />
                  44000 Nantes, France
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-brand-teal" />
                <p className="text-[13px] text-brand-gray font-medium">02 40 98 75 41</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-brand-teal" />
                <p className="text-[13px] text-brand-gray font-medium">compta@ets-fava.fr</p>
              </div>
            </div>

            <h4 className="text-[13px] font-bold text-brand-black uppercase mb-4 pt-4">{t.dashboard.paymentTerms}</h4>
            <div className="flex items-center gap-3 p-4 bg-brand-teal-50 border border-brand-teal-50 rounded-lg text-brand-teal">
              <ShieldCheck size={20} />
              <span className="text-[12px] font-bold uppercase">{t.dashboard.payment30Days}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Adresse de Facturation et Livraison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Adresse de Facturation */}
        <div className="bg-white rounded-lg p-10 shadow-lg w-full">
          <h2 className="text-[12px] font-black text-brand-black uppercase tracking-widest mb-10">{t.dashboard.defaultBillingAddress}</h2>

          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-black">{t.dashboard.companyName}</label>
              <input type="text" defaultValue="SOCIETE ETS FAVA" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-black">Addresse</label>
              <input type="text" defaultValue="Road No. 13/x, House no. 1320/C, Flat No. 5D" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-black">Pays</label>
              <input type="text" defaultValue="France" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-black">Région</label>
              <select className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal">
                <option>Pays de la Loire</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-black">Ville</label>
                <select className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal">
                  <option>Dhaka</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-black">Code postal</label>
                <input type="text" defaultValue="1207" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>
            </div>

            <div className="border-t border-brand-light-gray pt-6 mt-6">
              <h3 className="text-[11px] font-bold text-brand-black mb-4">Contact facturation</h3>
              <div className="grid grid-cols-2 gap-6 mb-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-brand-black">Prénom</label>
                  <input type="text" defaultValue="Kevin" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-brand-black">Nom</label>
                  <input type="text" defaultValue="Gilbert" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
                </div>
              </div>
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-[11px] font-bold text-brand-black">E-mail facturation</label>
                <input type="email" defaultValue="kevin12345@gmail.com" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-black">Téléphone facturation</label>
                <input type="text" defaultValue="+1-202-555-0118" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>
            </div>
          </div>
        </div>

        {/* Adresse de Livraison */}
        <div className="bg-white rounded-lg p-10 shadow-lg w-full">
          <h2 className="text-[12px] font-black text-brand-black uppercase tracking-widest mb-10">ADRESSE DE LIVRAISON (PAR DÉFAUT)</h2>

          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-black">Nom de la société</label>
              <input type="text" defaultValue="SOCIETE ETS FAVA" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-black">Addresse</label>
              <input type="text" defaultValue="Road No. 13/x, House no. 1320/C, Flat No. 5D" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-black">Pays</label>
              <input type="text" defaultValue="France" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-brand-black">Région</label>
              <select className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal">
                <option>Pays de la Loire</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-black">Ville</label>
                <select className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal">
                  <option>Dhaka</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-black">Code postal</label>
                <input type="text" defaultValue="1207" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>
            </div>

            <div className="border-t border-brand-light-gray pt-6 mt-6">
              <h3 className="text-[11px] font-bold text-brand-black mb-4">Contact Livraison</h3>
              <div className="grid grid-cols-2 gap-6 mb-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-brand-black">Prénom</label>
                  <input type="text" defaultValue="Kevin" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-brand-black">Nom</label>
                  <input type="text" defaultValue="Gilbert" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
                </div>
              </div>
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-[11px] font-bold text-brand-black">E-mail livraison</label>
                <input type="email" defaultValue="kevin12345@gmail.com" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-brand-black">Téléphone livraison</label>
                <input type="text" defaultValue="+1-202-555-0118" className="w-full px-4 py-2.5 bg-brand-light-gray border border-brand-light-gray rounded-lg text-[13px] text-brand-black font-medium outline-none focus:border-brand-teal" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDashboardView = () => (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-brand-black mb-2">{t.dashboard.hello}, Kevin</h1>
        <p className="text-sm text-brand-gray leading-relaxed">
          {t.dashboard.dashboardIntro} <button onClick={() => setActiveTab('account')} className="text-brand-teal hover:underline font-medium">{t.dashboard.profileInfo}</button>, {t.dashboard.companyData && <button onClick={() => setActiveTab('enterprise')} className="text-brand-teal hover:underline font-medium">{t.dashboard.companyData}</button>} {t.dashboard.allOrders && <button onClick={() => setActiveTab('history')} className="text-brand-teal hover:underline font-medium">{t.dashboard.allOrders}</button>}. {t.dashboard.contactRequest} <a href="tel:0240951313" className="text-brand-teal hover:underline font-medium">{t.dashboard.contactAt} 02.40.95.13.13</a> {t.dashboard.orByEmail} <a href="mailto:contact@secodi.fr" className="text-brand-teal hover:underline font-medium">contact@secodi.fr</a>
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6 mb-8 items-stretch">
        {/* Informations du compte */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-lg shadow-lg flex flex-col">
          <div className="p-6 flex-1 flex flex-col">
            <h2 className="text-xs font-bold text-gray-500 uppercase mb-5">{t.dashboard.accountInfo}</h2>
            <div className="flex items-start gap-3 mb-5">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0">
                <img src="https://i.pravatar.cc/150?img=11" alt="Kevin Gilbert" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm leading-tight">Kevin Gilbert</h3>
                <p className="text-xs text-gray-500 mt-0.5">Nantes-44000, France</p>
              </div>
            </div>
            <div className="space-y-2 text-xs mb-5 flex-1">
              <div className="flex items-start gap-1">
                <span className="font-semibold text-gray-600">E-mail :</span>
                <span className="text-gray-800">kevin.gilbert@gmail.com</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-semibold text-gray-600">Fonction :</span>
                <span className="text-gray-800">Technicien de maintenance</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-semibold text-gray-600">Mobile :</span>
                <span className="text-gray-800">+33 7 82 65 41 09</span>
              </div>
            </div>
            <button onClick={() => setActiveTab('account')} className="w-full py-2 bg-brand-teal text-white rounded text-xs font-bold hover:bg-brand-blue transition-all mt-auto">
              {t.dashboard.viewAccount}
            </button>
          </div>
        </div>
        {/* Informations de l'entreprise */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-lg shadow-lg flex flex-col">
          <div className="p-6 flex-1 flex flex-col">
            <h2 className="text-xs font-bold text-gray-500 uppercase mb-5">{t.dashboard.companyInfo}</h2>
            <h3 className="font-bold text-gray-900 text-sm mb-2">SOCIETE ETS FAVA</h3>
            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
              12 Rue Des Frênes<br />
              44000 Nantes, France
            </p>
            <div className="space-y-2 text-xs mb-5 flex-1">
              <div className="flex items-start gap-1">
                <span className="font-semibold text-gray-600">TVA :</span>
                <span className="text-gray-800">FR12345678901</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-semibold text-gray-600">Numéro client :</span>
                <span className="text-gray-800">147858</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="font-semibold text-gray-600">Téléphone :</span>
                <span className="text-gray-800">02 40 54 68 94</span>
              </div>
            </div>
            <button onClick={() => setActiveTab('enterprise')} className="w-full py-2 bg-brand-teal text-white rounded text-xs font-bold hover:bg-brand-blue transition-all mt-auto">
              {t.dashboard.viewInfo}
            </button>
          </div>
        </div>
        {/* Stats cards */}
        <div className="col-span-12 lg:col-span-4 grid grid-cols-1 gap-4">
          <div className="bg-brand-blue text-white rounded-lg shadow-lg p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded flex items-center justify-center shrink-0">
              <Truck size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold leading-none">154</p>
              <p className="text-[10px] opacity-90 mt-1">{t.dashboard.totalOrders}</p>
            </div>
          </div>
          <div className="bg-brand-blue text-white rounded-lg shadow-lg p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded flex items-center justify-center shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold leading-none">05</p>
              <p className="text-[10px] opacity-90 mt-1">{t.dashboard.pendingOrders}</p>
            </div>
          </div>
          <div className="bg-brand-blue text-white rounded-lg shadow-lg p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded flex items-center justify-center shrink-0">
              <Package size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold leading-none">149</p>
              <p className="text-[10px] opacity-90 mt-1">{t.dashboard.completedOrders}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-lg mb-8 overflow-hidden">
        <div className="px-6 py-4 flex justify-between items-center">
          <h2 className="text-xs font-bold text-gray-900 uppercase">{t.dashboard.recentOrders}</h2>
          <button onClick={() => setActiveTab('history')} className="text-xs font-bold text-brand-teal flex items-center gap-1 hover:underline">
            {t.dashboard.viewAll} <ArrowRight size={14} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">{t.dashboard.orderId}</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">{t.dashboard.status}</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">{t.dashboard.date}</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">{t.dashboard.total}</th>
                <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase text-right">{t.dashboard.action}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {allOrders.slice(0, 7).map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-brand-blue">{order.id}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${getStatusStyle(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-900">
                    {order.total} <span className="text-gray-500 font-normal">({order.itemsCount} {t.dashboard.products})</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => {
                        setSelectedOrderId(order.id);
                        setActiveTab('tracking');
                      }}
                      className="text-brand-teal text-sm font-bold hover:underline inline-flex items-center gap-1"
                    >
                      {t.dashboard.viewDetails} <ArrowRight size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Meilleures Ventes Section */}
      <div className="bg-white rounded-xl shadow-lg mb-8 overflow-hidden">
        <div className="px-8 py-6 flex justify-between items-center bg-gray-50">
          <h2 className="text-[11px] font-bold text-brand-black uppercase tracking-widest">{t.dashboard.bestSellers}</h2>
          <button className="text-[11px] font-bold text-brand-teal flex items-center gap-1 hover:underline group">{t.dashboard.viewAll} <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" /></button>
        </div>
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'POMPE HYDRAULIQUE P3', absolu: '2534308', fournisseur: 'Parker', gtin: 'P3-075-R-01', price: 890.00, stock: 15 },
              { name: 'MOTEUR HYDRAULIQUE M4', absolu: '2534309', fournisseur: 'Danfoss', gtin: 'M4-125-L-02', price: 1250.00, stock: 8 },
              { name: 'DISTRIBUTEUR VALVE V2', absolu: '2534310', fournisseur: 'Parker', gtin: 'V2-045-C-03', price: 450.00, stock: 22 },
              { name: 'VÉRIN HYDRAULIQUE C5', absolu: '2534311', fournisseur: 'Bosch', gtin: 'C5-080-H-04', price: 680.00, stock: 12 }
            ].map((product, i) => (
              <div key={i} className="flex flex-col group h-full cursor-pointer bg-white rounded-[5px] overflow-hidden shadow-md hover:shadow-xl transition-all">
                <div className="relative aspect-square p-6 bg-brand-white">
                  <button className="absolute top-3 right-3 transition-colors z-20 p-1.5 rounded-full hover:bg-gray-100 text-brand-teal/40 group-hover:text-brand-teal">
                    <Heart size={20} />
                  </button>
                  <img src="/images/product.png" alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                </div>

                <div className="flex-1 flex flex-col p-4">
                  <h3 className="text-[12px] font-black text-brand-black mb-3 line-clamp-2 min-h-[32px] leading-tight text-center uppercase">
                    {product.name}
                  </h3>

                  <div className="flex flex-col items-center gap-1 mb-3 text-[10px]">
                    <p className="text-brand-gray font-medium">
                      Absolu : <span className="text-brand-black font-bold">{product.absolu}</span>
                    </p>
                    <p className="text-brand-gray font-medium">
                      Fournisseur : <span className="text-brand-black font-bold">{product.fournisseur}</span>
                    </p>
                    <p className="text-brand-blue font-bold bg-brand-blue/5 px-2 py-0.5 rounded">
                      GTIN : {product.gtin}
                    </p>
                  </div>

                  <div className="mb-3 text-center">
                    <p className="text-lg font-black text-brand-blue">
                      {product.price.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} € HT
                    </p>
                    <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold mt-1 text-emerald-500">
                      <CheckCircle2 size={12} />
                      En stock
                    </div>
                  </div>

                  <button className="w-full bg-brand-teal text-brand-white py-3 rounded-[5px] text-[11px] font-bold hover:bg-brand-blue transition-all mt-auto shadow-sm tracking-wide">
                    Ajouter au panier
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderHistoryView = () => {
    const filteredOrders = allOrders.filter(o =>
      o.id.toLowerCase().includes(historySearch.toLowerCase()) ||
      o.status.toLowerCase().includes(historySearch.toLowerCase())
    );

    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    const paginatedOrders = filteredOrders.slice(
      (historyPage - 1) * ordersPerPage,
      historyPage * ordersPerPage
    );

    // Si une commande est sélectionnée, afficher les détails
    if (selectedOrderId) {
      const orderIndex = allOrders.findIndex(o => o.id === selectedOrderId);
      const order = allOrders[orderIndex];
      if (!order) return null;

      return (
        <div className="animate-in fade-in duration-300">
          <div className="mb-6">
            <button
              onClick={() => setSelectedOrderId(null)}
              className="flex items-center gap-2 text-brand-teal hover:underline text-sm font-bold"
            >
              <ChevronLeft size={16} /> Retour à l'historique
            </button>
          </div>

          <header className="mb-8">
            <h2 className="text-2xl font-bold text-brand-black mb-1">Détails de la commande {order.id}</h2>
            <p className="text-sm text-brand-gray">Commande passée le {order.date}</p>
          </header>

          {/* Statut et livraison */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h4 className="text-[11px] font-bold text-brand-gray uppercase mb-4">Statut de la commande</h4>
              <span className={`px-3 py-1.5 rounded-md text-[11px] font-bold ${getStatusStyle(order.status)}`}>
                {order.status}
              </span>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h4 className="text-[11px] font-bold text-brand-gray uppercase mb-4">Date de livraison</h4>
              <p className="text-sm font-bold text-brand-black">
                {order.deliveryDate || 'En attente'}
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h4 className="text-[11px] font-bold text-brand-gray uppercase mb-4">Moyen de paiement</h4>
              <div className="flex items-center gap-2">
                <CreditCard size={18} className="text-brand-blue" />
                <p className="text-sm font-bold text-brand-black">{order.paymentMethod}</p>
              </div>
            </div>
          </div>

          {/* Produits commandés */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="text-[12px] font-bold text-brand-black uppercase">Produits commandés ({order.products.length})</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {order.products.map((product) => (
                <div key={product.id} className="p-6 flex items-center gap-6">
                  <div className="w-20 h-20 bg-gray-50 rounded-lg overflow-hidden shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-brand-black mb-1">{product.name}</h4>
                    <p className="text-xs text-brand-gray">Réf: {product.reference}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-brand-gray mb-1">Quantité</p>
                    <p className="text-sm font-bold text-brand-black">{product.quantity}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-brand-gray mb-1">Prix unitaire</p>
                    <p className="text-sm font-bold text-brand-black">{product.unitPrice.toFixed(2)} €</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-brand-gray mb-1">Total</p>
                    <p className="text-sm font-bold text-brand-blue">{(product.unitPrice * product.quantity).toFixed(2)} €</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 bg-gray-50 flex justify-end">
              <div className="text-right">
                <p className="text-xs text-brand-gray mb-1">Total commande HT</p>
                <p className="text-xl font-bold text-brand-blue">{order.total}</p>
              </div>
            </div>
          </div>

          {/* Adresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Adresse de facturation */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-[12px] font-bold text-brand-black uppercase mb-6">Adresse de facturation</h3>
              <div className="space-y-3">
                <p className="text-sm font-bold text-brand-black">{order.billingAddress.company}</p>
                <p className="text-sm text-brand-gray">{order.billingAddress.address}</p>
                <p className="text-sm text-brand-gray">{order.billingAddress.postalCode} {order.billingAddress.city}</p>
                <p className="text-sm text-brand-gray">{order.billingAddress.country}</p>
              </div>
            </div>

            {/* Adresse de livraison */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-[12px] font-bold text-brand-black uppercase mb-6">Adresse de livraison</h3>
              <div className="space-y-3">
                <p className="text-sm font-bold text-brand-black">{order.shippingAddress.recipient}</p>
                <p className="text-sm text-brand-gray">{order.shippingAddress.company}</p>
                <p className="text-sm text-brand-gray">{order.shippingAddress.address}</p>
                <p className="text-sm text-brand-gray">{order.shippingAddress.postalCode} {order.shippingAddress.city}</p>
                <p className="text-sm text-brand-gray">{order.shippingAddress.country}</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="animate-in fade-in duration-300">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-[13px] font-black text-brand-black uppercase tracking-tight">Historique des commandes</h2>
          <div className="flex items-center gap-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray" size={16} />
              <input
                type="text"
                placeholder="Rechercher par ID de commande"
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-brand-white border border-brand-light-gray rounded-lg text-sm outline-none focus:border-brand-teal text-brand-black"
              />
            </div>
            <div className="relative w-40">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray" size={16} />
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                className="w-full pl-10 pr-4 py-2 bg-brand-white border border-brand-light-gray rounded-lg text-sm outline-none focus:border-brand-teal text-brand-black"
              />
            </div>
          </div>
        </header>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full text-left text-[13px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-bold text-brand-gray uppercase tracking-tight text-[11px]">ID Commande</th>
                <th className="px-6 py-4 font-bold text-brand-gray uppercase tracking-tight text-[11px]">Statut</th>
                <th className="px-6 py-4 font-bold text-brand-gray uppercase tracking-tight text-[11px]">Date</th>
                <th className="px-6 py-4 font-bold text-brand-gray uppercase tracking-tight text-[11px]">Total</th>
                <th className="px-6 py-4 font-bold text-brand-gray uppercase tracking-tight text-[11px] text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedOrders.map((order, idx) => (
                <tr key={`${order.id}-${idx}`} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-brand-black">{order.id}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-[10px] font-bold ${getStatusStyle(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-brand-gray">{order.date}</td>
                  <td className="px-6 py-4 font-bold text-brand-black">{order.total} <span className="text-brand-gray font-normal">({order.itemsCount} produits)</span></td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setSelectedOrderId(order.id)}
                      className="text-brand-teal font-bold hover:underline text-sm"
                    >
                      Voir détails
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              onClick={() => setHistoryPage(p => Math.max(1, p - 1))}
              disabled={historyPage === 1}
              className="w-10 h-10 rounded-full border border-brand-teal text-brand-teal flex items-center justify-center hover:bg-brand-teal hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setHistoryPage(page)}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  historyPage === page
                    ? 'bg-brand-teal text-white'
                    : 'text-brand-gray hover:bg-gray-100'
                }`}
              >
                {page.toString().padStart(2, '0')}
              </button>
            ))}

            <button
              onClick={() => setHistoryPage(p => Math.min(totalPages, p + 1))}
              disabled={historyPage === totalPages}
              className="w-10 h-10 rounded-full border border-brand-teal text-brand-teal flex items-center justify-center hover:bg-brand-teal hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderTrackingView = () => {
    // Si une commande est sélectionnée, afficher les détails
    if (selectedOrderId) {
      const order = allOrders.find(o => o.id === selectedOrderId);
      if (!order) return null;

      return (
        <div className="animate-in fade-in duration-300">
          <div className="mb-6">
            <button
              onClick={() => setSelectedOrderId(null)}
              className="flex items-center gap-2 text-brand-teal hover:underline text-sm font-bold"
            >
              <ChevronLeft size={16} /> Retour à la liste des commandes
            </button>
          </div>
          <header className="mb-8">
            <h2 className="text-2xl font-bold text-brand-black mb-1">Suivi de commande {order.id}</h2>
            <p className="text-sm text-brand-gray">Détails et état d'avancement de votre livraison.</p>
          </header>

      {/* Horizontal Progress Tracker */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
        <div className="relative">
          {/* Progress Line Background */}
          <div className="absolute top-5 left-[60px] right-[60px] h-[3px] bg-gray-200 rounded-full" />
          {/* Progress Line Active */}
          <div className="absolute top-5 left-[60px] h-[3px] bg-emerald-500 rounded-full" style={{ width: '50%' }} />

          {/* Steps */}
          <div className="flex justify-between relative">
            {/* Step 1 - Commande validée */}
            <div className="flex flex-col items-center w-[120px]">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white mb-3 z-10 border-4 border-white shadow-md">
                <Check size={20} strokeWidth={3} />
              </div>
              <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center mb-2">
                <ClipboardCheck size={24} className="text-emerald-600" />
              </div>
              <p className="text-[11px] font-bold text-brand-black text-center">Commande validée</p>
            </div>

            {/* Step 2 - Préparation */}
            <div className="flex flex-col items-center w-[120px]">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white mb-3 z-10 border-4 border-white shadow-md">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center mb-2">
                <Package size={24} className="text-emerald-500" />
              </div>
              <p className="text-[11px] font-bold text-brand-black text-center">Préparation</p>
            </div>

            {/* Step 3 - En transit */}
            <div className="flex flex-col items-center w-[120px]">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center mb-3 z-10 border-4 border-white shadow-md">
                <div className="w-3 h-3 bg-gray-400 rounded-full" />
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                <Truck size={24} className="text-gray-400" />
              </div>
              <p className="text-[11px] font-medium text-brand-gray text-center">En transit</p>
            </div>

            {/* Step 4 - Livré */}
            <div className="flex flex-col items-center w-[120px]">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center mb-3 z-10 border-4 border-white shadow-md">
                <div className="w-3 h-3 bg-gray-400 rounded-full" />
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                <Handshake size={24} className="text-gray-400" />
              </div>
              <p className="text-[11px] font-medium text-brand-gray text-center">Livré</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h4 className="text-[11px] font-bold text-brand-gray uppercase mb-4">N° de suivi</h4>
          <p className="text-sm font-bold text-brand-black mb-1">FR-SECODI-45218547</p>
          <a href="#" className="text-xs text-brand-teal font-bold hover:underline">Suivre sur le site du transporteur</a>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h4 className="text-[11px] font-bold text-brand-gray uppercase mb-4">Destination</h4>
          <p className="text-sm font-bold text-brand-black mb-1">Kevin Gilbert</p>
          <p className="text-xs text-brand-gray">12 Rue Des Frênes, 44000 Nantes</p>
        </div>
      </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h4 className="text-[11px] font-bold text-brand-black uppercase mb-8">Historique détaillé</h4>
            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-brand-light-gray">
              <div className="flex gap-6 relative">
                <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white z-10 shadow-sm">
                  <Check size={14} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-brand-black">Commande validée</p>
                  <p className="text-xs text-brand-gray">30 Jan, 2025 - 08:30</p>
                </div>
              </div>
              <div className="flex gap-6 relative">
                <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white z-10 shadow-sm animate-pulse">
                  <Package size={12} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-brand-black">Préparation en entrepôt</p>
                  <p className="text-xs text-brand-gray">En cours...</p>
                </div>
              </div>
              <div className="flex gap-6 relative opacity-40">
                <div className="w-6 h-6 rounded-full bg-gray-300 z-10" />
                <div className="flex-1">
                  <p className="text-sm font-bold text-brand-black">En transit</p>
                  <p className="text-xs text-brand-gray">En attente</p>
                </div>
              </div>
              <div className="flex gap-6 relative opacity-40">
                <div className="w-6 h-6 rounded-full bg-gray-300 z-10" />
                <div className="flex-1">
                  <p className="text-sm font-bold text-brand-black">Livraison effectuée</p>
                  <p className="text-xs text-brand-gray">En attente</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Sinon, afficher la liste des commandes
    return (
      <div className="animate-in fade-in duration-300">
        <header className="mb-8">
          <h2 className="text-2xl font-bold text-brand-black mb-1">Suivi de commandes</h2>
          <p className="text-sm text-brand-gray">Suivez l'état d'avancement de toutes vos commandes en cours.</p>
        </header>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">ID COMMANDE</th>
                  <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">STATUT</th>
                  <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">DATE</th>
                  <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">TOTAL</th>
                  <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {allOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-brand-blue">{order.id}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">
                      {order.total} <span className="text-gray-500 font-normal">({order.itemsCount} Produits)</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedOrderId(order.id)}
                        className="text-brand-teal text-sm font-bold hover:underline inline-flex items-center gap-1"
                      >
                        Voir le suivi <ArrowRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderNavigationView = () => {
    return (
      <div className="animate-in fade-in duration-300">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-[13px] font-black text-brand-black uppercase tracking-tight mb-1">Historique de navigation</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray" size={16} />
              <input
                type="text"
                placeholder="Rechercher par ID de commande"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-brand-white border border-brand-light-gray rounded-lg text-sm outline-none focus:border-brand-teal text-brand-black"
              />
            </div>
            <div className="relative w-48">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray" size={16} />
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                className="w-full pl-10 pr-4 py-2 bg-brand-white border border-brand-light-gray rounded-lg text-sm outline-none focus:border-brand-teal text-brand-black"
              />
            </div>
          </div>
        </header>

        {navigationData.map((section, sIdx) => (
          <div key={sIdx} className="mb-12">
            <h3 className="text-[11px] font-bold text-brand-gray uppercase mb-6 tracking-widest">{section.date}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {section.products.filter(p => p.name.toLowerCase().includes(navSearch.toLowerCase())).map((product) => (
                <div key={product.id} className="bg-white border border-gray-100 rounded-lg p-6 group hover:shadow-lg transition-all cursor-pointer">
                  <div className="aspect-square rounded-lg bg-[#f8f9fb] mb-4 overflow-hidden flex items-center justify-center relative p-4">
                    <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform" />
                    <button className={`absolute top-2 right-2 p-1.5 rounded-full bg-white shadow-sm transition-colors ${product.isFavorite ? 'text-brand-teal' : 'text-gray-300 hover:text-brand-teal'}`}>
                      <Heart size={14} fill={product.isFavorite ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="text-center">
                    <img src={product.brandLogo} alt="Brand" className="h-4 mx-auto mb-3 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                    <h4 className="text-[11px] font-bold text-brand-black line-clamp-2 leading-tight">{product.name}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 flex min-h-[calc(100vh-140px)] gap-8">
        <aside className="w-[260px] flex flex-col py-6 shrink-0 sticky top-6 self-start">
          <div className="bg-brand-white rounded-lg overflow-hidden flex flex-col shadow-md">
            <nav className="py-2">
              {navItems.map((item) => (
                <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-6 py-3 text-[13px] font-medium transition-colors ${activeTab === item.id ? 'bg-brand-blue text-brand-white' : 'text-brand-black hover:bg-brand-light-gray'}`}><span className={activeTab === item.id ? 'text-brand-white' : 'text-brand-gray'}>{item.icon}</span><span>{item.label}</span></button>
              ))}
              <button onClick={onLogout} className="w-full flex items-center gap-3 px-6 py-3 text-[13px] font-medium text-brand-black hover:bg-brand-light-gray transition-colors"><span className="text-brand-gray"><LogOut size={18} /></span><span>{t.dashboard.logout}</span></button>
            </nav>
          </div>

          <div className="mt-6 bg-brand-blue rounded-xl text-brand-white overflow-hidden shadow-lg border border-brand-blue-50">
            <div className="p-8 text-center">
              <div className="w-24 h-24 rounded-full border-4 border-brand-white/20 mx-auto mb-6 overflow-hidden shadow-inner">
                <img src="https://i.pravatar.cc/150?img=12" alt="Technical Advisor" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-[14px] font-bold mb-4 uppercase tracking-tight leading-tight">{t.dashboard.needAdvice}</h3>
              <p className="text-[11px] opacity-90 leading-relaxed mb-8">
                {t.dashboard.adviceDesc}
              </p>
              <div className="space-y-3">
                <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">{t.dashboard.contactUs}</p>
                <button className="w-full bg-brand-white text-brand-blue py-3 rounded-lg font-bold text-[13px] shadow-md hover:bg-brand-light-gray transition-all">
                  02.40.95.13.13
                </button>
                <a href="mailto:contact.ht@secodi.fr" className="w-full bg-brand-blue-50 border border-brand-white/30 text-brand-white py-3 rounded-lg font-bold text-[13px] shadow-md hover:bg-brand-blue transition-all block text-center">
                  contact.ht@secodi.fr
                </a>
              </div>
            </div>
          </div>
        </aside>
        <main className="flex-1 py-6 overflow-y-auto">
          {activeTab === 'dashboard' ? renderDashboardView() : null}
          {activeTab === 'account' ? renderAccountView() : null}
          {activeTab === 'enterprise' ? renderEnterpriseView() : null}
          {activeTab === 'history' ? renderHistoryView() : null}
          {activeTab === 'tracking' ? renderTrackingView() : null}
          {activeTab === 'navigation' ? renderNavigationView() : null}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
