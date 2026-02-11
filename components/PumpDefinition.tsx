
import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Settings,
  RotateCcw,
  FileText,
  RotateCw,
  Layers,
  FileDown,
  Trash2,
  ChevronRight,
  Loader2,
  CheckCircle,
  Send
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface PumpDefinitionProps {
  onNavigateHome?: () => void;
  onNavigateSupports?: () => void;
}

const PumpDefinition: React.FC<PumpDefinitionProps> = ({
  onNavigateHome,
  onNavigateSupports
}) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    e: '',
    h: '',
    l: '',
    c: '',
    pumpType: 'Simple',
    rotation: 'Droite',
    shaftType: 'Cylindrique',
    shaftDia: '',
    material: 'Aluminium',
    fl_c: '',
    fl_o: '',
    fl_d: '',
    fl_e: '',
    fl_a: '',
    fl_b: '',
    aspType: 'Taraudée',
    aspF: '',
    rpfType: 'Taraudée',
    rpfI: '',
    rpfJ: '',
    contactName: '',
    contactCompany: '',
    contactPosition: '',
    contactAddress: '',
    contactPhone: '',
    contactEmail: '',
    additionalInfo: '',
    consentDonnees: false
  });

  const [approxCyl, setApproxCyl] = useState('—');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formErrors, setFormErrors] = useState<Record<string, boolean>>({});

  // Champs numériques : n'acceptent que chiffres, point, virgule et signe moins
  const numericFields = ['e', 'h', 'l', 'c', 'shaftDia', 'fl_c', 'fl_o', 'fl_d', 'fl_e', 'fl_a', 'fl_b', 'aspF', 'rpfI', 'rpfJ'];

  const handleNumericChange = (field: string, value: string) => {
    const filtered = value.replace(/[^0-9.,\-]/g, '');
    handleChange(field, filtered);
  };

  // Champs obligatoires pour l'export/envoi
  const requiredFields = [
    'e', 'h', 'l',
    'shaftDia',
    'fl_c', 'fl_o',
    'contactName', 'contactCompany', 'contactPhone', 'contactEmail'
  ];

  const validateForm = (): boolean => {
    const errors: Record<string, boolean> = {};
    let isValid = true;
    for (const field of requiredFields) {
      if (!formData[field as keyof typeof formData]?.toString().trim()) {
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

  useEffect(() => {
    // Ensuring numeric string conversion by replacing commas
    const eVal = parseFloat(formData.e.replace(',', '.'));
    const hVal = parseFloat(formData.h.replace(',', '.'));
    const lVal = parseFloat(formData.l.replace(',', '.'));
    const cVal = parseFloat(formData.c.replace(',', '.'));

    if (!isNaN(cVal)) {
      setApproxCyl(`${cVal.toFixed(2)} cm³/tour`);
    } else if (!isNaN(eVal) && !isNaN(hVal) && !isNaN(lVal)) {
      setApproxCyl(`${(eVal * hVal * lVal).toFixed(2)} cm³/tour`);
    } else {
      setApproxCyl('—');
    }
  }, [formData.e, formData.h, formData.l, formData.c]);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: false }));
    }
  };

  const resetForm = () => {
    setFormData({
      e: '', h: '', l: '', c: '',
      pumpType: 'Simple', rotation: 'Droite',
      shaftType: 'Cylindrique', shaftDia: '',
      material: 'Aluminium',
      fl_c: '', fl_o: '', fl_d: '', fl_e: '', fl_a: '', fl_b: '',
      aspType: 'Taraudée', aspF: '',
      rpfType: 'Taraudée', rpfI: '', rpfJ: '',
      contactName: '',
      contactCompany: '',
      contactPosition: '',
      contactAddress: '',
      contactPhone: '',
      contactEmail: '',
      additionalInfo: '',
      consentDonnees: false
    });
  };

  const inputClass = (field: string) =>
    `w-full h-9 border rounded-[6px] px-3 text-xs outline-none transition-all ${
      formErrors[field]
        ? 'border-brand-red ring-2 ring-brand-red/20'
        : 'border-gray-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/10'
    }`;

  const inputClassSmall = (field: string) =>
    `w-full h-8 border rounded-[4px] px-2 text-[11px] outline-none ${
      formErrors[field]
        ? 'border-brand-red ring-2 ring-brand-red/20'
        : 'border-gray-200 focus:border-brand-teal'
    }`;

  const requiredStar = (field: string) =>
    requiredFields.includes(field) ? ' *' : '';

  const getFlangeText = () => {
    const keys: (keyof typeof formData)[] = ['fl_c', 'fl_o', 'fl_d', 'fl_e', 'fl_a', 'fl_b'];
    const parts = keys
      .map(k => {
        const val = formData[k];
        if (!val) return null;
        // Fix for line 78/81: Casting key to string as keyof can be string | number | symbol
        return `${String(k).replace('fl_', '').toUpperCase()}=${val}`;
      })
      .filter(Boolean);
    return parts.length > 0 ? parts.join('  ') : '— (dimensions saisies)';
  };

  const generatePDF = async () => {
    if (!validateForm()) return;
    const { default: jsPDF } = await import('jspdf');
    const doc = new jsPDF();

    const today = new Date();
    const dateStr = today.toLocaleDateString('fr-FR');
    const refNumber = `DEF-${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 9000) + 1000}`;

    // Header with Secodi branding
    doc.setFillColor(102, 45, 145);
    doc.rect(0, 0, 210, 35, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('.Secodi', 14, 22);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Fiche de Definition Pompe', 140, 15);
    doc.text(`Ref: ${refNumber}`, 140, 22);
    doc.text(`Date: ${dateStr}`, 140, 29);

    let yPos = 50;

    // Title
    doc.setTextColor(102, 45, 145);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('RECAPITULATIF DE DEFINITION POMPE', 14, yPos);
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

    // Cylindree section
    yPos = drawSection('CYLINDREE', [
      `E (entraxe) : ${formData.e || '—'} cm`,
      `H (hauteur de dent) : ${formData.h || '—'} cm`,
      `L (longueur pignon) : ${formData.l || '—'} cm`,
      `C (cylindree) : ${formData.c || '—'} cm³/tour`,
      `Cylindree approximative : ${approxCyl}`
    ], yPos);

    // Pompe et rotation section
    yPos = drawSection('POMPE ET ROTATION', [
      `Type de pompe : ${formData.pumpType}`,
      `Sens de rotation : ${formData.rotation}`
    ], yPos);

    // Arbre et matiere section
    yPos = drawSection('ARBRE ET MATIERE', [
      `Type d'arbre : ${formData.shaftType}`,
      `Diametre de l'arbre : ${formData.shaftDia || '—'} cm`,
      `Matiere : ${formData.material}`
    ], yPos);

    // Flasque section
    yPos = drawSection('FLASQUE', [
      `C : ${formData.fl_c || '—'} cm`,
      `Diametre de centrage : ${formData.fl_o || '—'} cm`,
      `D : ${formData.fl_d || '—'} cm    E : ${formData.fl_e || '—'} cm`,
      `A : ${formData.fl_a || '—'} cm    B : ${formData.fl_b || '—'} cm`
    ], yPos);

    // Brides section
    yPos = drawSection('BRIDES (ASP / REF)', [
      `ASP (Aspiration) : ${formData.aspType}`,
      `    F : ${formData.aspF || '—'} cm`,
      `REF (Refoulement) : ${formData.rpfType}`,
      `    I : ${formData.rpfI || '—'} cm    J : ${formData.rpfJ || '—'} cm`
    ], yPos);

    // Check if we need a new page for contact info
    if (yPos > 220) {
      doc.addPage();
      yPos = 20;
    }

    // Contact section
    yPos = drawSection('CONTACT', [
      `Nom et Prenom : ${formData.contactName || '—'}`,
      `Societe : ${formData.contactCompany || '—'}`,
      `Poste occupe : ${formData.contactPosition || '—'}`,
      `Adresse : ${formData.contactAddress || '—'}`,
      `Telephone : ${formData.contactPhone || '—'}`,
      `E-mail : ${formData.contactEmail || '—'}`
    ], yPos);

    // Additional info section
    if (formData.additionalInfo) {
      yPos = drawSection('INFORMATIONS SUPPLEMENTAIRES', [
        formData.additionalInfo
      ], yPos);
    }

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
      doc.text('Secodi - Expert en pompes hydrauliques et composants industriels', 14, 286);
      doc.text('www.secodi.fr | contact@secodi.fr | +33 (0)1 XX XX XX XX', 14, 291);
      doc.text(`Page ${i}/${pageCount}`, 180, 291);
    }

    doc.save(`Definition_Pompe_${refNumber}.pdf`);
  };

  const sendToDiscord = async () => {
    if (!validateForm()) return;
    setSubmitStatus('loading');

    const discordWebhookUrl = "https://discordapp.com/api/webhooks/1463853098127851563/1LJ3XHmjcGrrq6ugnbPD1z6k6y-SbqEtjHU2YDXKJ341rNrt1nkiG4WbpUGwuqVIVwKb";

    const today = new Date();
    const refNumber = `DEF-${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 9000) + 1000}`;

    try {
      await fetch(discordWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: "Secodi - Definition Pompe",
          embeds: [{
            title: `🔧 Nouvelle demande de définition pompe`,
            description: `**Référence:** ${refNumber}`,
            color: 6697881, // Violet Secodi
            fields: [
              {
                name: "📊 Cylindrée",
                value: `E: ${formData.e || '—'} cm | H: ${formData.h || '—'} cm | L: ${formData.l || '—'} cm | C: ${formData.c || '—'} cm³/tour\nCylindrée approx: ${approxCyl}`,
                inline: false
              },
              {
                name: "⚙️ Type de pompe",
                value: `${formData.pumpType} | Rotation: ${formData.rotation}`,
                inline: true
              },
              {
                name: "🔩 Arbre & Matière",
                value: `${formData.shaftType} (Ø ${formData.shaftDia || '—'} cm) | ${formData.material}`,
                inline: true
              },
              {
                name: "📐 Flasque",
                value: `C: ${formData.fl_c || '—'} | Ø: ${formData.fl_o || '—'} | D: ${formData.fl_d || '—'} | E: ${formData.fl_e || '—'} | A: ${formData.fl_a || '—'} | B: ${formData.fl_b || '—'}`,
                inline: false
              },
              {
                name: "🔗 Brides",
                value: `ASP: ${formData.aspType} (F: ${formData.aspF || '—'})\nREF: ${formData.rpfType} (I: ${formData.rpfI || '—'}, J: ${formData.rpfJ || '—'})`,
                inline: false
              },
              {
                name: "👤 Contact",
                value: `**${formData.contactName || '—'}**\n${formData.contactCompany || '—'} | ${formData.contactPosition || '—'}\n📍 ${formData.contactAddress || '—'}\n📞 ${formData.contactPhone || '—'}\n✉️ ${formData.contactEmail || '—'}`,
                inline: false
              },
              ...(formData.additionalInfo ? [{
                name: "📝 Informations supplémentaires",
                value: formData.additionalInfo,
                inline: false
              }] : [])
            ],
            timestamp: new Date().toISOString(),
            footer: {
              text: "Demande envoyée depuis le site Secodi"
            }
          }]
        })
      });

      setSubmitStatus('success');
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 3000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 3000);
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
                {t.pumpDefinition.home}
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
                {t.pumpDefinition.ourSupports}
              </button>
            </li>
            <li>
              <ChevronRight size={14} className="text-gray-300" />
            </li>
            <li>
              <span className="font-black text-brand-blue tracking-tight">{t.pumpDefinition.pageTitle}</span>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Form Content */}
          <div className="lg:col-span-8 space-y-6">

            {/* Cylindrée */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.pumpDefinition.displacement}
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">{t.pumpDefinition.centerDistance}{requiredStar('e')}</label>
                    <input
                      type="text" inputMode="decimal" placeholder="ex. 3.6"
                      data-error={formErrors.e || undefined}
                      value={formData.e} onChange={(e) => handleNumericChange('e', e.target.value)}
                      className={inputClass('e')}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">{t.pumpDefinition.toothHeight}{requiredStar('h')}</label>
                    <input
                      type="text" inputMode="decimal" placeholder="ex. 0.32"
                      data-error={formErrors.h || undefined}
                      value={formData.h} onChange={(e) => handleNumericChange('h', e.target.value)}
                      className={inputClass('h')}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">{t.pumpDefinition.gearLength}{requiredStar('l')}</label>
                    <input
                      type="text" inputMode="decimal" placeholder="ex. 4.2"
                      data-error={formErrors.l || undefined}
                      value={formData.l} onChange={(e) => handleNumericChange('l', e.target.value)}
                      className={inputClass('l')}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">{t.pumpDefinition.displacementValue}</label>
                    <input
                      type="text" inputMode="decimal" placeholder="ex. 14.5"
                      value={formData.c} onChange={(e) => handleNumericChange('c', e.target.value)}
                      className={inputClass('c')}
                    />
                  </div>
                </div>

                <div className="text-[11px] text-brand-blue mb-6">
                  <span className="hover:underline cursor-pointer">{t.pumpDefinition.displacementNote}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-4 flex items-center justify-center">
                    <svg viewBox="0 0 320 140" className="w-full h-[120px]">
                      <rect x="70" y="35" width="120" height="70" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <rect x="190" y="45" width="70" height="50" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <line x1="40" y1="70" x2="280" y2="70" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 6" />
                      <line x1="40" y1="110" x2="40" y2="30" stroke="#94a3b8" strokeWidth="2" />
                      <line x1="280" y1="110" x2="280" y2="30" stroke="#94a3b8" strokeWidth="2" />
                      <text x="155" y="125" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="700">E</text>
                    </svg>
                  </div>
                  <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-4 flex items-center justify-center">
                    <svg viewBox="0 0 320 140" className="w-full h-[120px]">
                      <path d="M70 90 L140 50 L250 60 L180 100 Z" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <line x1="70" y1="105" x2="250" y2="105" stroke="#94a3b8" strokeWidth="2" />
                      <text x="160" y="125" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="700">L</text>
                      <line x1="55" y1="90" x2="55" y2="55" stroke="#94a3b8" strokeWidth="2" />
                      <text x="55" y="50" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="700">H</text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Pompes et sens de rotation */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.pumpDefinition.pumpRotation}
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-8 mb-6">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { value: 'Simple', label: t.pumpDefinition.simple },
                      { value: 'Double', label: t.pumpDefinition.double },
                      { value: 'Triple', label: t.pumpDefinition.triple },
                      { value: 'Autre', label: t.pumpDefinition.other }
                    ].map(type => (
                      <button
                        key={type.value}
                        onClick={() => handleChange('pumpType', type.value)}
                        className={`h-8 px-4 rounded-[6px] text-[11px] font-black uppercase transition-all ${formData.pumpType === type.value ? 'bg-brand-teal/10 border border-brand-teal/50 text-brand-teal shadow-sm' : 'bg-white border border-gray-200 text-gray-500 hover:border-brand-teal hover:text-brand-teal'}`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {[
                      { value: 'Droite', label: t.pumpDefinition.right },
                      { value: 'Gauche', label: t.pumpDefinition.left }
                    ].map(dir => (
                      <button
                        key={dir.value}
                        onClick={() => handleChange('rotation', dir.value)}
                        className={`h-8 px-4 rounded-[6px] text-[11px] font-black uppercase transition-all ${formData.rotation === dir.value ? 'bg-brand-teal/10 border border-brand-teal/50 text-brand-teal shadow-sm' : 'bg-white border border-gray-200 text-gray-500 hover:border-brand-teal hover:text-brand-teal'}`}
                      >
                        {dir.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-6 flex flex-col items-center justify-center min-h-[160px]">
                    <svg viewBox="0 0 320 160" className="w-full h-full max-h-[140px]">
                      <rect x="30" y="55" width="200" height="60" rx="8" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <circle cx="60" cy="85" r="20" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <rect x="220" y="58" width="70" height="54" rx="8" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <text x="130" y="145" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="800">Schéma Pompe</text>
                    </svg>
                  </div>
                  <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-6 flex flex-col items-center justify-center min-h-[160px]">
                    <svg viewBox="0 0 320 160" className="w-full h-full max-h-[140px]">
                      <rect x="95" y="35" width="130" height="110" rx="10" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <circle cx="160" cy="90" r="26" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <path d="M240 90 C270 80 270 100 240 90" fill="none" stroke="#f59e0b" strokeWidth="4" />
                      <polygon points="240,90 255,84 255,96" fill="#f59e0b" />
                      <text x="160" y="155" textAnchor="middle" fill="#64748b" fontSize="24" fontWeight="900">C</text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Type d'arbre et matière */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.pumpDefinition.shaftMaterial}
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="flex gap-2 mb-6">
                    {[
                      { value: 'Cylindrique', label: t.pumpDefinition.cylindrical },
                      { value: 'Cannelé', label: t.pumpDefinition.splined },
                      { value: 'Conique', label: t.pumpDefinition.conical }
                    ].map(shaft => (
                      <button
                        key={shaft.value}
                        onClick={() => handleChange('shaftType', shaft.value)}
                        className={`h-8 px-4 rounded-[6px] text-[11px] font-black uppercase transition-all ${formData.shaftType === shaft.value ? 'bg-brand-teal/10 border border-brand-teal/50 text-brand-teal shadow-sm' : 'bg-white border border-gray-200 text-gray-500 hover:border-brand-teal hover:text-brand-teal'}`}
                      >
                        {shaft.label}
                      </button>
                    ))}
                  </div>
                  <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-4 flex items-center justify-center mb-4 h-[160px]">
                    <svg viewBox="0 0 320 160" className="w-full h-full max-h-[140px]">
                      <rect x="70" y="70" width="180" height="40" rx="20" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <rect x="105" y="52" width="70" height="22" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <circle cx="70" cy="90" r="20" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <text x="160" y="150" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="800">Arbre</text>
                    </svg>
                  </div>
                  <div className="max-w-[140px]">
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">Ø (cm){requiredStar('shaftDia')}</label>
                    <input
                      type="text" inputMode="decimal" placeholder="ex. 1.2"
                      data-error={formErrors.shaftDia || undefined}
                      value={formData.shaftDia} onChange={(e) => handleNumericChange('shaftDia', e.target.value)}
                      className={inputClass('shaftDia')}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex gap-2 mb-6">
                    {[
                      { value: 'Aluminium', label: t.pumpDefinition.aluminum },
                      { value: 'Fonte', label: t.pumpDefinition.castIron }
                    ].map(mat => (
                      <button
                        key={mat.value}
                        onClick={() => handleChange('material', mat.value)}
                        className={`h-8 px-4 rounded-[6px] text-[11px] font-black uppercase transition-all ${formData.material === mat.value ? 'bg-brand-teal/10 border border-brand-teal/50 text-brand-teal shadow-sm' : 'bg-white border border-gray-200 text-gray-500 hover:border-brand-teal hover:text-brand-teal'}`}
                      >
                        {mat.label}
                      </button>
                    ))}
                  </div>
                  <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-4 flex items-center justify-center h-[160px]">
                    <svg viewBox="0 0 320 160" className="w-full h-full max-h-[140px]">
                      <rect x="120" y="40" width="80" height="100" rx="10" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                      <text x="160" y="95" textAnchor="middle" fill="#0f172a" fontSize="32" fontWeight="900">{formData.material === 'Aluminium' ? 'Al' : 'Fe'}</text>
                      <text x="160" y="125" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="700">{formData.material === 'Aluminium' ? '26.98' : '55.84'}</text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Flasque */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.pumpDefinition.flange}
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Flasque 1 */}
                  <div className="border border-gray-100 rounded-[10px] p-4 shadow-sm bg-white">
                    <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-4 mb-4 flex items-center justify-center">
                      <svg viewBox="0 0 240 160" className="w-full h-[120px]">
                        <circle cx="120" cy="80" r="55" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                        <circle cx="120" cy="80" r="18" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                        <circle cx="75" cy="55" r="5" fill="#94a3b8" />
                        <circle cx="165" cy="55" r="5" fill="#94a3b8" />
                        <circle cx="75" cy="105" r="5" fill="#94a3b8" />
                        <circle cx="165" cy="105" r="5" fill="#94a3b8" />
                        <text x="120" y="150" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="900">C</text>
                      </svg>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">C (cm){requiredStar('fl_c')}</label>
                        <input type="text" inputMode="decimal" placeholder="ex. 0.32" data-error={formErrors.fl_c || undefined} value={formData.fl_c} onChange={(e) => handleNumericChange('fl_c', e.target.value)} className={inputClassSmall('fl_c')} />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">Ø (cm){requiredStar('fl_o')}</label>
                        <input type="text" inputMode="decimal" placeholder="ex. 0.32" data-error={formErrors.fl_o || undefined} value={formData.fl_o} onChange={(e) => handleNumericChange('fl_o', e.target.value)} className={inputClassSmall('fl_o')} />
                      </div>
                    </div>
                  </div>

                  {/* Flasque 2 */}
                  <div className="border border-gray-100 rounded-[10px] p-4 shadow-sm bg-white">
                    <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-4 mb-4 flex items-center justify-center">
                      <svg viewBox="0 0 240 160" className="w-full h-[120px]">
                        <rect x="65" y="30" width="110" height="100" rx="18" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                        <circle cx="120" cy="80" r="18" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                        <circle cx="90" cy="55" r="5" fill="#94a3b8" />
                        <circle cx="150" cy="55" r="5" fill="#94a3b8" />
                        <circle cx="90" cy="105" r="5" fill="#94a3b8" />
                        <circle cx="150" cy="105" r="5" fill="#94a3b8" />
                        <text x="120" y="150" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="900">D / E</text>
                      </svg>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">D (cm)</label>
                        <input type="text" inputMode="decimal" placeholder="ex. 0.32" value={formData.fl_d} onChange={(e) => handleNumericChange('fl_d', e.target.value)} className={inputClassSmall('fl_d')} />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">E (cm)</label>
                        <input type="text" inputMode="decimal" placeholder="ex. 0.32" value={formData.fl_e} onChange={(e) => handleNumericChange('fl_e', e.target.value)} className={inputClassSmall('fl_e')} />
                      </div>
                    </div>
                  </div>

                  {/* Flasque 3 */}
                  <div className="border border-gray-100 rounded-[10px] p-4 shadow-sm bg-white">
                    <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-4 mb-4 flex items-center justify-center">
                      <svg viewBox="0 0 240 160" className="w-full h-[120px]">
                        <rect x="70" y="20" width="100" height="120" rx="10" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                        <rect x="90" y="40" width="60" height="80" rx="10" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                        <circle cx="120" cy="80" r="14" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                        <text x="120" y="150" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="900">A / B</text>
                      </svg>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">A (cm)</label>
                        <input type="text" inputMode="decimal" placeholder="ex. 0.32" value={formData.fl_a} onChange={(e) => handleNumericChange('fl_a', e.target.value)} className={inputClassSmall('fl_a')} />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">B (cm)</label>
                        <input type="text" inputMode="decimal" placeholder="ex. 0.32" value={formData.fl_b} onChange={(e) => handleNumericChange('fl_b', e.target.value)} className={inputClassSmall('fl_b')} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Types d'arbre et sens de rotation */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.pumpDefinition.shaftTypes}
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                  {/* ASP */}
                  <div className="border border-gray-100 rounded-[10px] overflow-hidden">
                    <div className="bg-gray-50/50 px-4 py-2 border-b border-gray-100 text-[10px] font-black uppercase text-gray-500">
                      {t.pumpDefinition.aspiration}
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {[
                          { value: 'Taraudée', label: t.pumpDefinition.threaded },
                          { value: 'Losange', label: t.pumpDefinition.diamond },
                          { value: 'Carrée', label: t.pumpDefinition.square },
                          { value: 'Rectangle', label: t.pumpDefinition.rectangle }
                        ].map(type => (
                          <button
                            key={type.value}
                            onClick={() => handleChange('aspType', type.value)}
                            className={`h-7 px-3 rounded-[4px] text-[10px] font-black uppercase transition-all ${formData.aspType === type.value ? 'bg-brand-teal/10 border border-brand-teal/50 text-brand-teal shadow-sm' : 'bg-white border border-gray-200 text-gray-400 hover:border-brand-teal hover:text-brand-teal'}`}
                          >
                            {type.label}
                          </button>
                        ))}
                      </div>
                      <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-4 flex items-center justify-center mb-4 h-[140px]">
                        <svg viewBox="0 0 320 170" className="w-full h-full max-h-[120px]">
                          <rect x="95" y="35" width="130" height="100" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                          <circle cx="160" cy="85" r="26" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                          <text x="160" y="160" textAnchor="middle" fill="#64748b" fontSize="16" fontWeight="900">F</text>
                        </svg>
                      </div>
                      <div className="max-w-[140px]">
                        <label className="block text-[10px] font-bold text-gray-400 mb-1">F (cm)</label>
                        <input type="text" inputMode="decimal" placeholder="ex. 0.32" value={formData.aspF} onChange={(e) => handleNumericChange('aspF', e.target.value)} className={inputClassSmall('aspF')} />
                      </div>
                    </div>
                  </div>

                  {/* REF */}
                  <div className="border border-gray-100 rounded-[10px] overflow-hidden">
                    <div className="bg-gray-50/50 px-4 py-2 border-b border-gray-100 text-[10px] font-black uppercase text-gray-500">
                      {t.pumpDefinition.discharge}
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {[
                          { value: 'Taraudée', label: t.pumpDefinition.threaded },
                          { value: 'Losange', label: t.pumpDefinition.diamond },
                          { value: 'Carrée', label: t.pumpDefinition.square },
                          { value: 'Rectangle', label: t.pumpDefinition.rectangle }
                        ].map(type => (
                          <button
                            key={type.value}
                            onClick={() => handleChange('rpfType', type.value)}
                            className={`h-7 px-3 rounded-[4px] text-[10px] font-black uppercase transition-all ${formData.rpfType === type.value ? 'bg-brand-teal/10 border border-brand-teal/50 text-brand-teal shadow-sm' : 'bg-white border border-gray-200 text-gray-400 hover:border-brand-teal hover:text-brand-teal'}`}
                          >
                            {type.label}
                          </button>
                        ))}
                      </div>
                      <div className="bg-[#fbfdff] border border-dashed border-gray-200 rounded-[10px] p-4 flex items-center justify-center mb-4 h-[140px]">
                        <svg viewBox="0 0 320 170" className="w-full h-full max-h-[120px]">
                          <rect x="80" y="40" width="160" height="90" rx="10" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                          <circle cx="160" cy="85" r="16" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                          <circle cx="110" cy="60" r="5" fill="#94a3b8" />
                          <circle cx="210" cy="60" r="5" fill="#94a3b8" />
                          <circle cx="110" cy="110" r="5" fill="#94a3b8" />
                          <circle cx="210" cy="110" r="5" fill="#94a3b8" />
                          <text x="160" y="160" textAnchor="middle" fill="#64748b" fontSize="16" fontWeight="900">I / J</text>
                        </svg>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 mb-1">I (cm)</label>
                          <input type="text" inputMode="decimal" placeholder="ex. 0.32" value={formData.rpfI} onChange={(e) => handleNumericChange('rpfI', e.target.value)} className={inputClassSmall('rpfI')} />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 mb-1">J (cm)</label>
                          <input type="text" inputMode="decimal" placeholder="ex. 0.32" value={formData.rpfJ} onChange={(e) => handleNumericChange('rpfJ', e.target.value)} className={inputClassSmall('rpfJ')} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Contact */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.pumpDefinition.contact}
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">{t.pumpDefinition.fullName}{requiredStar('contactName')}</label>
                    <input
                      type="text" placeholder="Jean Dupont"
                      data-error={formErrors.contactName || undefined}
                      value={formData.contactName} onChange={(e) => handleChange('contactName', e.target.value)}
                      className={inputClass('contactName')}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">{t.pumpDefinition.company}{requiredStar('contactCompany')}</label>
                    <input
                      type="text" placeholder="Entreprise SA"
                      data-error={formErrors.contactCompany || undefined}
                      value={formData.contactCompany} onChange={(e) => handleChange('contactCompany', e.target.value)}
                      className={inputClass('contactCompany')}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">{t.pumpDefinition.position}</label>
                    <input
                      type="text" placeholder="Responsable technique"
                      value={formData.contactPosition} onChange={(e) => handleChange('contactPosition', e.target.value)}
                      className={inputClass('contactPosition')}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">{t.pumpDefinition.address}</label>
                    <input
                      type="text" placeholder="123 rue de l'Industrie"
                      value={formData.contactAddress} onChange={(e) => handleChange('contactAddress', e.target.value)}
                      className={inputClass('contactAddress')}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">{t.pumpDefinition.phone}{requiredStar('contactPhone')}</label>
                    <input
                      type="tel" placeholder="+33 1 23 45 67 89"
                      data-error={formErrors.contactPhone || undefined}
                      value={formData.contactPhone} onChange={(e) => handleChange('contactPhone', e.target.value)}
                      className={inputClass('contactPhone')}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-2">{t.pumpDefinition.email}{requiredStar('contactEmail')}</label>
                    <input
                      type="email" placeholder="jean@exemple.com"
                      data-error={formErrors.contactEmail || undefined}
                      value={formData.contactEmail} onChange={(e) => handleChange('contactEmail', e.target.value)}
                      className={inputClass('contactEmail')}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Informations supplémentaires */}
            <div className="bg-white border border-gray-200 rounded-[10px] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-black text-[13px] uppercase tracking-wider text-gray-900">
                {t.pumpDefinition.additionalInfo}
              </div>
              <div className="p-6">
                <textarea
                  placeholder={t.pumpDefinition.additionalInfoPlaceholder}
                  value={formData.additionalInfo} onChange={(e) => handleChange('additionalInfo', e.target.value)}
                  className="w-full h-32 border border-gray-200 rounded-[6px] px-3 py-2 text-xs outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/10 transition-all resize-none"
                />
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

            {/* Bottom Actions */}
            <div className="flex justify-center gap-4">
              <button
                onClick={generatePDF}
                className="flex items-center gap-2 px-6 py-3 bg-brand-teal text-white rounded-[8px] text-[12px] font-bold uppercase tracking-wider hover:bg-[#38b19a] transition-all shadow-md"
              >
                <FileDown size={18} />
                {t.pumpDefinition.exportPrint}
              </button>
              <button
                onClick={resetForm}
                className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-[8px] text-[12px] font-bold uppercase tracking-wider hover:bg-gray-50 transition-all shadow-sm"
              >
                <Trash2 size={18} />
                {t.pumpDefinition.resetAll}
              </button>
              <button
                onClick={() => { if (validateForm()) alert('Votre demande a été envoyée avec succès!'); }}
                className="flex items-center gap-2 px-6 py-3 bg-brand-teal text-white rounded-[8px] text-[12px] font-bold uppercase tracking-wider hover:bg-[#38b19a] transition-all shadow-md"
              >
                <ChevronRight size={18} />
                {t.pumpDefinition.sendRequest}
              </button>
            </div>
          </div>

          {/* Right Recap Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-6 lg:self-start">
            <div className="bg-[#f8fafc] rounded-[10px] p-5 space-y-4">
              <h2 className="text-[18px] font-bold text-gray-900 mb-4">{t.pumpDefinition.summary}</h2>

              {/* Cylindrée */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">{t.pumpDefinition.displacementLabel}</p>
                <p className="text-[11px] text-gray-500">
                  E={formData.e || '—'} · P={formData.h || '—'} · H={formData.l || '—'} · L={formData.c || '—'}
                </p>
                <p className="text-[11px] text-gray-500 mt-1">
                  {t.pumpDefinition.approxDisplacement} <span className="text-gray-700">{approxCyl}</span>
                </p>
              </div>

              {/* Type de pompe et Sens de rotation */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-1">{t.pumpDefinition.pumpType}</p>
                <p className="text-[11px] text-gray-500 mb-3">{formData.pumpType}</p>
                <p className="text-[12px] font-bold text-gray-900 mb-1">{t.pumpDefinition.rotationDirection}</p>
                <p className="text-[11px] text-gray-500">{formData.rotation}</p>
              </div>

              {/* Type d'arbre et Matière */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-1">{t.pumpDefinition.shaftType}</p>
                <p className="text-[11px] text-gray-500 mb-1">{formData.shaftType}</p>
                <p className="text-[11px] text-gray-500 mb-3">{t.pumpDefinition.shaftDiameter} {formData.shaftDia || '—'}</p>
                <p className="text-[12px] font-bold text-gray-900 mb-1">{t.pumpDefinition.material}</p>
                <p className="text-[11px] text-gray-500">{formData.material}</p>
              </div>

              {/* Type de flasque */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-1">{t.pumpDefinition.flangeType}</p>
                <p className="text-[11px] text-gray-500 mb-1">{t.pumpDefinition.flange} 1</p>
                <p className="text-[11px] text-gray-500 mb-1">c={formData.fl_c || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.pumpDefinition.centeringDiameter} : {formData.fl_o || '—'}</p>
              </div>

              {/* Type de Brides */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">{t.pumpDefinition.bridgeType}</p>
                <p className="text-[11px] text-gray-500 mb-1">ASP : {formData.aspType}</p>
                <p className="text-[11px] text-gray-500 mb-2">(G) : {formData.aspF || '—'}</p>
                <p className="text-[11px] text-gray-500 mb-1">REF : {formData.rpfType}</p>
                <p className="text-[11px] text-gray-500">(I) : {formData.rpfI || '—'}      (J) : {formData.rpfJ || '—'}</p>
              </div>

              {/* Contact */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-2">{t.pumpDefinition.contactLabel}</p>
                <p className="text-[11px] text-gray-500">{t.pumpDefinition.fullName} : {formData.contactName || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.pumpDefinition.company} : {formData.contactCompany || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.pumpDefinition.position} : {formData.contactPosition || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.pumpDefinition.address} : {formData.contactAddress || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.pumpDefinition.phone} : {formData.contactPhone || '—'}</p>
                <p className="text-[11px] text-gray-500">{t.pumpDefinition.email} : {formData.contactEmail || '—'}</p>
              </div>

              {/* Informations supplémentaires */}
              <div className="bg-white rounded-[8px] p-4 shadow-sm">
                <p className="text-[12px] font-bold text-gray-900 mb-1 border-b border-gray-100 pb-2">{t.pumpDefinition.additionalInfoLabel}</p>
                <p className="text-[11px] text-gray-500 mt-2">{formData.additionalInfo || '......'}</p>
              </div>

              {/* Note de bas */}
              <div className="text-center pt-2">
                <p className="text-[10px] text-gray-400 leading-relaxed">
                  {t.pumpDefinition.summaryNote}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PumpDefinition;
