
import React, { useState } from 'react';
import {
  Wrench,
  Gauge,
  Zap,
  ChevronDown,
  Truck,
  Search,
  FileText,
  Settings,
  ClipboardCheck,
  RotateCcw,
  ArrowRight,
  Phone,
  Mail,
  Plus
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface RepairServiceProps {
  onNavigateRepairRequest?: () => void;
}

const RepairService: React.FC<RepairServiceProps> = ({ onNavigateRepairRequest }) => {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqItems = [
    { q: t.repairService.faqQ1, a: t.repairService.faqA1 },
    { q: t.repairService.faqQ2, a: t.repairService.faqA2 },
    { q: t.repairService.faqQ3, a: t.repairService.faqA3 },
    { q: t.repairService.faqQ4, a: t.repairService.faqA4 },
    { q: t.repairService.faqQ5, a: t.repairService.faqA5 },
    { q: t.repairService.faqQ6, a: t.repairService.faqA6 },
  ];

  const processSteps = [
    { icon: <Truck size={24} />, title: t.repairService.processStep1, desc: t.repairService.processStep1Desc },
    { icon: <Search size={24} />, title: t.repairService.processStep2, desc: t.repairService.processStep2Desc },
    { icon: <FileText size={24} />, title: t.repairService.processStep3, desc: t.repairService.processStep3Desc },
    { icon: <Settings size={24} />, title: t.repairService.processStep4, desc: t.repairService.processStep4Desc },
    { icon: <ClipboardCheck size={24} />, title: t.repairService.processStep5, desc: t.repairService.processStep5Desc },
    { icon: <RotateCcw size={24} />, title: t.repairService.processStep6, desc: t.repairService.processStep6Desc },
  ];

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">

      {/* 1. HERO */}
      <div className="max-w-7xl mx-auto px-4">
        <section className="relative h-[450px] overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0 bg-cover bg-center z-0 scale-105"
            style={{
              backgroundImage: "url('/assets/hero-services.png')",
              filter: 'brightness(0.9)'
            }}
          ></div>
          <div className="relative z-10 w-full max-w-[520px]">
            <div className="bg-white rounded-[10px] shadow-2xl p-10 text-center border border-gray-100/50">
              <h1 className="text-[16px] font-black tracking-[0.3px] uppercase mb-2 text-gray-900 leading-tight">
                {t.repairService.heroTitle}
              </h1>
              <p className="text-[13px] text-brand-blue font-bold mb-3">{t.repairService.heroSubtitle}</p>
              <p className="text-[11px] text-gray-500 font-medium mb-6">{t.repairService.heroTagline}</p>
              <button
                onClick={onNavigateRepairRequest}
                className="w-full bg-brand-teal text-white py-3.5 rounded-[5px] font-bold text-[12px] uppercase tracking-widest hover:bg-[#38b19a] transition-all shadow-md"
              >
                {t.repairService.heroButton}
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* 2. POURQUOI NOUS CHOISIR — GRIS (boîte contenue) */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#f2f5f8] py-16 px-6 md:px-12 border border-brand-light-gray/30 shadow-sm">
            <h2 className="text-xl font-bold text-center text-gray-900 mb-12 uppercase tracking-wide">{t.repairService.whyChooseUs}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="rounded-[10px] border border-gray-100 overflow-hidden shadow-xl">
                <img src="/assets/atelier-hydraulique.png" alt="Atelier hydraulique" className="w-full h-[320px] object-cover" />
              </div>
              <div className="space-y-6">
                {[
                  { title: t.repairService.dedicatedWorkshop, desc: t.repairService.dedicatedWorkshopDesc },
                  { title: t.repairService.systematicBenchTest, desc: t.repairService.systematicBenchTestDesc },
                  { title: t.repairService.partsStock, desc: t.repairService.partsStockDesc },
                  { title: t.repairService.specializedTechnicians, desc: t.repairService.specializedTechniciansDesc },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-teal text-white flex items-center justify-center shrink-0 shadow-md">
                      <Plus size={20} />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-black text-gray-900 uppercase tracking-tight mb-1">{item.title}</h4>
                      <p className="text-[12px] text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CE QUE NOUS RÉPARONS — BLANC */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-12 uppercase tracking-wide">{t.repairService.whatWeRepair}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { img: '/assets/ponts-reducteurs.png', title: t.repairService.bridgesReducers, desc: t.repairService.bridgesReducersDesc },
              { img: '/assets/boite-vitesses.png', title: t.repairService.gearboxes, desc: t.repairService.gearboxesDesc },
              { img: '/assets/pompe-hydraulique.png', title: t.repairService.pumpsMotors, desc: t.repairService.pumpsMotorsDesc },
              { img: '/assets/transmission-hydrostatique.png', title: t.repairService.hydrostaticTransmissions, desc: t.repairService.hydrostaticTransmissionsDesc }
            ].map((domain, i) => (
              <article key={i} className="border border-gray-100 rounded-[10px] p-8 text-center shadow-sm hover:shadow-lg transition-all flex flex-col items-center">
                <div className="w-20 h-20 rounded-full overflow-hidden mb-6 border-4 border-gray-50 shadow-inner flex items-center justify-center bg-brand-teal">
                  <img src={domain.img} alt={domain.title} className="max-w-[80%] max-h-[80%] object-contain" />
                </div>
                <h3 className="text-[14px] font-black text-brand-blue uppercase mb-4 min-h-[40px] flex items-center">{domain.title}</h3>
                <p className="text-[11px] text-gray-500 leading-relaxed">{domain.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROCESSUS DE RÉPARATION — GRIS (boîte contenue) */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#f2f5f8] py-16 px-6 md:px-12 border border-brand-light-gray/30 shadow-sm">
            <h2 className="text-xl font-bold text-center text-gray-900 mb-16 uppercase tracking-widest">{t.repairService.repairProcess}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {processSteps.map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center relative">
                  <div className="w-16 h-16 rounded-full bg-brand-blue text-white flex items-center justify-center mb-4 shadow-lg relative z-10">
                    {step.icon}
                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-brand-teal text-white text-[11px] font-black flex items-center justify-center shadow">
                      {i + 1}
                    </span>
                  </div>
                  {i < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] w-[calc(100%-20%)]">
                      <ArrowRight size={16} className="text-brand-teal/40 ml-auto" />
                    </div>
                  )}
                  <h5 className="text-[12px] font-black text-gray-900 uppercase mb-2 tracking-tight">{step.title}</h5>
                  <p className="text-[10px] text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CHIFFRES CLÉS — BLANC */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-12 uppercase tracking-tight">{t.repairService.keyFigures}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Wrench size={24} />, val: '+5000', label: t.repairService.repairsSince },
              { icon: <Gauge size={24} />, val: '500 L/min', label: t.repairService.flowBench },
              { icon: <Zap size={24} />, val: '400 bar', label: t.repairService.maxPressure }
            ].map((kpi, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 border border-gray-100 rounded-[10px] shadow-sm relative overflow-hidden group">
                <div className="absolute left-0 top-1/4 bottom-1/4 w-[2px] bg-brand-teal opacity-60"></div>
                <div className="absolute right-0 top-1/4 bottom-1/4 w-[2px] bg-brand-teal opacity-60"></div>
                <div className="w-14 h-14 rounded-full bg-brand-teal text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  {kpi.icon}
                </div>
                <strong className="block text-3xl font-black text-brand-blue mb-2">{kpi.val}</strong>
                <span className="block text-[13px] text-gray-500 font-medium">{kpi.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MARQUES & CERTIFICATIONS — GRIS (boîte contenue) */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#f2f5f8] py-16 px-6 md:px-12 border border-brand-light-gray/30 shadow-sm">
            <h4 className="text-[14px] font-bold text-center mb-10 uppercase tracking-widest text-gray-900">{t.repairService.partnerBrands}</h4>
            <div className="flex flex-wrap justify-center items-center gap-8 mb-10">
              {['Rexroth', 'Carraro', 'Danfoss', 'ZF', 'Linde', 'Spicer'].map((brand) => (
                <div key={brand} className="flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full border-[4px] border-brand-blue bg-white flex items-center justify-center text-center shadow-md transition-transform hover:scale-105 relative">
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 120">
                      <defs>
                        <path
                          id={`circle-${brand}`}
                          d="M 60,60 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                        />
                      </defs>
                      <text fill="#00529B" fontSize="10" fontWeight="900" letterSpacing="2">
                        <textPath href={`#circle-${brand}`} startOffset="50%" textAnchor="middle">
                          {t.repairService.certifiedRepairer} • {t.repairService.certifiedRepairer}
                        </textPath>
                      </text>
                    </svg>
                    <span className="text-[13px] font-black text-brand-blue uppercase z-10 relative">{brand}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-white p-8 rounded-[10px] text-center shadow-sm border border-gray-100">
              <h4 className="text-[14px] font-bold mb-4 uppercase text-gray-900 tracking-widest">{t.repairService.treatedBrands}</h4>
              <p className="text-[12px] text-gray-500 font-medium">
                {t.repairService.brandsList}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SEO — BLANC */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-12 tracking-tight">{t.repairService.faqTitle}</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <div key={i} className="bg-white rounded-[8px] border border-gray-100 shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-[13px] font-bold text-gray-900 pr-4">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-brand-blue shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-[13px] text-gray-600 leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. VIDÉO — BLANC */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-16 uppercase tracking-tight">{t.repairService.videoTitle}</h2>
          <div className="border border-gray-100 rounded-[10px] p-10 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
            <div className="md:col-span-7">
              <p className="text-[12px] text-gray-500 leading-relaxed text-justify">
                {t.repairService.videoDesc}
              </p>
            </div>
            <div className="md:col-span-5 relative rounded-[10px] overflow-hidden border border-gray-200 shadow-xl aspect-video bg-black">
              <video
                className="w-full h-full object-cover"
                controls
              >
                <source src="/assets/videos/pompe-reparation.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT / CTA FINAL — GRIS (boîte contenue) */}
      <section className="py-16 pb-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#f2f5f8] py-16 px-6 md:px-12 border border-brand-light-gray/30 shadow-sm text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-tight">
              {t.repairService.contactCtaTitle}
            </h2>
            <p className="text-[13px] text-gray-500 mb-10 max-w-2xl mx-auto">
              {t.repairService.contactCtaSubtitle}
            </p>

            {/* Contacts Annick & Julien */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-12">
              <div className="flex items-center gap-5 bg-white px-8 py-6 rounded-[10px] shadow-sm border border-gray-100">
                <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-gray-100 shadow-md shrink-0">
                  <img src="/assets/contact-annick.png" alt="Annick COQUENET" className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-black text-gray-900 mb-0.5">Annick COQUENET</p>
                  <p className="text-[11px] text-gray-500 font-medium mb-1">Suivi administratif & logistique</p>
                  <a href="mailto:acoquenet@secodi.fr" className="text-[12px] text-brand-blue font-medium hover:underline inline-flex items-center gap-1.5">
                    <Mail size={13} /> acoquenet@secodi.fr
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-5 bg-white px-8 py-6 rounded-[10px] shadow-sm border border-gray-100">
                <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-gray-100 shadow-md shrink-0">
                  <img src="/assets/contact-julien.png" alt="Julien ROBERT" className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-black text-gray-900 mb-0.5">Julien ROBERT</p>
                  <p className="text-[11px] text-gray-500 font-medium mb-1">Suivi technique</p>
                  <a href="mailto:jrobert@secodi.fr" className="text-[12px] text-brand-blue font-medium hover:underline inline-flex items-center gap-1.5">
                    <Mail size={13} /> jrobert@secodi.fr
                  </a>
                </div>
              </div>
            </div>

            {/* Phone & CTA */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-brand-blue flex items-center justify-center text-white">
                <Phone size={18} />
              </div>
              <span className="text-[18px] font-black text-brand-blue">{t.repairService.contactCtaPhone}</span>
            </div>
            <button
              onClick={onNavigateRepairRequest}
              className="bg-brand-teal text-white px-12 py-4 rounded-[5px] font-black text-[13px] uppercase tracking-widest hover:bg-[#38b19a] transition-all shadow-lg"
            >
              {t.repairService.contactCtaButton}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RepairService;
