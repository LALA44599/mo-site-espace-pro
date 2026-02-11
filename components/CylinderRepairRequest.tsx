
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
  Loader2
} from 'lucide-react';
import { sendRepairRequestEmail } from '../services/emailService';

interface CylinderRepairRequestProps {
  onNavigateHome?: () => void;
  onNavigateSupports?: () => void;
}

const CylinderRepairRequest: React.FC<CylinderRepairRequestProps> = ({ onNavigateHome, onNavigateSupports }) => {
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    societe: '', departement: '', tel: '', fax: '', service: '', demandeur: '', telContact: '', email: '',
    designation: '', nSerie: '', marque: '', tempsFonctionnement: '', reference: '',
    enginType: 'agricole', // 'agricole' or 'tp'
    agricoleType: '', tpType: '', marqueEngin: '', modeleEngin: '', autresEngin: '',
    course: '', diametretige: '', diametrecylindre: '', pressiontravail: '',
    defauts: [] as string[],
    autreDefaut: '',
    souhaitDevis: 'oui',
    consentDonnees: false
  });
  const [formErrors, setFormErrors] = useState<Record<string, boolean>>({});

  const numericFields = ['course', 'diametretige', 'diametrecylindre', 'pressiontravail'];
  const requiredFields = ['societe', 'demandeur', 'tel', 'email', 'designation', 'marque'];

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: false }));
  };

  const handleNumericChange = (field: string, value: string) => {
    const cleaned = value.replace(/[^0-9.,\-]/g, '');
    handleChange(field, cleaned);
  };

  const validateForm = (): boolean => {
    const errors: Record<string, boolean> = {};
    requiredFields.forEach(field => {
      if (!(formData as any)[field]?.trim()) errors[field] = true;
    });
    if (!formData.consentDonnees) errors['consentDonnees'] = true;
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      const firstErrorField = document.querySelector('[data-error="true"]');
      firstErrorField?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    return true;
  };

  const inputClass = (field: string) =>
    `w-full h-9 border ${formErrors[field] ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-200'} rounded-[6px] px-3 text-xs outline-none focus:border-brand-teal transition-all`;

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
      course: '', diametretige: '', diametrecylindre: '', pressiontravail: '',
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
    doc.text('Demande de Reparation Verin', 140, 15);
    doc.text(`Ref: ${refNumber}`, 140, 22);
    doc.text(`Date: ${dateStr}`, 140, 29);

    let yPos = 50;

    // Title
    doc.setTextColor(102, 45, 145);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('FICHE DE DEMANDE DE REPARATION VERIN', 14, yPos);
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

    // Details du verin section
    yPos = drawSection('DETAILS DU VERIN', [
      `Designation : ${formData.designation || '—'}`,
      `N° de serie : ${formData.nSerie || '—'}`,
      `Marque : ${formData.marque || '—'}`,
      `Temps de fonctionnement : ${formData.tempsFonctionnement || '—'}`,
      `Reference : ${formData.reference || '—'}`
    ], yPos);

    // Verin monte sur section
    const enginType = formData.enginType === 'agricole' ? 'Engin agricole' : 'Engin TP';
    const typeDetail = formData.agricoleType || formData.tpType || '—';
    yPos = drawSection('CE VERIN EST MONTE SUR', [
      `Type d'engin : ${enginType}`,
      `Categorie : ${typeDetail}`,
      `Marque : ${formData.marqueEngin || '—'}`,
      `Modele : ${formData.modeleEngin || '—'}`,
      `Autres : ${formData.autresEngin || '—'}`
    ], yPos);

    // Caracteristiques section
    yPos = drawSection('CARACTERISTIQUES DU VERIN', [
      `Course : ${formData.course || '—'} mm`,
      `Diametre tige : ${formData.diametretige || '—'} mm`,
      `Diametre cylindre : ${formData.diametrecylindre || '—'} mm`,
      `Pression de travail : ${formData.pressiontravail || '—'} bar`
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
      doc.text('Secodi - Expert en reparation de verins hydrauliques', 14, 286);
      doc.text('www.secodi.fr | contact@secodi.fr | +33 (0)2 40 95 13 13', 14, 291);
      doc.text(`Page ${i}/${pageCount}`, 180, 291);
    }

    doc.save(`Demande_Reparation_Verin_${refNumber}.pdf`);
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
      doc.text('Demande de Reparation Verin', 140, 15);
      doc.text(`Ref: ${refNumber}`, 140, 22);
      doc.text(`Date: ${dateStr}`, 140, 29);

      let yPos = 50;
      doc.setTextColor(102, 45, 145);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('FICHE DE DEMANDE DE REPARATION VERIN', 14, yPos);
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

      yPos = drawSection('DETAILS DU VERIN', [
        `Designation : ${formData.designation || '—'}`,
        `N° de serie : ${formData.nSerie || '—'}`,
        `Marque : ${formData.marque || '—'}`,
        `Reference : ${formData.reference || '—'}`
      ], yPos);

      const enginType = formData.enginType === 'agricole' ? 'Engin agricole' : 'Engin TP';
      const typeDetail = formData.agricoleType || formData.tpType || '—';
      yPos = drawSection('CE VERIN EST MONTE SUR', [
        `Type d'engin : ${enginType}`,
        `Categorie : ${typeDetail}`,
        `Marque : ${formData.marqueEngin || '—'}`,
        `Modele : ${formData.modeleEngin || '—'}`
      ], yPos);

      yPos = drawSection('CARACTERISTIQUES DU VERIN', [
        `Course : ${formData.course || '—'} mm`,
        `Diametre tige : ${formData.diametretige || '—'} mm`,
        `Diametre cylindre : ${formData.diametrecylindre || '—'} mm`,
        `Pression de travail : ${formData.pressiontravail || '—'} bar`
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
      const filename = `Demande_Reparation_Verin_${refNumber}.pdf`;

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
        'verin'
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
                Accueil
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
                Nos supports
              </button>
            </li>
            <li>
              <ChevronRight size={14} className="text-gray-300" />
            </li>
            <li>
              <span className="font-black text-brand-blue tracking-tight">Réparation vérin</span>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Form */}
          <div className="lg:col-span-8 space-y-6">

            {/* Informations Générales */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                Informations Générales
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                {[
                  { label: 'Société', field: 'societe' },
                  { label: 'Département', field: 'departement' },
                  { label: 'Tel', field: 'tel' },
                  { label: 'Fax', field: 'fax' },
                  { label: 'Service', field: 'service' },
                  { label: 'Demandeur', field: 'demandeur' },
                  { label: 'Tel contact', field: 'telContact' },
                  { label: 'E-mail', field: 'email' },
                ].map((item) => (
                  <div key={item.field} data-error={formErrors[item.field] || undefined}>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">{item.label}{requiredStar(item.field)}</label>
                    <input
                      type="text"
                      value={(formData as any)[item.field]}
                      onChange={(e) => handleChange(item.field, e.target.value)}
                      className={inputClass(item.field)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Détails du Vérin */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                Détails du Vérin
              </div>
              <div className="p-6 space-y-4">
                <div data-error={formErrors.designation || undefined}>
                  <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">Désignation vérin{requiredStar('designation')}</label>
                  <input type="text" value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} className={inputClass('designation')} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">N° de série</label>
                    <input type="text" value={formData.nSerie} onChange={(e) => handleChange('nSerie', e.target.value)} className="w-full h-9 border border-gray-200 rounded-[6px] px-3 text-xs outline-none focus:border-brand-teal" />
                  </div>
                  <div data-error={formErrors.marque || undefined}>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">Marque{requiredStar('marque')}</label>
                    <input type="text" value={formData.marque} onChange={(e) => handleChange('marque', e.target.value)} className={inputClass('marque')} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">Temps de fonctionnement</label>
                    <input type="text" value={formData.tempsFonctionnement} onChange={(e) => handleChange('tempsFonctionnement', e.target.value)} className="w-full h-9 border border-gray-200 rounded-[6px] px-3 text-xs outline-none focus:border-brand-teal" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-tighter">Référence</label>
                    <input type="text" value={formData.reference} onChange={(e) => handleChange('reference', e.target.value)} className="w-full h-9 border border-gray-200 rounded-[6px] px-3 text-xs outline-none focus:border-brand-teal" />
                  </div>
                </div>
              </div>
            </div>

            {/* Blue Banner Info */}
            <div className="bg-[#5b9bd5]/20 border border-[#5b9bd5]/30 rounded-[10px] p-4 flex gap-3">
              <div className="text-[#5b9bd5] shrink-0 mt-0.5"><Info size={18} /></div>
              <p className="text-[11px] text-[#2c5282] leading-relaxed">
                <strong>Information importante</strong><br />
                Afin de réaliser un diagnostic précis de votre vérin et de recevoir l'offre de réparation. Merci de remplir ce document et de le joindre à l'envoi de votre matériel. Il sera plus rapidement identifié et donc traité en priorité.
              </p>
            </div>

            {/* Ce vérin est monté sur */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                Ce vérin est monté sur
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Engin Agricole */}
                  <div className="space-y-4">
                    <h3 className="text-[13px] font-black uppercase text-gray-900">ENGIN AGRICOLE</h3>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">MARQUE</label>
                      <input
                        type="text"
                        value={formData.enginType === 'agricole' ? formData.marqueEngin : ''}
                        onChange={(e) => handleChange('marqueEngin', e.target.value)}
                        className="w-full h-8 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">MODELE</label>
                      <input
                        type="text"
                        value={formData.enginType === 'agricole' ? formData.modeleEngin : ''}
                        onChange={(e) => handleChange('modeleEngin', e.target.value)}
                        className="w-full h-8 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-tighter">TYPE</label>
                      <div className="grid grid-cols-2 gap-2">
                        {['Tracteur', 'Télescopique', 'Moissonneuse batteuse', 'Ensileuse', 'Débroussailleuse', 'Désileuse', 'Faucheuse/conditionneuse', 'Mélangeuse'].map(t => (
                          <label key={t} className="flex items-center gap-2 cursor-pointer group">
                            <input
                              type="radio"
                              name="agri"
                              className="hidden peer"
                              checked={formData.agricoleType === t}
                              onChange={() => {
                                handleChange('enginType', 'agricole');
                                handleChange('agricoleType', t);
                                handleChange('tpType', '');
                              }}
                            />
                            <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex items-center justify-center peer-checked:border-brand-teal peer-checked:bg-brand-teal/10 transition-all">
                              <div className="w-1.5 h-1.5 rounded-full bg-brand-teal opacity-0 peer-checked:opacity-100" />
                            </div>
                            <span className="text-[11px] text-gray-600 group-hover:text-brand-teal transition-colors">{t}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Engin TP */}
                  <div className="space-y-4">
                    <h3 className="text-[13px] font-black uppercase text-gray-900">ENGIN TP</h3>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">MARQUE</label>
                      <input
                        type="text"
                        value={formData.enginType === 'tp' ? formData.marqueEngin : ''}
                        onChange={(e) => handleChange('marqueEngin', e.target.value)}
                        className="w-full h-8 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">MODELE</label>
                      <input
                        type="text"
                        value={formData.enginType === 'tp' ? formData.modeleEngin : ''}
                        onChange={(e) => handleChange('modeleEngin', e.target.value)}
                        className="w-full h-8 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-tighter">TYPE</label>
                      <div className="grid grid-cols-2 gap-2">
                        {['Pelleteuse', 'Tractopelle', 'Chargeuse', 'Chariot élévateur', 'Mini pelle', 'Nacelle', 'Niveleuse'].map(t => (
                          <label key={t} className="flex items-center gap-2 cursor-pointer group">
                            <input
                              type="radio"
                              name="tp"
                              className="hidden peer"
                              checked={formData.tpType === t}
                              onChange={() => {
                                handleChange('enginType', 'tp');
                                handleChange('tpType', t);
                                handleChange('agricoleType', '');
                              }}
                            />
                            <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex items-center justify-center peer-checked:border-brand-teal peer-checked:bg-brand-teal/10 transition-all">
                              <div className="w-1.5 h-1.5 rounded-full bg-brand-teal opacity-0 peer-checked:opacity-100" />
                            </div>
                            <span className="text-[11px] text-gray-600 group-hover:text-brand-teal transition-colors">{t}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <label className="text-[11px] font-bold text-gray-400 uppercase shrink-0">Autres : Précisez</label>
                  <input
                    type="text"
                    value={formData.autresEngin}
                    onChange={(e) => handleChange('autresEngin', e.target.value)}
                    className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal"
                  />
                </div>
              </div>
            </div>

            {/* Caractéristiques du vérin */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                Caractéristiques du vérin
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <label className="w-40 text-[11px] font-bold text-gray-500 uppercase">Course</label>
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={formData.course}
                        onChange={(e) => handleNumericChange('course', e.target.value)}
                        className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal"
                      />
                      <span className="text-[11px] font-bold text-gray-400">MM</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="w-40 text-[11px] font-bold text-gray-500 uppercase">Diamètre tige</label>
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={formData.diametretige}
                        onChange={(e) => handleNumericChange('diametretige', e.target.value)}
                        className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal"
                      />
                      <span className="text-[11px] font-bold text-gray-400">MM</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="w-40 text-[11px] font-bold text-gray-500 uppercase">Diamètre cylindre</label>
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={formData.diametrecylindre}
                        onChange={(e) => handleNumericChange('diametrecylindre', e.target.value)}
                        className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal"
                      />
                      <span className="text-[11px] font-bold text-gray-400">MM</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="w-40 text-[11px] font-bold text-gray-500 uppercase">Pression de travail</label>
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={formData.pressiontravail}
                        onChange={(e) => handleNumericChange('pressiontravail', e.target.value)}
                        className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal"
                      />
                      <span className="text-[11px] font-bold text-gray-400">BAR</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Défauts constatés */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                Défauts constatés
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6">
                  {['Fuite externe', 'Fuite interne', 'Tige rayée', 'Tige tordue', 'Bruit anormal', 'Blocage', 'Jeu excessif', 'Vérin grippé', 'Fissure'].map(def => (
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
                  <label className="text-[11px] font-bold text-gray-400 uppercase shrink-0">Autre défaut :</label>
                  <input
                    type="text"
                    value={formData.autreDefaut}
                    onChange={(e) => handleChange('autreDefaut', e.target.value)}
                    className="flex-1 h-9 border border-gray-200 rounded-[4px] px-3 text-xs outline-none focus:border-brand-teal"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Banner */}
            <div className="bg-[#5b9bd5]/20 border border-[#5b9bd5]/30 rounded-[10px] p-4 flex gap-3">
              <div className="text-[#5b9bd5] shrink-0 mt-0.5"><Info size={18} /></div>
              <p className="text-[11px] text-[#2c5282] leading-relaxed">
                <strong>Information importante</strong><br />
                Merci de bien nettoyer le vérin avant envoi et de le protéger pour le transport (emballage adapté).
              </p>
            </div>

            {/* Adresse d'envoi */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                Adresse d'envoi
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
                      <p className="text-[13px] font-bold text-gray-900 uppercase mb-1">Adresse d'expédition</p>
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
                      <p className="text-[13px] font-bold text-gray-900 uppercase mb-1">Pour tout renseignement</p>
                      <p className="text-[12px] text-gray-500 font-medium">Appelez le <span className="font-bold text-brand-blue">02.40.95.13.13</span> et demandez le service réparation.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-gray-900 uppercase mb-1">Contact Email</p>
                      <a href="mailto:contact.ht@secodi.fr" className="text-[12px] text-brand-blue font-bold hover:underline">contact.ht@secodi.fr</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Souhaitez vous un devis */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                Souhaitez vous un devis ?
              </div>
              <div className="p-8 space-y-4">
                <label className="flex items-center gap-3 p-4 bg-[#5b9bd5]/10 border border-[#5b9bd5]/20 rounded-lg cursor-pointer group">
                  <input type="radio" name="devis" checked={formData.souhaitDevis === 'oui'} onChange={() => handleChange('souhaitDevis', 'oui')} className="hidden peer" />
                  <div className="w-4 h-4 rounded-full border border-[#5b9bd5] flex items-center justify-center peer-checked:bg-[#5b9bd5] transition-all">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-[12px] font-bold text-gray-900 group-hover:text-brand-blue transition-colors">Oui, je souhaite un devis complémentaire.</span>
                </label>
                <label className="flex items-center gap-3 p-4 hover:bg-gray-50 border border-gray-100 rounded-lg cursor-pointer group transition-all">
                  <input type="radio" name="devis" checked={formData.souhaitDevis === 'non'} onChange={() => handleChange('souhaitDevis', 'non')} className="hidden peer" />
                  <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center peer-checked:border-[#5b9bd5] peer-checked:bg-[#5b9bd5] transition-all">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-[12px] font-bold text-gray-400 group-hover:text-gray-900 transition-colors">Non, procéder directement à la réparation.</span>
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
                Exporter / Imprimer
              </button>
              <button
                onClick={resetForm}
                className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-[8px] text-[12px] font-bold uppercase tracking-wider hover:bg-gray-50 transition-all shadow-sm"
              >
                <Trash2 size={18} />
                Tout réinitialiser
              </button>
              <button
                onClick={sendRequest}
                disabled={isSending}
                className="flex items-center gap-2 px-6 py-3 bg-brand-teal text-white rounded-[8px] text-[12px] font-bold uppercase tracking-wider hover:bg-[#38b19a] transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                {isSending ? 'Envoi en cours...' : 'Envoyer ma demande de réparation'}
              </button>
            </div>
          </div>

          {/* Right Recap Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-6 lg:self-start">
            <div className="bg-[#f8fafc] rounded-[10px] p-5 space-y-4">
              <h2 className="text-[18px] font-bold text-gray-900 mb-4">Récapitulatif</h2>

              {/* Informations générales */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">Informations générales :</p>
                <p className="text-[11px] text-gray-500">Société : {formData.societe || '—'}</p>
                <p className="text-[11px] text-gray-500">Département : {formData.departement || '—'}</p>
                <p className="text-[11px] text-gray-500">Téléphone : {formData.tel || '—'}</p>
                <p className="text-[11px] text-gray-500">Demandeur : {formData.demandeur || '—'}</p>
                <p className="text-[11px] text-gray-500">E-mail : {formData.email || '—'}</p>
              </div>

              {/* Détails du vérin */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">Détails du vérin :</p>
                <p className="text-[11px] text-gray-500">Désignation : {formData.designation || '—'}</p>
                <p className="text-[11px] text-gray-500">N° de série : {formData.nSerie || '—'}</p>
                <p className="text-[11px] text-gray-500">Marque : {formData.marque || '—'}</p>
                <p className="text-[11px] text-gray-500">Référence : {formData.reference || '—'}</p>
              </div>

              {/* Vérin monté sur */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">Vérin monté sur :</p>
                <p className="text-[11px] text-gray-500">Type : {formData.enginType === 'agricole' ? 'Engin agricole' : 'Engin TP'}</p>
                <p className="text-[11px] text-gray-500">Marque : {formData.marqueEngin || '—'}</p>
                <p className="text-[11px] text-gray-500">Modèle : {formData.modeleEngin || '—'}</p>
                <p className="text-[11px] text-gray-500">{formData.agricoleType || formData.tpType || '—'}</p>
              </div>

              {/* Caractéristiques */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">Caractéristiques :</p>
                <p className="text-[11px] text-gray-500">Course : {formData.course || '—'} mm</p>
                <p className="text-[11px] text-gray-500">Ø tige : {formData.diametretige || '—'} mm</p>
                <p className="text-[11px] text-gray-500">Ø cylindre : {formData.diametrecylindre || '—'} mm</p>
                <p className="text-[11px] text-gray-500">Pression : {formData.pressiontravail || '—'} Bar</p>
              </div>

              {/* Défauts constatés */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">Défauts constatés :</p>
                {formData.defauts.length > 0 ? (
                  formData.defauts.map((defaut: string, i: number) => (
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
                  Le récapitulatif se met à jour<br />
                  automatiquement. Utilisez<br />
                  « Exporter » pour imprimer ou sauvegarder<br />
                  en PDF.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CylinderRepairRequest;
