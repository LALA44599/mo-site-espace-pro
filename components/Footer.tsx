
import React, { useState } from 'react';
import { Package, Truck, ShieldCheck, Headphones, Linkedin, Facebook, Youtube, CheckCircle, Loader2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onNavigateHome: () => void;
  onNavigateCatalog: () => void;
  onNavigateBrands: () => void;
  onNavigateServices: () => void;
  onNavigateSupports: () => void;
  onNavigateContact: () => void;
  onNavigateRecrutement: () => void;
  onNavigateDashboard: () => void;
  onNavigateTracking: () => void;
  onNavigateQuotes: () => void;
  onNavigateFAQ: () => void;
  onNavigateShipping: () => void;
  onNavigateFetisGroup: () => void;
  onNavigateLinkedIn: () => void;
  onNavigateFacebook: () => void;
  onNavigateYouTube: () => void;
}

const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigateCatalog,
  onNavigateBrands,
  onNavigateServices,
  onNavigateSupports,
  onNavigateContact,
  onNavigateRecrutement,
  onNavigateDashboard,
  onNavigateTracking,
  onNavigateQuotes,
  onNavigateFAQ,
  onNavigateShipping,
  onNavigateFetisGroup,
  onNavigateLinkedIn,
  onNavigateFacebook,
  onNavigateYouTube
}) => {
  const { t } = useLanguage();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleNewsletterSubmit = async () => {
    if (!newsletterEmail.trim()) {
      setNewsletterStatus('error');
      setNewsletterMessage(t.footerSection.enterEmail);
      return;
    }

    if (!isValidEmail(newsletterEmail)) {
      setNewsletterStatus('error');
      setNewsletterMessage(t.footerSection.invalidEmail);
      return;
    }

    setNewsletterStatus('loading');

    const discordWebhookUrl = "https://discordapp.com/api/webhooks/1463853098127851563/1LJ3XHmjcGrrq6ugnbPD1z6k6y-SbqEtjHU2YDXKJ341rNrt1nkiG4WbpUGwuqVIVwKb";

    try {
      await fetch(discordWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: "Secodi Newsletter",
          embeds: [{
            title: "📧 Nouvelle inscription newsletter",
            description: `**Email:** ${newsletterEmail}`,
            color: 5763719, // Vert
            timestamp: new Date().toISOString(),
            footer: {
              text: "Inscription depuis le site Secodi"
            }
          }]
        })
      });
      setNewsletterStatus('success');
      setNewsletterMessage(t.footerSection.subscriptionSuccess);
      setNewsletterEmail('');
      setTimeout(() => {
        setNewsletterStatus('idle');
        setNewsletterMessage('');
      }, 3000);
    } catch (error) {
      setNewsletterStatus('error');
      setNewsletterMessage(t.footerSection.subscriptionError);
      setTimeout(() => {
        setNewsletterStatus('idle');
        setNewsletterMessage('');
      }, 3000);
    }
  };

  return (
    <footer className="w-full flex flex-col border-t border-brand-light-gray">
      {/* Advantages Bar */}
      <div className="bg-brand-light-gray py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex items-center gap-4">
            <Package className="text-brand-blue" size={32} />
            <span className="font-bold text-sm text-brand-black tracking-wide">{t.footerSection.references}</span>
          </div>
          <div className="flex items-center gap-4 border-l border-brand-gray-50 pl-8" onClick={onNavigateShipping}>
            <Truck className="text-brand-blue" size={32} />
            <span className="font-bold text-sm text-brand-black tracking-wide cursor-pointer hover:text-brand-blue transition-colors">{t.footerSection.delivery}</span>
          </div>
          <div className="flex items-center gap-4 border-l border-brand-gray-50 pl-8">
            <ShieldCheck className="text-brand-blue" size={32} />
            <span className="font-bold text-sm text-brand-black tracking-wide">{t.footerSection.originalProducts}</span>
          </div>
          <div className="flex items-center gap-4 border-l border-brand-gray-50 pl-8">
            <Headphones className="text-brand-blue" size={32} />
            <span className="font-bold text-sm text-brand-black tracking-wide">{t.footerSection.technicalSupport}</span>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-brand-blue text-brand-white pt-16 pb-8 border-t border-brand-white/10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-5 gap-12">
          {/* Contact */}
          <div className="col-span-1 text-brand-white">
            <h3 className="font-bold text-base mb-8 tracking-wide uppercase">{t.footerSection.contactUs}</h3>
            <div className="space-y-6 text-sm">
              <div>
                <span className="block text-brand-white opacity-50 mb-1 text-[11px]">{t.footerSection.phone}</span>
                <span className="font-medium">02 40 95 13 13</span>
              </div>
              <div>
                <span className="block text-brand-white opacity-50 mb-1 text-[11px]">{t.footerSection.email}</span>
                <a href="mailto:contact.ht@secodi.fr" className="font-medium hover:text-brand-teal transition-colors">contact.ht@secodi.fr</a>
              </div>
              <div>
                <span className="block text-brand-white opacity-50 mb-1 text-[11px]">{t.footerSection.address}</span>
                <span className="font-medium leading-relaxed">44118, La Chevrolière<br />Parc de la tournebride</span>
              </div>
              <div className="pt-4">
                <span className="block mb-4 text-[11px] opacity-50 uppercase">{t.footerSection.followUs}</span>
                <div className="flex space-x-4">
                  <button aria-label="LinkedIn" onClick={onNavigateLinkedIn} className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-brand-teal/20 transition-colors bg-transparent border-none text-brand-white cursor-pointer"><Linkedin size={20} /></button>
                  <button aria-label="Facebook" onClick={onNavigateFacebook} className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-brand-teal/20 transition-colors bg-transparent border-none text-brand-white cursor-pointer"><Facebook size={20} /></button>
                  <button aria-label="YouTube" onClick={onNavigateYouTube} className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-brand-teal/20 transition-colors bg-transparent border-none text-brand-white cursor-pointer"><Youtube size={20} /></button>
                </div>
              </div>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h3 className="font-bold text-base mb-8 tracking-wide uppercase">{t.footerSection.secodi}</h3>
            <ul className="text-sm space-y-4 text-brand-white/70">
              <li><button onClick={onNavigateCatalog} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.products}</button></li>
              <li><button onClick={onNavigateBrands} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.brands}</button></li>
              <li><button onClick={onNavigateServices} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.services}</button></li>
              <li><button onClick={onNavigateSupports} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.ourSupports}</button></li>
              <li><button onClick={onNavigateContact} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.contact}</button></li>
              <li><button onClick={onNavigateRecrutement} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.recruitment}</button></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h3 className="font-bold text-base mb-8 tracking-wide uppercase">{t.footerSection.customerService}</h3>
            <ul className="text-sm space-y-4 text-brand-white/70">
              <li><button onClick={onNavigateDashboard} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.myAccount}</button></li>
              <li><button onClick={onNavigateTracking} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.orderTracking}</button></li>
              <li><button onClick={onNavigateQuotes} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.myQuotes}</button></li>
              <li><button onClick={onNavigateFAQ} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.faq}</button></li>
              <li><button onClick={onNavigateShipping} className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.shipping}</button></li>
            </ul>
          </div>

          {/* Links 3 */}
          <div>
            <h3 className="font-bold text-base mb-8 tracking-wide uppercase">{t.footerSection.about}</h3>
            <ul className="text-sm space-y-4 text-brand-white/70">
              <li><button className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.ourExpertise}</button></li>
              <li><button className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.ourWorkshops}</button></li>
              <li><button className="hover:text-brand-teal transition-colors text-left tracking-tight">{t.footerSection.qualityCommitment}</button></li>
              <li><button onClick={onNavigateFetisGroup} className="hover:text-brand-teal transition-colors text-left tracking-tight">Fetis Group</button></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-1">
            <h3 className="font-bold text-base mb-8 tracking-wide uppercase">{t.footerSection.newsletter}</h3>
            <div className="relative mb-4">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterStatus === 'error') {
                    setNewsletterStatus('idle');
                    setNewsletterMessage('');
                  }
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleNewsletterSubmit()}
                placeholder={t.footerSection.yourEmail}
                disabled={newsletterStatus === 'loading' || newsletterStatus === 'success'}
                className="w-full bg-brand-white rounded-lg h-12 px-4 text-brand-blue text-sm outline-none placeholder-brand-gray disabled:opacity-50"
              />
              <button
                onClick={handleNewsletterSubmit}
                disabled={newsletterStatus === 'loading' || newsletterStatus === 'success'}
                className="absolute right-1 top-1 h-10 bg-brand-teal text-brand-white px-4 rounded font-bold text-xs hover:bg-brand-blue transition-colors disabled:opacity-50 flex items-center justify-center min-w-[50px]"
              >
                {newsletterStatus === 'loading' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : newsletterStatus === 'success' ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  'OK'
                )}
              </button>
            </div>
            {newsletterMessage && (
              <p className={`text-[11px] mb-2 ${newsletterStatus === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                {newsletterMessage}
              </p>
            )}
            <p className="text-[11px] text-brand-white opacity-40 leading-relaxed uppercase">
              {t.footerSection.privacyNotice}
            </p>
          </div>
        </div>

        {/* Brand Bar */}
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-brand-white/10 flex items-center gap-6">
          <img
            src="/assets/logo-secodi-new.png"
            alt="Secodi - Accueil"
            className="h-10 w-auto cursor-pointer"
            width="140"
            height="40"
            onClick={onNavigateHome}
          />
          <div className="h-10 w-[1px] bg-brand-white opacity-20"></div>
          <span className="text-xs font-bold tracking-widest text-brand-white opacity-50 uppercase">A FETIS GROUP COMPANY</span>
        </div>

        {/* Legal Bar */}
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 flex flex-col md:flex-row justify-between text-[11px] text-brand-white opacity-70">
          <span className="uppercase">© 2025 SECODI Hydraulique & Transmission. {t.footerSection.allRightsReserved}</span>
          <div className="flex space-x-6 mt-4 md:mt-0 uppercase">
            <a href="#" className="hover:text-brand-teal transition-colors">{t.footerSection.privacyPolicy}</a>
            <a href="#" className="hover:text-brand-teal transition-colors">{t.footerSection.termsOfUse}</a>
            <a href="#" className="hover:text-brand-teal transition-colors">{t.footerSection.cookieSettings}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
