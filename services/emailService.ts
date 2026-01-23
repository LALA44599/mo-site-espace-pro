// Service d'envoi d'email avec PDF en pièce jointe
// Utilise EmailJS (https://www.emailjs.com/) - Service gratuit

// Configuration EmailJS - À remplacer par vos identifiants
const EMAILJS_SERVICE_ID = 'service_secodi';
const EMAILJS_TEMPLATE_ID = 'template_repair_request';
const EMAILJS_PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY';

// Adresse email de destination
const DESTINATION_EMAIL = 'lbernard@secodi.fr';

interface EmailParams {
  to_email: string;
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
  pdf_base64: string;
  pdf_filename: string;
}

// Fonction pour charger le SDK EmailJS dynamiquement
const loadEmailJS = async (): Promise<any> => {
  if ((window as any).emailjs) {
    return (window as any).emailjs;
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
    script.onload = () => {
      const emailjs = (window as any).emailjs;
      emailjs.init(EMAILJS_PUBLIC_KEY);
      resolve(emailjs);
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

// Fonction principale pour envoyer la demande de réparation par email
export const sendRepairRequestEmail = async (
  pdfBase64: string,
  pdfFilename: string,
  formData: {
    societe?: string;
    demandeur?: string;
    email?: string;
    tel?: string;
    designation?: string;
    marque?: string;
    reference?: string;
  },
  requestType: 'verin' | 'composant'
): Promise<{ success: boolean; message: string }> => {
  try {
    const emailjs = await loadEmailJS();

    const subject = requestType === 'verin'
      ? `Nouvelle demande de réparation vérin - ${formData.societe || 'Client'}`
      : `Nouvelle demande de réparation - ${formData.societe || 'Client'}`;

    const message = `
Nouvelle demande de réparation reçue :

Société : ${formData.societe || 'Non renseigné'}
Demandeur : ${formData.demandeur || 'Non renseigné'}
Email : ${formData.email || 'Non renseigné'}
Téléphone : ${formData.tel || 'Non renseigné'}

Composant :
- Désignation : ${formData.designation || 'Non renseigné'}
- Marque : ${formData.marque || 'Non renseigné'}
- Référence : ${formData.reference || 'Non renseigné'}

Le récapitulatif PDF est joint à cet email.
    `.trim();

    const templateParams: EmailParams = {
      to_email: DESTINATION_EMAIL,
      from_name: formData.demandeur || formData.societe || 'Client Secodi',
      from_email: formData.email || 'noreply@secodi.fr',
      subject: subject,
      message: message,
      pdf_base64: pdfBase64,
      pdf_filename: pdfFilename
    };

    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);

    return {
      success: true,
      message: 'Votre demande de réparation a été envoyée avec succès !'
    };
  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error);

    // Fallback : ouvrir le client email natif
    return fallbackMailto(formData, pdfFilename);
  }
};

// Solution de fallback : ouvrir le client email avec les informations
const fallbackMailto = (
  formData: {
    societe?: string;
    demandeur?: string;
    email?: string;
    tel?: string;
    designation?: string;
    marque?: string;
    reference?: string;
  },
  pdfFilename: string
): { success: boolean; message: string } => {
  const subject = encodeURIComponent(`Demande de réparation - ${formData.societe || 'Client'}`);
  const body = encodeURIComponent(`
Bonjour,

Veuillez trouver ci-dessous ma demande de réparation :

Société : ${formData.societe || ''}
Demandeur : ${formData.demandeur || ''}
Email : ${formData.email || ''}
Téléphone : ${formData.tel || ''}

Composant :
- Désignation : ${formData.designation || ''}
- Marque : ${formData.marque || ''}
- Référence : ${formData.reference || ''}

Note : Le PDF récapitulatif (${pdfFilename}) a été téléchargé sur votre ordinateur. Merci de le joindre manuellement à cet email.

Cordialement
  `.trim());

  window.open(`mailto:${DESTINATION_EMAIL}?subject=${subject}&body=${body}`, '_blank');

  return {
    success: true,
    message: 'Le PDF a été téléchargé. Votre client email va s\'ouvrir pour envoyer la demande.'
  };
};

// Fonction utilitaire pour générer un PDF et obtenir le base64
export const generatePDFAndGetBase64 = async (
  generatePDFContent: (doc: any) => void
): Promise<{ base64: string; filename: string }> => {
  const { default: jsPDF } = await import('jspdf');
  const doc = new jsPDF();

  generatePDFContent(doc);

  const today = new Date();
  const refNumber = `REP-${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 9000) + 1000}`;
  const filename = `Demande_Reparation_${refNumber}.pdf`;

  // Obtenir le PDF en base64
  const base64 = doc.output('datauristring').split(',')[1];

  // Sauvegarder également le PDF localement
  doc.save(filename);

  return { base64, filename };
};
