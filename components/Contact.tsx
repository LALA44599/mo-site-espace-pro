
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, BadgeCheck, ChevronRight, Globe, Linkedin, Facebook, Youtube } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulation d'envoi
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative h-[450px] flex flex-col justify-center items-center text-center text-white overflow-hidden shadow-2xl">
          <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{
              backgroundImage: "linear-gradient(rgba(0, 82, 155, 0.85), rgba(0, 82, 155, 0.7)), url('/assets/contact-hero.png')"
            }}
          ></div>
          <div className="relative z-10 px-6">
            <span className="text-brand-teal font-black text-[12px] uppercase tracking-[0.4em] mb-4 block">À votre service</span>
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase">
              Contactez nos experts
            </h1>
            <p className="text-lg opacity-80 max-w-2xl mx-auto font-medium">
              Une question technique ? Une demande de devis ? Notre équipe vous accompagne dans tous vos projets industriels.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white border border-brand-light-gray p-8 rounded-[10px] shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-brand-blue">
            <div className="w-12 h-12 bg-brand-blue/5 rounded-full flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all">
              <MapPin size={24} />
            </div>
            <h3 className="text-[15px] font-black text-brand-black uppercase mb-4 tracking-tight">Siège Social</h3>
            <p className="text-[13px] text-brand-gray leading-relaxed mb-6 font-medium">
              23 Rue de La Goullanderie<br />
              P.A de Tournebride<br />
              44118 LA CHEVROLIERE, France
            </p>
            <button className="text-brand-teal font-bold text-[12px] flex items-center gap-2 hover:gap-3 transition-all">
              Itinéraire <ChevronRight size={14} />
            </button>
          </div>

          <div className="bg-white border border-brand-light-gray p-8 rounded-[10px] shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-brand-teal">
            <div className="w-12 h-12 bg-brand-teal/5 rounded-full flex items-center justify-center text-brand-teal mb-6 group-hover:bg-brand-teal group-hover:text-white transition-all">
              <Phone size={24} />
            </div>
            <h3 className="text-[15px] font-black text-brand-black uppercase mb-4 tracking-tight">Support Direct</h3>
            <p className="text-[13px] text-brand-gray leading-relaxed mb-6 font-medium">
              Besoin d'une réponse immédiate ?<br />
              Nos techniciens sont à votre écoute.
            </p>
            <div className="space-y-1">
              <p className="text-lg font-black text-brand-blue">02.40.95.13.13</p>
              <p className="text-[11px] text-brand-gray font-bold uppercase">Du Lun. au Ven. 8h-18h</p>
            </div>
          </div>

          <div className="bg-white border border-brand-light-gray p-8 rounded-[10px] shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-brand-gray">
            <div className="w-12 h-12 bg-brand-gray/5 rounded-full flex items-center justify-center text-brand-gray mb-6 group-hover:bg-brand-gray group-hover:text-white transition-all">
              <Mail size={24} />
            </div>
            <h3 className="text-[15px] font-black text-brand-black uppercase mb-4 tracking-tight">Email & Presse</h3>
            <p className="text-[13px] text-brand-gray leading-relaxed mb-6 font-medium">
              Pour toute demande écrite ou<br />
              partenariat commercial.
            </p>
            <div className="space-y-1">
              <a href="mailto:contact.ht@secodi.fr" className="text-brand-blue font-bold text-[14px] hover:underline">contact.ht@secodi.fr</a>
              <p className="text-[11px] text-brand-gray font-bold uppercase">Réponse sous 24h ouvrées</p>
            </div>
          </div>
        </div>

        {/* Main Section: Form + Advisor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Form Area */}
          <div className="lg:col-span-8 bg-[#f8fafc] border border-brand-light-gray p-8 md:p-12 rounded-[10px]">
            <div className="mb-10">
              <h2 className="text-2xl font-black text-brand-black mb-2 uppercase tracking-tight">Envoyez-nous un message</h2>
              <p className="text-[14px] text-brand-gray font-medium">Remplissez le formulaire ci-dessous et un expert reviendra vers vous.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-brand-gray uppercase tracking-widest">Votre Nom <span className="text-brand-teal">*</span></label>
                  <input required type="text" className="w-full bg-white border border-brand-light-gray rounded-[5px] h-11 px-4 text-sm outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-brand-gray uppercase tracking-widest">Entreprise <span className="text-brand-teal">*</span></label>
                  <input required type="text" className="w-full bg-white border border-brand-light-gray rounded-[5px] h-11 px-4 text-sm outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-brand-gray uppercase tracking-widest">E-mail <span className="text-brand-teal">*</span></label>
                  <input required type="email" className="w-full bg-white border border-brand-light-gray rounded-[5px] h-11 px-4 text-sm outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-brand-gray uppercase tracking-widest">Type de demande <span className="text-brand-teal">*</span></label>
                  <select className="w-full bg-white border border-brand-light-gray rounded-[5px] h-11 px-4 text-sm outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all">
                    <option>Conseil Technique</option>
                    <option>Demande de Devis</option>
                    <option>Service Après-Vente</option>
                    <option>Autre</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-brand-gray uppercase tracking-widest">Votre message <span className="text-brand-teal">*</span></label>
                <textarea required className="w-full bg-white border border-brand-light-gray rounded-[5px] min-h-[150px] p-4 text-sm outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all resize-none"></textarea>
              </div>

              <div className="flex items-center gap-3 py-2">
                <input type="checkbox" id="legal" required className="w-4 h-4 rounded border-brand-light-gray text-brand-teal focus:ring-brand-teal" />
                <label htmlFor="legal" className="text-[11px] text-brand-gray font-medium">
                  J'accepte que Secodi conserve mes données pour traiter ma demande. <a href="#" className="text-brand-blue underline">Politique de confidentialité</a>.
                </label>
              </div>

              <button type="submit" className="bg-brand-teal text-white px-10 py-4 rounded-[5px] font-black text-[13px] tracking-[0.2em] shadow-lg hover:bg-brand-blue transition-all flex items-center gap-3">
                <Send size={18} />
                Envoyer le message
              </button>
              
              {submitted && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-[5px] text-[13px] font-bold flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                  <BadgeCheck size={20} />
                  Merci ! Votre message a été envoyé avec succès. Nous vous répondrons très prochainement.
                </div>
              )}
            </form>
          </div>

          {/* Advisor Area */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-brand-blue rounded-[10px] p-10 text-brand-white text-center shadow-xl flex-1 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border-4 border-white/20 mb-8 overflow-hidden shadow-inner shrink-0">
                <img src="/images/expert-advisor.jpg" alt="Technical Advisor" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-[14px] font-black mb-4 uppercase tracking-tight leading-tight">Expert dédié à votre projet</h3>
              <p className="text-[12px] opacity-80 leading-relaxed mb-10 font-medium">
                "Notre équipe technique ne se contente pas de vendre des pièces, nous apportons une solution complète à vos problématiques de maintenance."
              </p>
              <div className="w-full space-y-3 mt-auto">
                <div className="flex items-center justify-center gap-2 text-brand-teal font-black text-[12px] uppercase mb-2">
                  <BadgeCheck size={16} /> Certifié Fetis Group
                </div>
                <div className="flex flex-col gap-3">
                  <div className="bg-white/10 p-4 rounded-[5px] border border-white/10 flex items-center gap-4 group hover:bg-white/20 transition-all cursor-pointer" onClick={() => window.open('https://fetis.group/', '_blank')}>
                    <Globe size={18} className="text-brand-teal" />
                    <span className="text-[13px] font-bold">Fetis Group Global</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-white/10 p-3 rounded-[5px] border border-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer" onClick={() => window.open('https://www.linkedin.com/company/secodi/posts/?feedView=all', '_blank')}><Linkedin size={18} /></div>
                    <div className="flex-1 bg-white/10 p-3 rounded-[5px] border border-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer" onClick={() => window.open('https://www.facebook.com/profile.php?id=100078111033435', '_blank')}><Facebook size={18} /></div>
                    <div className="flex-1 bg-white/10 p-3 rounded-[5px] border border-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer" onClick={() => window.open('https://www.youtube.com/@secodi-france', '_blank')}><Youtube size={18} /></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-brand-light-gray p-8 rounded-[10px] shadow-sm">
              <h3 className="text-[13px] font-black text-brand-black uppercase mb-6 tracking-tight flex items-center gap-2">
                <Clock size={18} className="text-brand-teal" />
                Horaires d'ouverture
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between text-[12px] border-b border-gray-50 pb-2">
                  <span className="text-brand-gray font-medium">Lundi - Jeudi</span>
                  <span className="font-bold text-brand-black">08:00 - 18:00</span>
                </div>
                <div className="flex justify-between text-[12px] border-b border-gray-50 pb-2">
                  <span className="text-brand-gray font-medium">Vendredi</span>
                  <span className="font-bold text-brand-black">08:00 - 17:00</span>
                </div>
                <div className="flex justify-between text-[12px] text-brand-red opacity-80 font-bold">
                  <span>Samedi - Dimanche</span>
                  <span>Fermé</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
