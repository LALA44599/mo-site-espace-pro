
import React, { useState } from 'react';
import {
  Wrench,
  Gauge,
  Zap,
  Settings,
  Droplet,
  RotateCw,
  Factory,
  Boxes,
  UserCog,
  Play,
  Plus,
  Mail,
  FileText,
  DollarSign,
  Package,
  ArrowRight,
  ChevronDown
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

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4">
        <section className="relative h-[450px] overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0 bg-cover bg-center z-0 scale-105"
            style={{
              backgroundImage: "url('/assets/hero-services.png')",
              filter: 'brightness(0.9)'
            }}
          ></div>
          <div className="relative z-10 w-full max-w-[480px]">
            <div className="bg-white rounded-[10px] shadow-2xl p-10 text-center border border-gray-100/50">
              <h1 className="text-[15px] font-black tracking-[0.5px] uppercase mb-3 text-gray-900 leading-tight">
                {t.repairService.heroTitle}<br />{t.repairService.heroSubtitle}
              </h1>
              <p className="text-[12px] text-gray-500 font-medium mb-6">{t.repairService.heroLocation}</p>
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

      {/* Description Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-10 tracking-tight">{t.repairService.descriptionTitle}</h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            <div className="lg:col-span-7 flex items-center">
              <p className="text-[14px] text-gray-600 leading-relaxed">
                {t.repairService.descriptionText}
              </p>
            </div>
            <div className="lg:col-span-5 flex items-center justify-center gap-4">
              <img src="/assets/pompe-avant.png" alt="Before" className="max-h-[160px] object-contain" />
              <ArrowRight size={28} className="text-gray-400 shrink-0" />
              <img src="/assets/pompe-apres.png" alt="After" className="max-h-[160px] object-contain" />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { icon: <Wrench size={30} />, label: t.repairService.disassemblyDiagnostic },
              { icon: <DollarSign size={30} />, label: t.repairService.freeRepairQuote },
              { icon: <Package size={30} />, label: t.repairService.originalPartsStock },
              { icon: <Settings size={30} />, label: t.repairService.manufacturerSettings },
              { icon: <FileText size={30} />, label: t.repairService.guarantee6Months },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-[72px] h-[72px] rounded-full border-[3px] border-brand-blue flex items-center justify-center mb-4 text-brand-blue">
                  {item.icon}
                </div>
                <p className="text-[12px] text-gray-600 font-medium leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key figures */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-12">{t.repairService.keyFigures}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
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

          <div className="text-center max-w-5xl mx-auto px-4">
            <h3 className="text-lg font-bold text-gray-900 mb-6 uppercase tracking-tight">
              {t.repairService.expertTitle}
            </h3>
            <p className="text-[13px] text-gray-500 leading-relaxed space-y-4">
              <span className="block mb-4">
                {t.repairService.expertDesc1}
              </span>
              <span className="block">
                {t.repairService.expertDesc2}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Application Domains + Free Shipping + Guarantees — unified band */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-14 uppercase tracking-tight">{t.repairService.applicationDomains}</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6 mb-16">
            {[
              { img: '/assets/domain-tp.png', label: t.repairService.domainTP },
              { img: '/assets/domain-agricole.png', label: t.repairService.domainAgricultural },
              { img: '/assets/domain-manutention.png', label: t.repairService.domainHandling },
              { img: '/assets/domain-forestier.png', label: t.repairService.domainForestry },
              { img: '/assets/domain-viticole.png', label: t.repairService.domainViticulture },
              { img: '/assets/domain-dameuse.png', label: t.repairService.domainCompactor },
            ].map((domain, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="h-24 flex items-end justify-center mb-4">
                  <img src={domain.img} alt={domain.label} className="max-h-full max-w-full object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="text-[12px] font-medium text-gray-500">{domain.label}</span>
              </div>
            ))}
          </div>

          {/* Free shipping */}
          <div className="flex justify-center">
            <div className="bg-brand-teal rounded-[20px] py-8 px-14 text-white text-center shadow-lg">
              <p className="text-[16px] font-black tracking-wide">
                {t.repairService.freeShipping} <span className="font-medium opacity-80">{t.repairService.freeShippingRoundTrip}</span>
              </p>
              <p className="text-[34px] font-black mt-1 tracking-tight leading-none">{t.repairService.freeShippingFree}</p>
              <p className="text-[14px] font-medium opacity-80 mt-1">{t.repairService.freeShippingAllYear}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Repair domains */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-12 uppercase tracking-wide">{t.repairService.repairDomains}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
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

          {/* Partner brands & certifications */}
          <div className="border border-gray-100 rounded-[10px] p-10 shadow-sm w-full mb-6">
            <h4 className="text-[14px] font-bold text-center mb-8 uppercase tracking-widest text-gray-900">{t.repairService.partnerBrands}</h4>
            <div className="flex flex-wrap justify-center items-center gap-8">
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
          </div>

          {/* Treated brands */}
          <div className="w-full p-8 border border-gray-100 rounded-[10px] text-center shadow-sm">
            <h4 className="text-[14px] font-bold mb-4 uppercase text-gray-900 tracking-widest">{t.repairService.treatedBrands}</h4>
            <p className="text-[12px] text-gray-500 font-medium">
              {t.repairService.brandsList}
            </p>
          </div>
        </div>
      </section>

      {/* Technical means */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center text-gray-900 mb-16 uppercase tracking-widest">{t.repairService.technicalMeans}</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-12">
            <div className="rounded-[10px] border border-gray-100 overflow-hidden shadow-xl">
              <img
                src="/assets/atelier-hydraulique.png"
                alt="Hydraulic Workshop"
                className="w-full h-[320px] object-cover"
              />
            </div>

            <div className="space-y-6">
              {[
                { title: t.repairService.dedicatedWorkshop, desc: t.repairService.dedicatedWorkshopDesc },
                { title: t.repairService.systematicBenchTest, desc: t.repairService.systematicBenchTestDesc },
                { title: t.repairService.partsStock, desc: t.repairService.partsStockDesc },
                { title: t.repairService.specializedTechnicians, desc: t.repairService.specializedTechniciansDesc }
              ].map((item, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <div className="w-8 h-8 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal shrink-0 mt-0.5 shadow-sm">
                    <Plus size={18} strokeWidth={3} />
                  </div>
                  <div>
                    <h5 className="text-[14px] font-black text-gray-900 uppercase mb-1">{item.title}</h5>
                    <p className="text-[12px] text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-5xl mx-auto">
            <p className="text-[12px] text-gray-500 leading-relaxed text-center px-6">
              {t.repairService.techTeamDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Privileged Contacts */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-[20px] font-black text-gray-900 mb-10 text-center">{t.repairService.privilegedContacts}</h2>
          <div className="relative rounded-[15px] overflow-hidden border border-gray-100 shadow-lg">
            <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "url('/assets/hero-services.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="relative z-10 py-12 px-8 md:px-16">
              <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">
                {/* Contact 1 */}
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gray-100 shadow-md shrink-0">
                    <img src="/assets/contact-annick.png" alt="Annick COQUENET" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-[13px] font-black text-gray-900 mb-0.5">{t.repairService.adminLogistics}</h3>
                    <p className="text-[13px] text-gray-600 font-medium">Annick COQUENET</p>
                    <a href="mailto:acoquenet@secodi.fr" className="text-[12px] text-brand-blue font-medium hover:underline mt-1 inline-flex items-center gap-1.5">
                      <Mail size={13} /> acoquenet@secodi.fr
                    </a>
                  </div>
                </div>
                {/* Contact 2 */}
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gray-100 shadow-md shrink-0">
                    <img src="/assets/contact-julien.png" alt="Julien ROBERT" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-[13px] font-black text-gray-900 mb-0.5">{t.repairService.technicalFollowUp}</h3>
                    <p className="text-[13px] text-gray-600 font-medium">Julien ROBERT</p>
                    <a href="mailto:jrobert@secodi.fr" className="text-[12px] text-brand-blue font-medium hover:underline mt-1 inline-flex items-center gap-1.5">
                      <Mail size={13} /> jrobert@secodi.fr
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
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

      {/* Video Section */}
      <section className="py-20 pb-32">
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
    </div>
  );
};

export default RepairService;
