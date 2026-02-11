
import React, { useState } from 'react';
import {
  Info,
  MapPin,
  Phone,
  Mail,
  Home,
  ChevronRight,
  FileDown,
  Trash2,
  Send,
  UploadCloud,
  Loader2
} from 'lucide-react';
import { sendRepairRequestEmail } from '../services/emailService';
import { useLanguage } from '../i18n/LanguageContext';

interface RepairRequestProps {
  onNavigateHome?: () => void;
  onNavigateSupports?: () => void;
}

const RepairRequest: React.FC<RepairRequestProps> = ({ onNavigateHome, onNavigateSupports }) => {
  const { t } = useLanguage();
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    societe: '', departement: '', tel: '', fax: '', service: '', demandeur: '', telContact: '', email: '',
    designation: '', nSerie: '', marque: '', tempsFonctionnement: '', reference: '',
    enginType: 'agricole', // 'agricole' or 'tp'
    agricoleType: '', tpType: '', marqueEngin: '', modeleEngin: '', autresEngin: '',
    pressionRequise: '', debitRequis: '', regimeDA: '', pressionGavage: '', pressionAntenne: '', reglagesSoupapes: '', puissance: '',
    defauts: [] as string[],
    autreDefaut: '',
    souhaitDevis: 'oui',
    consentDonnees: false
  });

  const [formErrors, setFormErrors] = useState<Record<string, boolean>>({});

  const numericFields = ['pressionRequise', 'debitRequis', 'regimeDA', 'pressionGavage', 'pressionAntenne', 'reglagesSoupapes', 'puissance'];

  const requiredFields = ['societe', 'demandeur', 'tel', 'email', 'designation', 'marque'];

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: false }));
    }
  };

  const handleNumericChange = (field: string, value: string) => {
    const filtered = value.replace(/[^0-9.,\-]/g, '');
    handleChange(field, filtered);
  };

  const validateForm = (): boolean => {
    const errors: Record<string, boolean> = {};
    let isValid = true;
    for (const field of requiredFields) {
      if (!(formData as any)[field]?.toString().trim()) {
        errors[field] = true;
        isValid = false;
      }
    }
    if (!formData.consentDonnees) { errors['consentDonnees'] = true; isValid = false; }
    setFormErrors(errors);
    if (!isValid) {
      const firstErrorField = document.querySelector('[data-error="true"]');
      firstErrorField?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return isValid;
  };

  const inputClass = (field: string) =>
    `w-full h-9 border rounded-[6px] px-3 text-xs outline-none transition-all ${
      formErrors[field]
        ? 'border-brand-red ring-2 ring-brand-red/20'
        : 'border-gray-200 focus:border-brand-teal'
    }`;

  const requiredStar = (field: string) =>
    requiredFields.includes(field) ? ' *' : '';

  const handleDefautToggle = (defaut: string) => {
    setFormData(prev => {
      const next = prev.defauts.includes(defaut)
        ? prev.defauts.filter(d => d !== defaut)
        : [...prev.defauts, defaut];
      return { ...prev, defauts: next };
    });
  };

  const resetForm = () => {
    setFormData({
      societe: '', departement: '', tel: '', fax: '', service: '', demandeur: '', telContact: '', email: '',
      designation: '', nSerie: '', marque: '', tempsFonctionnement: '', reference: '',
      enginType: 'agricole', agricoleType: '', tpType: '', marqueEngin: '', modeleEngin: '', autresEngin: '',
      pressionRequise: '', debitRequis: '', regimeDA: '', pressionGavage: '', pressionAntenne: '', reglagesSoupapes: '', puissance: '',
      defauts: [], autreDefaut: '', souhaitDevis: 'oui', consentDonnees: false
    });
  };

  const generatePDF = async () => {
    if (!validateForm()) return;
    const { default: jsPDF } = await import('jspdf');
    const doc = new jsPDF();

    const today = new Date();
    const dateStr = today.toLocaleDateString('fr-FR');
    const refNumber = `REP-${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 9000) + 1000}`;

    // Header with Secodi branding
    doc.setFillColor(102, 45, 145);
    doc.rect(0, 0, 210, 35, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('.Secodi', 14, 22);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Demande de Reparation', 140, 15);
    doc.text(`Ref: ${refNumber}`, 140, 22);
    doc.text(`Date: ${dateStr}`, 140, 29);

    let yPos = 50;

    // Title
    doc.setTextColor(102, 45, 145);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('FICHE DE DEMANDE DE REPARATION', 14, yPos);
    yPos += 15;

    // Helper function for sections
    const drawSection = (title: string, content: string[], startY: number): number => {
      doc.setFillColor(245, 247, 250);
      doc.roundedRect(14, startY, 182, 8, 2, 2, 'F');
      doc.setTextColor(102, 45, 145);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text(title, 18, startY + 6);

      let y = startY + 14;
      doc.setTextColor(60, 60, 60);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');

      content.forEach(line => {
        doc.text(line, 18, y);
        y += 6;
      });

      return y + 4;
    };

    // Informations generales section
    yPos = drawSection('INFORMATIONS GENERALES', [
      `Societe : ${formData.societe || '—'}`,
      `Departement : ${formData.departement || '—'}`,
      `Telephone : ${formData.tel || '—'}    Fax : ${formData.fax || '—'}`,
      `Service : ${formData.service || '—'}`,
      `Demandeur : ${formData.demandeur || '—'}`,
      `Tel contact : ${formData.telContact || '—'}`,
      `E-mail : ${formData.email || '—'}`
    ], yPos);

    // Details du composant section
    yPos = drawSection('DETAILS DU COMPOSANT', [
      `Designation : ${formData.designation || '—'}`,
      `N° de serie : ${formData.nSerie || '—'}`,
      `Marque : ${formData.marque || '—'}`,
      `Temps de fonctionnement : ${formData.tempsFonctionnement || '—'}`,
      `Reference : ${formData.reference || '—'}`
    ], yPos);

    // Composant monte sur section
    const enginType = formData.enginType === 'agricole' ? 'Engin agricole' : 'Engin TP';
    const typeDetail = formData.agricoleType || formData.tpType || '—';
    yPos = drawSection('CE COMPOSANT EST MONTE SUR', [
      `Type d'engin : ${enginType}`,
      `Categorie : ${typeDetail}`,
      `Marque : ${formData.marqueEngin || '—'}`,
      `Modele : ${formData.modeleEngin || '—'}`,
      `Autres : ${formData.autresEngin || '—'}`
    ], yPos);

    // Caracteristiques section
    yPos = drawSection('CARACTERISTIQUES D\'ORIGINE', [
      `Pression requise : ${formData.pressionRequise || '—'} bar`,
      `Debit requis : ${formData.debitRequis || '—'} L/min`,
      `Regime DA debut de regulation : ${formData.regimeDA || '—'} tr/min`,
      `Pression gavage : ${formData.pressionGavage || '—'} bar`,
      `Pression d'antenne : ${formData.pressionAntenne || '—'} bar`,
      `Reglage soupapes HP : ${formData.reglagesSoupapes || '—'} bar`,
      `Puissance : ${formData.puissance || '—'} KW`
    ], yPos);

    // Check if we need a new page
    if (yPos > 200) {
      doc.addPage();
      yPos = 20;
    }

    // Defauts constates section
    const defautsList = formData.defauts.length > 0
      ? formData.defauts.map(d => `• ${d}`)
      : ['Aucun defaut selectionne'];
    if (formData.autreDefaut) {
      defautsList.push(`• Autre : ${formData.autreDefaut}`);
    }
    yPos = drawSection('DEFAUTS CONSTATES', defautsList, yPos);

    // Devis section
    yPos = drawSection('DEVIS', [
      formData.souhaitDevis === 'oui'
        ? 'Le client souhaite recevoir un devis avant reparation.'
        : 'Le client ne souhaite pas de devis, proceder directement a la reparation.'
    ], yPos);

    // Adresse d'envoi info box
    if (yPos > 230) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFillColor(91, 155, 213);
    doc.setTextColor(255, 255, 255);
    doc.roundedRect(14, yPos, 182, 40, 3, 3, 'F');
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('ADRESSE D\'ENVOI', 18, yPos + 8);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('SECODI - Service Reparation', 18, yPos + 16);
    doc.text('23 Rue de La Goullanderie, P.A de Tournebride', 18, yPos + 22);
    doc.text('44118 LA CHEVROLIERE', 18, yPos + 28);
    doc.text('Tel: 02.40.95.13.13 | Email: contact.ht@secodi.fr', 18, yPos + 36);

    // Footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);

      // Footer line
      doc.setDrawColor(102, 45, 145);
      doc.setLineWidth(0.5);
      doc.line(14, 280, 196, 280);

      // Footer text
      doc.setFontSize(8);
      doc.setTextColor(128, 128, 128);
      doc.text('Secodi - Expert en reparation de composants hydrauliques', 14, 286);
      doc.text('www.secodi.fr | contact@secodi.fr | +33 (0)2 40 95 13 13', 14, 291);
      doc.text(`Page ${i}/${pageCount}`, 180, 291);
    }

    doc.save(`Demande_Reparation_${refNumber}.pdf`);
  };

  const sendRequest = async () => {
    if (!validateForm()) return;
    setIsSending(true);
    try {
      const { default: jsPDF } = await import('jspdf');
      const doc = new jsPDF();

      const today = new Date();
      const dateStr = today.toLocaleDateString('fr-FR');
      const refNumber = `REP-${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 9000) + 1000}`;

      // Header with Secodi branding
      doc.setFillColor(102, 45, 145);
      doc.rect(0, 0, 210, 35, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('.Secodi', 14, 22);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('Demande de Reparation', 140, 15);
      doc.text(`Ref: ${refNumber}`, 140, 22);
      doc.text(`Date: ${dateStr}`, 140, 29);

      let yPos = 50;
      doc.setTextColor(102, 45, 145);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('FICHE DE DEMANDE DE REPARATION', 14, yPos);
      yPos += 15;

      const drawSection = (title: string, content: string[], startY: number): number => {
        doc.setFillColor(245, 247, 250);
        doc.roundedRect(14, startY, 182, 8, 2, 2, 'F');
        doc.setTextColor(102, 45, 145);
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(title, 18, startY + 6);
        let y = startY + 14;
        doc.setTextColor(60, 60, 60);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        content.forEach(line => { doc.text(line, 18, y); y += 6; });
        return y + 4;
      };

      yPos = drawSection('INFORMATIONS GENERALES', [
        `Societe : ${formData.societe || '—'}`,
        `Departement : ${formData.departement || '—'}`,
        `Telephone : ${formData.tel || '—'}    Fax : ${formData.fax || '—'}`,
        `Service : ${formData.service || '—'}`,
        `Demandeur : ${formData.demandeur || '—'}`,
        `Tel contact : ${formData.telContact || '—'}`,
        `E-mail : ${formData.email || '—'}`
      ], yPos);

      yPos = drawSection('DETAILS DU COMPOSANT', [
        `Designation : ${formData.designation || '—'}`,
        `N° de serie : ${formData.nSerie || '—'}`,
        `Marque : ${formData.marque || '—'}`,
        `Reference : ${formData.reference || '—'}`
      ], yPos);

      const enginType = formData.enginType === 'agricole' ? 'Engin agricole' : 'Engin TP';
      const typeDetail = formData.agricoleType || formData.tpType || '—';
      yPos = drawSection('CE COMPOSANT EST MONTE SUR', [
        `Type d'engin : ${enginType}`,
        `Categorie : ${typeDetail}`,
        `Marque : ${formData.marqueEngin || '—'}`,
        `Modele : ${formData.modeleEngin || '—'}`
      ], yPos);

      yPos = drawSection('CARACTERISTIQUES D\'ORIGINE', [
        `Pression requise : ${formData.pressionRequise || '—'} bar`,
        `Debit requis : ${formData.debitRequis || '—'} L/min`,
        `Puissance : ${formData.puissance || '—'} KW`
      ], yPos);

      if (yPos > 200) { doc.addPage(); yPos = 20; }

      const defautsList = formData.defauts.length > 0 ? formData.defauts.map(d => `• ${d}`) : ['Aucun defaut selectionne'];
      if (formData.autreDefaut) defautsList.push(`• Autre : ${formData.autreDefaut}`);
      yPos = drawSection('DEFAUTS CONSTATES', defautsList, yPos);

      yPos = drawSection('DEVIS', [
        formData.souhaitDevis === 'oui' ? 'Le client souhaite recevoir un devis avant reparation.' : 'Le client ne souhaite pas de devis, proceder directement a la reparation.'
      ], yPos);

      // Get PDF as base64
      const pdfBase64 = doc.output('datauristring').split(',')[1];
      const filename = `Demande_Reparation_${refNumber}.pdf`;

      // Save PDF locally
      doc.save(filename);

      // Send email
      const result = await sendRepairRequestEmail(
        pdfBase64,
        filename,
        {
          societe: formData.societe,
          demandeur: formData.demandeur,
          email: formData.email,
          tel: formData.tel,
          designation: formData.designation,
          marque: formData.marque,
          reference: formData.reference
        },
        'composant'
      );

      alert(result.message);
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      alert('Une erreur est survenue. Le PDF a été téléchargé, veuillez l\'envoyer manuellement à lbernard@secodi.fr');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-[#f6f8fb] min-h-screen pb-20 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb - Fil d'Ariane */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-[12px]">
            <li>
              <button
                onClick={onNavigateHome}
                className="text-gray-500 hover:text-brand-blue transition-colors font-medium"
              >
                {t.repairRequest.home}
              </button>
            </li>
            <li>
              <ChevronRight size={14} className="text-gray-300" />
            </li>
            <li>
              <button
                onClick={onNavigateSupports}
                className="text-gray-500 hover:text-brand-blue transition-colors font-medium"
              >
                {t.repairRequest.ourSupports}
              </button>
            </li>
            <li>
              <ChevronRight size={14} className="text-gray-300" />
            </li>
            <li>
              <span className="font-black text-brand-blue tracking-tight">{t.repairRequest.pageTitle}</span>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Form */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Informations Générales */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.repairRequest.generalInfo}
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                {[
                  { label: t.repairRequest.company, field: 'societe' },
                  { label: t.repairRequest.department, field: 'departement' },
                  { label: t.repairRequest.tel, field: 'tel' },
                  { label: t.repairRequest.fax, field: 'fax' },
                  { label: t.repairRequest.service, field: 'service' },
                  { label: t.repairRequest.requester, field: 'demandeur' },
                  { label: t.repairRequest.contactTel, field: 'telContact' },
                  { label: t.repairRequest.email, field: 'email' },
                ].map((item) => (
                  <div key={item.field}>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">{item.label}{requiredStar(item.field)}</label>
                    <input
                      type="text"
                      data-error={formErrors[item.field] || undefined}
                      value={(formData as any)[item.field]}
                      onChange={(e) => handleChange(item.field, e.target.value)}
                      className={inputClass(item.field)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Détails du Composant */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.repairRequest.componentDetails}
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">{t.repairRequest.componentDesignation}{requiredStar('designation')}</label>
                  <input type="text" data-error={formErrors.designation || undefined} value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} className={inputClass('designation')} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">{t.repairRequest.serialNumber}</label>
                    <input type="text" value={formData.nSerie} onChange={(e) => handleChange('nSerie', e.target.value)} className="w-full h-9 border border-gray-200 rounded-[6px] px-3 text-xs outline-none focus:border-brand-teal" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">{t.repairRequest.brand}{requiredStar('marque')}</label>
                    <input type="text" data-error={formErrors.marque || undefined} value={formData.marque} onChange={(e) => handleChange('marque', e.target.value)} className={inputClass('marque')} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">{t.repairRequest.operatingTime}</label>
                    <input type="text" value={formData.tempsFonctionnement} onChange={(e) => handleChange('tempsFonctionnement', e.target.value)} className="w-full h-9 border border-gray-200 rounded-[6px] px-3 text-xs outline-none focus:border-brand-teal" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">{t.repairRequest.reference}</label>
                    <input type="text" value={formData.reference} onChange={(e) => handleChange('reference', e.target.value)} className="w-full h-9 border border-gray-200 rounded-[6px] px-3 text-xs outline-none focus:border-brand-teal" />
                  </div>
                </div>
              </div>
            </div>

            {/* Blue Banner Info */}
            <div className="bg-[#5b9bd5]/20 border border-[#5b9bd5]/30 rounded-[10px] p-4 flex gap-3">
              <div className="text-[#5b9bd5] shrink-0 mt-0.5"><Info size={18} /></div>
              <p className="text-[11px] text-[#2c5282] leading-relaxed">
                <strong>{t.repairRequest.importantInfo}</strong><br />
                {t.repairRequest.importantInfoText}
              </p>
            </div>

            {/* Ce composant est monté sur */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.repairRequest.mountedOn}
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Engin Agricole */}
                  <div className="space-y-4">
                    <h3 className="text-[13px] font-black uppercase text-gray-900">{t.repairRequest.agriculturalEquipment}</h3>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">{t.repairRequest.brand}</label>
                      <input type="text" className="w-full h-8 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">{t.repairRequest.model}</label>
                      <input type="text" className="w-full h-8 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-tighter">{t.repairRequest.type}</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[t.repairRequest.tractor, t.repairRequest.telescopic, t.repairRequest.combineharvester, t.repairRequest.forager, t.repairRequest.brushcutter, t.repairRequest.silageUnloader, t.repairRequest.mowerConditioner, t.repairRequest.mixer].map(typeLabel => (
                          <label key={typeLabel} className="flex items-center gap-2 cursor-pointer group">
                            <input type="radio" name="agri" className="hidden peer" />
                            <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex items-center justify-center peer-checked:border-brand-teal peer-checked:bg-brand-teal/10 transition-all">
                              <div className="w-1.5 h-1.5 rounded-full bg-brand-teal opacity-0 peer-checked:opacity-100" />
                            </div>
                            <span className="text-[11px] text-gray-600 group-hover:text-brand-teal transition-colors">{typeLabel}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Engin TP */}
                  <div className="space-y-4">
                    <h3 className="text-[13px] font-black uppercase text-gray-900">{t.repairRequest.tpEquipment}</h3>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">{t.repairRequest.brand}</label>
                      <input type="text" className="w-full h-8 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">{t.repairRequest.model}</label>
                      <input type="text" className="w-full h-8 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-tighter">{t.repairRequest.type}</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[t.repairRequest.excavator, t.repairRequest.backhoeLoader, t.repairRequest.loader, t.repairRequest.forklift, t.repairRequest.miniExcavator, t.repairRequest.aerialPlatform, t.repairRequest.grader].map(typeLabel => (
                          <label key={typeLabel} className="flex items-center gap-2 cursor-pointer group">
                            <input type="radio" name="tp" className="hidden peer" />
                            <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex items-center justify-center peer-checked:border-brand-teal peer-checked:bg-brand-teal/10 transition-all">
                              <div className="w-1.5 h-1.5 rounded-full bg-brand-teal opacity-0 peer-checked:opacity-100" />
                            </div>
                            <span className="text-[11px] text-gray-600 group-hover:text-brand-teal transition-colors">{typeLabel}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <label className="text-[11px] font-bold text-gray-400 uppercase shrink-0">{t.repairRequest.otherSpecify}</label>
                  <input type="text" className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal" />
                </div>
              </div>
            </div>

            {/* Caractéristiques d'origine */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.repairRequest.originalSpecs}
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <label className="w-40 text-[11px] font-bold text-gray-500 uppercase">{t.repairRequest.pressureRequired}</label>
                      <div className="flex-1 flex items-center gap-2">
                        <input type="text" inputMode="decimal" value={formData.pressionRequise} onChange={(e) => handleNumericChange('pressionRequise', e.target.value)} className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal" />
                        <span className="text-[11px] font-bold text-gray-400">BAR</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-40 text-[11px] font-bold text-gray-500 uppercase">{t.repairRequest.flowRequired}</label>
                      <div className="flex-1 flex items-center gap-2">
                        <input type="text" inputMode="decimal" value={formData.debitRequis} onChange={(e) => handleNumericChange('debitRequis', e.target.value)} className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal" />
                        <span className="text-[11px] font-bold text-gray-400">L/min</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-40 text-[11px] font-bold text-gray-500 uppercase leading-tight">{t.repairRequest.regulationSpeed}</label>
                      <div className="flex-1 flex items-center gap-2">
                        <input type="text" inputMode="decimal" value={formData.regimeDA} onChange={(e) => handleNumericChange('regimeDA', e.target.value)} className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal" />
                        <span className="text-[11px] font-bold text-gray-400">tr/min</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">{t.repairRequest.feedPressure}</label>
                        <div className="flex items-center gap-2">
                          <input type="text" inputMode="decimal" value={formData.pressionGavage} onChange={(e) => handleNumericChange('pressionGavage', e.target.value)} className="flex-1 h-8 border border-gray-200 rounded-[4px] px-2 text-xs outline-none focus:border-brand-teal" />
                          <span className="text-[9px] font-bold text-gray-400">BAR</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">{t.repairRequest.antennaPressure}</label>
                        <div className="flex items-center gap-2">
                          <input type="text" inputMode="decimal" value={formData.pressionAntenne} onChange={(e) => handleNumericChange('pressionAntenne', e.target.value)} className="flex-1 h-8 border border-gray-200 rounded-[4px] px-2 text-xs outline-none focus:border-brand-teal" />
                          <span className="text-[9px] font-bold text-gray-400">BAR</span>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">{t.repairRequest.hpValveSettings}</label>
                        <div className="flex items-center gap-2">
                          <input type="text" inputMode="decimal" value={formData.reglagesSoupapes} onChange={(e) => handleNumericChange('reglagesSoupapes', e.target.value)} className="flex-1 h-8 border border-gray-200 rounded-[4px] px-2 text-xs outline-none focus:border-brand-teal" />
                          <span className="text-[9px] font-bold text-gray-400">BAR</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">{t.repairRequest.power}</label>
                        <div className="flex items-center gap-2">
                          <input type="text" inputMode="decimal" value={formData.puissance} onChange={(e) => handleNumericChange('puissance', e.target.value)} className="flex-1 h-8 border border-gray-200 rounded-[4px] px-2 text-xs outline-none focus:border-brand-teal" />
                          <span className="text-[9px] font-bold text-gray-400">KW</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Upload Box */}
                  <div className="md:col-span-5 border-2 border-dashed border-gray-200 rounded-[10px] p-8 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-brand-teal transition-all">
                    <UploadCloud className="text-brand-blue mb-4 group-hover:scale-110 transition-transform" size={40} />
                    <p className="text-[13px] font-bold text-gray-900 mb-1 uppercase tracking-tight">{t.repairRequest.uploadSchema}</p>
                    <p className="text-[10px] text-gray-400 mb-4 leading-tight">{t.repairRequest.fileAccepted}<br />(max 5MB)</p>
                    <button className="bg-brand-blue text-white px-6 py-2 rounded-[4px] text-[11px] font-bold hover:bg-opacity-90 transition-all">{t.repairRequest.chooseFile}</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Défauts constatés */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.repairRequest.defectsFound}
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6">
                  {[t.repairRequest.externalLeak, t.repairRequest.internalLeak, t.repairRequest.flowLoss, t.repairRequest.noForward, t.repairRequest.abnormalNoise, t.repairRequest.pressureLoss, t.repairRequest.noReverse, t.repairRequest.powerLoss, t.repairRequest.staysPressurized].map(def => (
                    <label key={def} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        className="hidden peer"
                        checked={formData.defauts.includes(def)}
                        onChange={() => handleDefautToggle(def)}
                      />
                      <div className="w-3.5 h-3.5 rounded border border-gray-300 flex items-center justify-center peer-checked:border-brand-teal peer-checked:bg-brand-teal/10 transition-all">
                        <div className="w-1.5 h-1.5 rounded-sm bg-brand-teal opacity-0 peer-checked:opacity-100" />
                      </div>
                      <span className="text-[11px] text-gray-600 group-hover:text-brand-teal transition-colors">{def}</span>
                    </label>
                  ))}
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <label className="text-[11px] font-bold text-gray-400 uppercase shrink-0">{t.repairRequest.otherDefect} :</label>
                  <input type="text" className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal" />
                </div>
              </div>
            </div>

            {/* Shipping Banner */}
            <div className="bg-[#5b9bd5]/20 border border-[#5b9bd5]/30 rounded-[10px] p-4 flex gap-3">
              <div className="text-[#5b9bd5] shrink-0 mt-0.5"><Info size={18} /></div>
              <p className="text-[11px] text-[#2c5282] leading-relaxed">
                <strong>{t.repairRequest.importantInfo}</strong><br />
                {t.repairRequest.hydrostatic}
              </p>
            </div>

            {/* Adresse d'envoi */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.repairRequest.shippingAddress}
              </div>
              <div className="p-8 flex flex-col md:flex-row gap-8 items-start">
                <div className="w-24 h-24 bg-gray-50 border border-gray-100 rounded-[10px] flex items-center justify-center text-brand-blue shrink-0">
                  <Home size={40} />
                </div>
                <div className="space-y-6 flex-1">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-gray-900 uppercase mb-1">{t.repairRequest.shippingAddressLabel}</p>
                      <p className="text-[12px] text-gray-500 leading-relaxed font-medium">
                        SECODI - Service Réparation<br />
                        23 Rue de La Goullanderie<br />
                        P.A de Tournebride<br />
                        44118 LA CHEVROLIERE
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-gray-900 uppercase mb-1">{t.repairRequest.forInfo}</p>
                      <p className="text-[12px] text-gray-500 font-medium">{t.repairRequest.callService} <span className="font-bold text-brand-blue">02.40.95.13.13</span> {t.repairRequest.askRepairService}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-gray-900 uppercase mb-1">{t.repairRequest.emailContact}</p>
                      <a href="mailto:contact.ht@secodi.fr" className="text-[12px] text-brand-blue font-bold hover:underline">contact.ht@secodi.fr</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Souhaitez vous un devis */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.repairRequest.wantQuote}
              </div>
              <div className="p-8 space-y-4">
                <label className="flex items-center gap-3 p-4 bg-[#5b9bd5]/10 border border-[#5b9bd5]/20 rounded-lg cursor-pointer group">
                  <input type="radio" name="devis" checked={formData.souhaitDevis === 'oui'} onChange={() => handleChange('souhaitDevis', 'oui')} className="hidden peer" />
                  <div className="w-4 h-4 rounded-full border border-[#5b9bd5] flex items-center justify-center peer-checked:bg-[#5b9bd5] transition-all">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-[12px] font-bold text-gray-900 group-hover:text-brand-blue transition-colors">{t.repairRequest.yesQuote}</span>
                </label>
                <label className="flex items-center gap-3 p-4 hover:bg-gray-50 border border-gray-100 rounded-lg cursor-pointer group transition-all">
                  <input type="radio" name="devis" checked={formData.souhaitDevis === 'non'} onChange={() => handleChange('souhaitDevis', 'non')} className="hidden peer" />
                  <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center peer-checked:border-[#5b9bd5] peer-checked:bg-[#5b9bd5] transition-all">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-[12px] font-bold text-gray-400 group-hover:text-gray-900 transition-colors">{t.repairRequest.noQuote}</span>
                </label>
              </div>
            </div>

            {/* Consentement RGPD */}
            <div className={`flex items-start gap-3 p-4 rounded-[10px] border ${formErrors.consentDonnees ? 'border-red-500 bg-red-50/50' : 'border-gray-200 bg-white'}`} data-error={formErrors.consentDonnees || undefined}>
              <input
                type="checkbox"
                checked={formData.consentDonnees}
                onChange={(e) => handleChange('consentDonnees', e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-brand-teal cursor-pointer"
              />
              <span className="text-[12px] text-gray-600 leading-relaxed">
                J'accepte que Secodi conserve mes données pour traiter ma demande.{' '}
                <a href="/politique-de-confidentialite" target="_blank" className="text-brand-blue font-bold hover:underline">Politique de confidentialité</a>.
              </span>
            </div>

            {/* Bottom Final Action */}
            <div className="flex justify-center gap-4">
              <button
                onClick={generatePDF}
                className="flex items-center gap-2 px-6 py-3 bg-brand-teal text-white rounded-[8px] text-[12px] font-bold uppercase tracking-wider hover:bg-[#38b19a] transition-all shadow-md"
              >
                <FileDown size={18} />
                {t.repairRequest.exportPrint}
              </button>
              <button
                onClick={resetForm}
                className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-[8px] text-[12px] font-bold uppercase tracking-wider hover:bg-gray-50 transition-all shadow-sm"
              >
                <Trash2 size={18} />
                {t.repairRequest.resetAll}
              </button>
              <button
                onClick={sendRequest}
                disabled={isSending}
                className="flex items-center gap-2 px-6 py-3 bg-brand-teal text-white rounded-[8px] text-[12px] font-bold uppercase tracking-wider hover:bg-[#38b19a] transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                {isSending ? t.repairRequest.sending : t.repairRequest.sendRequest}
              </button>
            </div>
          </div>

          {/* Right Recap Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-6 lg:self-start">
            <div className="bg-[#f8fafc] rounded-[10px] p-5 space-y-4">
              <h2 className="text-[18px] font-bold text-gray-900 mb-4">{t.repairRequest.summary}</h2>

              {/* Informations générales */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">{t.repairRequest.generalInfoLabel}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.company} : {formData.societe || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.department} : {formData.departement || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.tel} : {formData.tel || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.requester} : {formData.demandeur || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.email} : {formData.email || '—'}</p>
              </div>

              {/* Détails du composant */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">{t.repairRequest.componentDetailsLabel}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.componentDesignation} : {formData.designation || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.serialNumber} : {formData.nSerie || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.brand} : {formData.marque || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.reference} : {formData.reference || '—'}</p>
              </div>

              {/* Composant monté sur */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">{t.repairRequest.mountedOnLabel}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.type} : {formData.enginType === 'agricole' ? t.repairRequest.agriculturalEquipment : t.repairRequest.tpEquipment}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.brand} : {formData.marqueEngin || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.model} : {formData.modeleEngin || '—'}</p>
                <p className="text-[11px] text-gray-500">{formData.agricoleType || formData.tpType || '—'}</p>
              </div>

              {/* Caractéristiques */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">{t.repairRequest.specsLabel}</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.pressure} : {formData.pressionRequise || '—'} Bar</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.flow} : {formData.debitRequis || '—'} L/min</p>
                <p className="text-[11px] text-gray-500">{t.repairRequest.power} : {formData.puissance || '—'} KW</p>
              </div>

              {/* Défauts constatés */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">{t.repairRequest.defectsLabel}</p>
                {formData.defauts.length > 0 ? (
                  formData.defauts.map((defaut, i) => (
                    <p key={i} className="text-[11px] text-gray-500">• {defaut}</p>
                  ))
                ) : (
                  <p className="text-[11px] text-gray-500">—</p>
                )}
                {formData.autreDefaut && <p className="text-[11px] text-gray-500">• {formData.autreDefaut}</p>}
              </div>

              {/* Note de bas */}
              <div className="text-center pt-2">
                <p className="text-[10px] text-gray-400 leading-relaxed">
                  {t.repairRequest.summaryNote}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default RepairRequest;
