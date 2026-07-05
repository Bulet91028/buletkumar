import React, { useRef, useState, useEffect } from 'react';
import QRCode from 'qrcode';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { BiodataData, ViewType } from '../types';
import { RenderSymbol } from './Symbols';
import { templates } from '../templates';
import { translations, LanguageType } from '../localization';
import { 
  Printer, ArrowLeft, Share2, Clipboard, Check, Heart, FileText, 
  ChevronLeft, Sparkles, AlertCircle, Download, User, Star, Briefcase, Users,
  QrCode
} from 'lucide-react';

// STUNNING DESIGN TEMPLATE SYSTEM (MATCHES PREMIUM INDIAN MARRIAGE DESIGNS)

const MandalaWatermark = ({ color }: { color: string }) => (
  <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] sm:opacity-[0.045] pointer-events-none select-none z-0">
    <svg className="w-[300px] h-[300px] sm:w-[480px] sm:h-[480px]" viewBox="0 0 200 200" fill="none" stroke={color} strokeWidth="1.2">
      <circle cx="100" cy="100" r="90" />
      <circle cx="100" cy="100" r="75" strokeDasharray="3,3" />
      <circle cx="100" cy="100" r="60" />
      <circle cx="100" cy="100" r="45" />
      <circle cx="100" cy="100" r="30" strokeDasharray="1,2" />
      <circle cx="100" cy="100" r="15" />
      {[...Array(24)].map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180;
        const x1 = 100 + 15 * Math.cos(angle);
        const y1 = 100 + 15 * Math.sin(angle);
        const x2 = 100 + 90 * Math.cos(angle);
        const y2 = 100 + 90 * Math.sin(angle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
      {[...Array(48)].map((_, i) => {
        const angle = (i * 7.5 * Math.PI) / 180;
        const x = 100 + 75 * Math.cos(angle);
        const y = 100 + 75 * Math.sin(angle);
        return <circle key={i} cx={x} cy={y} r="1.5" fill={color} />;
      })}
    </svg>
  </div>
);

const PeachFloralCornerLeft = () => (
  <svg className="absolute top-0 left-0 w-24 h-24 sm:w-36 sm:h-36 select-none pointer-events-none z-10 print:w-32 print:h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Rose 1 */}
    <circle cx="25" cy="25" r="14" fill="#F87171" opacity="0.15" />
    <path d="M25 15C22 17 21 21 23 24C25 27 28 27 30 25C32 23 31 19 29 17C27 15 25 15 25 15Z" fill="#FCA5A5" />
    <path d="M25 15C28 17 29 21 27 24C25 27 22 27 20 25C18 23 19 19 21 17C23 15 25 15 25 15Z" fill="#EF4444" opacity="0.8" />
    <circle cx="25" cy="25" r="6" fill="#FEE2E2" />
    {/* Rose 2 */}
    <circle cx="48" cy="18" r="9" fill="#FCA5A5" opacity="0.6" />
    <circle cx="18" cy="48" r="9" fill="#FCA5A5" opacity="0.6" />
    {/* Leaves */}
    <path d="M10 25C10 25 2 30 5 40C8 50 15 35 15 35C15 35 12 28 10 25Z" fill="#84CC16" opacity="0.7" />
    <path d="M25 10C25 10 30 2 40 5C50 8 35 15 35 15C35 15 28 12 25 10Z" fill="#84CC16" opacity="0.7" />
    <path d="M45 45C35 45 30 55 35 60C40 65 50 50 50 50C50 50 48 45 45 45Z" fill="#65A30D" opacity="0.6" />
  </svg>
);

const PeachFloralCornerRight = () => (
  <svg className="absolute bottom-0 right-0 w-24 h-24 sm:w-36 sm:h-36 select-none pointer-events-none rotate-180 z-10 print:w-32 print:h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="25" cy="25" r="14" fill="#F87171" opacity="0.15" />
    <path d="M25 15C22 17 21 21 23 24C25 27 28 27 30 25C32 23 31 19 29 17C27 15 25 15 25 15Z" fill="#FCA5A5" />
    <path d="M25 15C28 17 29 21 27 24C25 27 22 27 20 25C18 23 19 19 21 17C23 15 25 15 25 15Z" fill="#EF4444" opacity="0.8" />
    <circle cx="25" cy="25" r="6" fill="#FEE2E2" />
    <circle cx="48" cy="18" r="9" fill="#FCA5A5" opacity="0.6" />
    <circle cx="18" cy="48" r="9" fill="#FCA5A5" opacity="0.6" />
    <path d="M10 25C10 25 2 30 5 40C8 50 15 35 15 35C15 35 12 28 10 25Z" fill="#84CC16" opacity="0.7" />
    <path d="M25 10C25 10 30 2 40 5C50 8 35 15 35 15C35 15 28 12 25 10Z" fill="#84CC16" opacity="0.7" />
  </svg>
);

const RoyalCornerFlourish = ({ color, position }: { color: string, position: 'tl' | 'tr' | 'bl' | 'br' }) => {
  const rotationClass = {
    tl: '',
    tr: 'rotate-90',
    bl: '-rotate-90',
    br: 'rotate-180'
  }[position];

  return (
    <svg 
      className={`absolute w-12 h-12 sm:w-16 sm:h-16 pointer-events-none select-none z-10 print:w-14 print:h-14 ${rotationClass}`} 
      style={{
        top: position.startsWith('t') ? '6px' : 'auto',
        bottom: position.startsWith('b') ? '6px' : 'auto',
        left: position.endsWith('l') ? '6px' : 'auto',
        right: position.endsWith('r') ? '6px' : 'auto',
      }}
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="2.5"
    >
      <path d="M 5,5 L 95,5 M 5,5 L 5,95" strokeWidth="4" opacity="0.8" />
      <path d="M 12,12 Q 50,12 50,30 Q 50,50 30,50 Q 12,50 12,12 Z" fill="none" />
      <path d="M 12,12 Q 12,50 30,50 Q 50,50 50,30 Q 50,12 12,12 Z" fill="none" />
      <circle cx="30" cy="30" r="5" fill={color} />
      <path d="M 18,18 Q 30,5 50,18" />
      <path d="M 18,18 Q 5,30 18,50" />
      <circle cx="60" cy="18" r="3" fill={color} />
      <circle cx="18" cy="60" r="3" fill={color} />
    </svg>
  );
};

// HIGH-FIDELITY TEMPLATE MAPPING CONFIGURATION
const getTemplateStyles = (templateId: string, currentBiodata: BiodataData) => {
  const themeColor = currentBiodata.design.themeColor || '#800000';
  const secondaryColor = currentBiodata.design.secondaryColor || '#D4AF37';

  switch (templateId) {
    case 'shree-ganesha': // Red Velvet (Crimson & Gold)
      return {
        containerClass: 'border-[16px] sm:border-[22px]',
        containerStyle: {
          borderColor: themeColor,
          backgroundColor: '#ffffff',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        },
        innerBorderClass: 'border-2 border-dashed p-6 sm:p-10 flex-grow flex flex-col justify-between h-full relative m-1',
        innerBorderStyle: {
          borderColor: secondaryColor + '80', // Soft gold dashed inner border line
        },
        hasMandala: true,
        cornerType: 'none',
        photoFrameClass: 'border-4 border-double shadow-lg p-1 bg-white transform rotate-1 rounded-sm',
        photoFrameStyle: { borderColor: themeColor },
        bodyBg: '#ffffff',
      };

    case 'maharaja-gold': // Abstract Frame (Antique Walnut/Gold frame)
      return {
        containerClass: 'border-[14px] sm:border-[20px]',
        containerStyle: {
          borderColor: '#4B2C04', // Rich antique brown wood
          backgroundColor: '#FFFDF6', // Cream parchment paper look
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        },
        innerBorderClass: 'border-[2.5px] p-6 sm:p-10 flex-grow flex flex-col justify-between h-full relative m-0.5',
        innerBorderStyle: {
          borderColor: secondaryColor, // Gold inner line
        },
        hasMandala: false,
        cornerType: 'victorian',
        photoFrameClass: 'border-[4px] border-solid shadow-xl p-1 bg-white rounded-none',
        photoFrameStyle: { borderColor: '#D4AF37', outline: '2px solid #4B2C04' },
        bodyBg: '#FFFDF6',
      };

    case 'pastel-peach-floral': // Abstract Orange (Soft peach rose corners)
      return {
        containerClass: 'border-2 border-solid',
        containerStyle: {
          borderColor: themeColor + '30',
          backgroundColor: '#FFFCFA', // Extremely soft rose peach white
          boxShadow: '0 20px 40px -10px rgba(210, 125, 110, 0.15)',
        },
        innerBorderClass: 'border-[1px] p-6 sm:p-10 flex-grow flex flex-col justify-between h-full relative m-2',
        innerBorderStyle: {
          borderColor: themeColor + '35',
        },
        hasMandala: false,
        cornerType: 'floral-peach',
        photoFrameClass: 'border-2 border-solid shadow-md p-1 bg-white rounded-2xl transform -rotate-1',
        photoFrameStyle: { borderColor: themeColor },
        bodyBg: '#FFFCFA',
      };

    case 'saffron-marigold': // Abstract Yellow / Saffron Swastik (Warm yellow marigold)
      return {
        containerClass: 'border-4 border-double',
        containerStyle: {
          borderColor: themeColor,
          backgroundColor: '#FFFDF0', // Rich marigold yellow/cream
          boxShadow: '0 25px 50px -12px rgba(230, 92, 0, 0.12)',
        },
        innerBorderClass: 'border-2 border-dotted p-6 sm:p-10 flex-grow flex flex-col justify-between h-full m-1 relative',
        innerBorderStyle: {
          borderColor: secondaryColor,
        },
        hasMandala: true,
        cornerType: 'dots',
        photoFrameClass: 'border-4 border-dotted shadow-md p-1 bg-white rounded-lg',
        photoFrameStyle: { borderColor: themeColor },
        bodyBg: '#FFFDF0',
      };

    case 'peacock-divine': // Abstract Wood / Vintage Peacock (Peacock Teal Baroque Scroll)
      return {
        containerClass: 'border-[14px] sm:border-[20px] border-double',
        containerStyle: {
          borderColor: themeColor, // Deep Peacock Blue
          backgroundColor: '#F5F2EB', // Vintage tan paper texture
          boxShadow: '0 25px 50px -12px rgba(15, 44, 89, 0.18)',
        },
        innerBorderClass: 'border-2 border-solid p-6 sm:p-10 flex-grow flex flex-col justify-between h-full relative m-0.5',
        innerBorderStyle: {
          borderColor: secondaryColor + 'A0', // Teal/Gold double borders
        },
        hasMandala: false,
        cornerType: 'baroque',
        photoFrameClass: 'border-4 border-double shadow-lg p-1 bg-white rounded-sm',
        photoFrameStyle: { borderColor: themeColor },
        bodyBg: '#F5F2EB',
      };

    case 'emerald-majesty': // Emerald Green & Gold
      return {
        containerClass: 'border-[12px] sm:border-[16px]',
        containerStyle: {
          borderColor: themeColor, // Hunter green
          backgroundColor: '#FFFDF8', // Off-white
          boxShadow: '0 25px 50px -12px rgba(9, 121, 105, 0.15)',
        },
        innerBorderClass: 'border-2 border-solid p-6 sm:p-10 flex-grow flex flex-col justify-between h-full relative m-1',
        innerBorderStyle: {
          borderColor: secondaryColor, // Gold border
        },
        hasMandala: false,
        cornerType: 'victorian',
        photoFrameClass: 'border-4 border-solid shadow-md p-1 bg-white rounded-lg',
        photoFrameStyle: { borderColor: secondaryColor },
        bodyBg: '#FFFDF8',
      };

    default: // Modern / Minimal / fallback
      return {
        containerClass: 'border-4 border-double',
        containerStyle: {
          borderColor: themeColor,
          backgroundColor: '#FFFDF9',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
        },
        innerBorderClass: 'p-6 sm:p-10 flex-grow flex flex-col justify-between h-full relative',
        innerBorderStyle: {},
        hasMandala: false,
        cornerType: currentBiodata.design.borderStyle === 'royal' ? 'royal-ornament' : 'none',
        photoFrameClass: 'border-2 border-solid shadow-sm p-1 bg-white rounded-xl',
        photoFrameStyle: { borderColor: themeColor },
        bodyBg: '#FFFDF9',
      };
  }
};

interface PreviewViewProps {
  setView: (view: ViewType) => void;
  currentBiodata: BiodataData;
  language: LanguageType;
  isSharedOnlyMode?: boolean;
  onImportShared?: () => void;
  onExitShared?: () => void;
  triggerPayment?: (onSuccess: () => void) => void;
  isPaymentRequired?: boolean;
}

export const PreviewView: React.FC<PreviewViewProps> = ({ 
  setView, 
  currentBiodata, 
  language,
  isSharedOnlyMode = false,
  onImportShared,
  onExitShared,
  triggerPayment,
  isPaymentRequired = false
}) => {
  const [copied, setCopied] = useState(false);
  const printAreaRef = useRef<HTMLDivElement>(null);

  const getProxiedImageUrl = (url: string) => {
    if (!url) return '';
    if (url.startsWith('http')) {
      return `/api/proxy-image?url=${encodeURIComponent(url)}`;
    }
    return url;
  };

  // QR share states
  const [shareId, setShareId] = useState<string | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [printableQrCodeUrl, setPrintableQrCodeUrl] = useState<string>('');
  const [showQrModal, setShowQrModal] = useState<boolean>(false);
  const [showPrintGuideModal, setShowPrintGuideModal] = useState<boolean>(false);
  const [includeQrInPrint, setIncludeQrInPrint] = useState<boolean>(true);
  const [copiedShareLink, setCopiedShareLink] = useState<boolean>(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);

  const isMatrimonial = currentBiodata.type === 'matrimonial';
  const matchedTemplate = templates.find((t) => t.id === currentBiodata.templateId);
  const t = translations[language];
  const tStyles = getTemplateStyles(currentBiodata.templateId || '', currentBiodata);

  const getDirectDownloadText = () => {
    switch (language) {
      case 'hi': return 'डायरेक्ट PDF डाउनलोड (A4)';
      case 'mr': return 'थेट पीडीएफ डाउनलोड (A4)';
      case 'gu': return 'ડાયરેક્ટ PDF ડાઉનલોડ (A4)';
      case 'te': return 'డైరెక్ట్ PDF డౌన్‌లోడ్ (A4)';
      case 'bn': return 'সরাসরি PDF ডাউনলোড (A4)';
      default: return 'Direct PDF Download (A4)';
    }
  };

  const getPrintWithGuideText = () => {
    switch (language) {
      case 'hi': return 'प्रिंट / सेटिंग्स गाइड (A4)';
      case 'mr': return 'प्रिंट / सेटिंग्स गाइड (A4)';
      case 'gu': return 'પ્રિન્ટ / સેટિંગ્સ ગાઇડ (A4)';
      case 'te': return 'ప్రింట్ / సెట్టింగులు గైడ్ (A4)';
      case 'bn': return 'প্রিন্ট / সেটিংস গাইড (A4)';
      default: return 'Print / Options Guide (A4)';
    }
  };

  // Dynamic field renderer for customized fields
  const renderSectionFields = (
    sectionKey: string,
    fieldsDef: Array<{ key: string; label: string; value: string; isBold?: boolean; isMatrimonialOnly?: boolean; hideIfEmpty?: boolean }>
  ) => {
    const defaultOrder = fieldsDef.map(f => f.key);
    const order = currentBiodata.fieldOrder?.[sectionKey] || defaultOrder;
    
    // Sort defs according to order
    const sortedDefs = [...fieldsDef].sort((a, b) => {
      const indexA = order.indexOf(a.key);
      const indexB = order.indexOf(b.key);
      const valA = indexA === -1 ? 999 : indexA;
      const valB = indexB === -1 ? 999 : indexB;
      return valA - valB;
    });

    return sortedDefs
      .filter(f => {
        // Check exclusion
        if (currentBiodata.excludedFields?.includes(f.key)) return false;
        // Check matrimonial only
        if (f.isMatrimonialOnly && !isMatrimonial) return false;
        // Check empty
        if (f.hideIfEmpty && (!f.value || f.value === '—' || f.value === '' || f.value === '0')) return false;
        return true;
      })
      .map(f => {
        const customLabel = currentBiodata.customLabels?.[f.key] || f.label;
        return (
          <React.Fragment key={f.key}>
            <div className="col-span-4 text-gray-500 font-semibold">{customLabel}</div>
            <div className={`col-span-8 text-slate-800 ${f.isBold ? 'font-bold text-slate-900' : 'font-medium'}`}>
              {f.value}
            </div>
          </React.Fragment>
        );
      });
  };

  const personalFieldsDef = [
    { key: 'fullName', label: t.fullName || 'Full Name', value: currentBiodata.personal.fullName || '—', isBold: true },
    { key: 'dob', label: t.dob || 'Date of Birth', value: currentBiodata.personal.dob ? new Date(currentBiodata.personal.dob).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—' },
    { key: 'tob', label: t.tob || 'Time of Birth', value: currentBiodata.personal.tob || '—', isMatrimonialOnly: true },
    { key: 'pob', label: t.pob || 'Place of Birth', value: currentBiodata.personal.pob || '—', isMatrimonialOnly: true },
    { key: 'height', label: t.height || 'Height', value: currentBiodata.personal.height || '—', isMatrimonialOnly: true },
    { key: 'weight', label: t.weight || 'Weight', value: currentBiodata.personal.weight || '—', isMatrimonialOnly: true },
    { key: 'complexion', label: t.complexion || 'Complexion', value: currentBiodata.personal.complexion || '—', isMatrimonialOnly: true },
    { key: 'bloodGroup', label: t.bloodGroup || 'Blood Group', value: currentBiodata.personal.bloodGroup || '—', isMatrimonialOnly: true },
    { key: 'motherTongue', label: t.motherTongue || 'Mother Tongue', value: currentBiodata.personal.motherTongue || '—' },
    { key: 'languages', label: t.languagesSpoken || 'Languages Spoken', value: (currentBiodata.personal.languages || []).join(', ') || '—' },
    { key: 'hobbies', label: t.hobbiesInterests || 'Hobbies', value: (currentBiodata.personal.hobbies || []).join(', ') || '—', hideIfEmpty: true }
  ];

  const astroFieldsDef = [
    { key: 'rashi', label: t.rashi || 'Rashi (Zodiac Sign)', value: currentBiodata.astro?.rashi || '—' },
    { key: 'nakshatra', label: t.nakshatra || 'Nakshatra', value: currentBiodata.astro?.nakshatra || '—' },
    { key: 'charan', label: 'Charan', value: currentBiodata.astro?.charan || '—' },
    { key: 'gotra', label: t.gotra || 'Gotra', value: currentBiodata.astro?.gotra || '—' },
    { key: 'gan', label: 'Gan', value: currentBiodata.astro?.gan || '—' },
    { key: 'nadi', label: 'Nadi', value: currentBiodata.astro?.nadi || '—' },
    { key: 'devak', label: 'Devak', value: currentBiodata.astro?.devak || '—' },
    { key: 'manglik', label: t.manglikStatus || 'Manglik Status', value: currentBiodata.astro?.manglik === 'no' ? t.manglikNo : currentBiodata.astro?.manglik === 'yes' ? t.manglikYes : currentBiodata.astro?.manglik === 'anshik' ? t.manglikAnshik : currentBiodata.astro?.manglik || '—' }
  ];

  const careerFieldsDef = [
    { key: 'qualification', label: t.qualification || 'Highest Qualification', value: currentBiodata.educationAndCareer.qualification || '—', isBold: true },
    { key: 'specialization', label: t.specialization || 'Specialization', value: currentBiodata.educationAndCareer.specialization || '—' },
    { key: 'college', label: t.collegeUniversity || 'College / University', value: currentBiodata.educationAndCareer.college || '—' },
    { key: 'occupation', label: t.occupation || 'Occupation', value: currentBiodata.educationAndCareer.occupation || '—', isBold: true },
    { key: 'companyName', label: t.companyEmployer || 'Company Name', value: currentBiodata.educationAndCareer.companyName || '—' },
    { key: 'annualIncome', label: t.annualIncome || 'Annual Income', value: currentBiodata.educationAndCareer.annualIncome || '—', isMatrimonialOnly: true }
  ];

  const familyFieldsDef = [
    { key: 'fathersName', label: t.fathersName || "Father's Name", value: currentBiodata.family?.fathersName || '—', isBold: true },
    { key: 'fathersOccupation', label: "Father's Occupation", value: currentBiodata.family?.fathersOccupation || '—' },
    { key: 'mothersName', label: t.mothersName || "Mother's Name", value: currentBiodata.family?.mothersName || '—', isBold: true },
    { key: 'mothersOccupation', label: "Mother's Occupation", value: currentBiodata.family?.mothersOccupation || '—' },
    { key: 'brothersCount', label: "Brothers Count", value: String(currentBiodata.family?.brothersCount || 0) },
    { key: 'brothersDetails', label: "Brother Details", value: currentBiodata.family?.brothersDetails || '—', hideIfEmpty: true },
    { key: 'sistersCount', label: "Sisters Count", value: String(currentBiodata.family?.sistersCount || 0) },
    { key: 'sistersDetails', label: "Sister Details", value: currentBiodata.family?.sistersDetails || '—', hideIfEmpty: true },
    { key: 'familyType', label: t.familyType || "Family Type", value: currentBiodata.family?.familyType || '—' },
    { key: 'familyValues', label: t.familyValues || "Family Values", value: currentBiodata.family?.familyValues || '—' },
    { key: 'familyNativePlace', label: t.nativePlace || "Family Native Place", value: currentBiodata.family?.familyNativePlace || '—' },
    { key: 'familyWealthStatus', label: t.familyWealth || "Family Status", value: currentBiodata.family?.familyWealthStatus || '—' }
  ];

  const contactFieldsDef = [
    { key: 'phone', label: t.mobilePhone || 'Mobile Phone', value: currentBiodata.contact.phone || '—', isBold: true },
    { key: 'altPhone', label: t.altContactNo || 'Alt Contact No', value: currentBiodata.contact.altPhone || '—', hideIfEmpty: true },
    { key: 'email', label: t.emailAddress || 'Email Address', value: currentBiodata.contact.email || '—', hideIfEmpty: true },
    { key: 'address', label: t.fullPostalAddress || 'Postal Address', value: currentBiodata.contact.address || '—' },
    { key: 'contactPerson', label: "Contact Person", value: currentBiodata.contact.contactPerson || '—', hideIfEmpty: true },
    { key: 'relationship', label: "Relationship", value: currentBiodata.contact.relationship || '—', hideIfEmpty: true }
  ];

  // Automatically register and generate QR code for the current biodata profile on mount
  useEffect(() => {
    let active = true;
    const generateAllQrs = async () => {
      try {
        const response = await fetch('/api/share-biodata', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(currentBiodata),
        });
        const data = await response.json();
        if (!active) return;

        let finalShareLink = '';
        if (data.success && data.shareId) {
          setShareId(data.shareId);
          finalShareLink = `${window.location.origin}/?shareId=${data.shareId}`;
        } else {
          // Fallback to client-side compressed base64
          const compressed = btoa(unescape(encodeURIComponent(JSON.stringify(currentBiodata))));
          finalShareLink = `${window.location.origin}/?shareId=fallback&data=${compressed}`;
        }

        // 1. Generate high-contrast colored QR code for sharing modal
        const colorQr = await QRCode.toDataURL(finalShareLink, {
          width: 350,
          margin: 1,
          color: {
            dark: currentBiodata.design.themeColor || '#e11d48',
            light: '#ffffff'
          }
        });

        // 2. Generate clean, high-density black-and-white QR code for printable card footer
        const printQr = await QRCode.toDataURL(finalShareLink, {
          width: 150,
          margin: 1,
          color: {
            dark: '#1e293b', // Deep Slate
            light: '#ffffff'
          }
        });

        if (active) {
          setQrCodeUrl(colorQr);
          setPrintableQrCodeUrl(printQr);
        }
      } catch (err) {
        console.error('Error auto-generating QR codes:', err);
        // Fallback generation directly client-side
        try {
          const compressed = btoa(unescape(encodeURIComponent(JSON.stringify(currentBiodata))));
          const fallbackLink = `${window.location.origin}/?shareId=fallback&data=${compressed}`;
          const colorQr = await QRCode.toDataURL(fallbackLink, {
            width: 350,
            margin: 1,
            color: {
              dark: currentBiodata.design.themeColor || '#e11d48',
              light: '#ffffff'
            }
          });
          const printQr = await QRCode.toDataURL(fallbackLink, {
            width: 150,
            margin: 1,
            color: {
              dark: '#1e293b',
              light: '#ffffff'
            }
          });
          if (active) {
            setQrCodeUrl(colorQr);
            setPrintableQrCodeUrl(printQr);
          }
        } catch (fallbackErr) {
          console.error('Total QR generation failure:', fallbackErr);
        }
      }
    };

    generateAllQrs();
    return () => {
      active = false;
    };
  }, [currentBiodata]);

  // Trigger high-fidelity client-side PDF download using html2canvas and jsPDF
  const handleDownloadPdf = async () => {
    const action = async () => {
      const element = document.getElementById('printable-biodata-area');
      if (!element) return;

      setIsDownloadingPdf(true);
      try {
        // Dynamic scale adjustment to prevent memory limit crashes on mobile devices
        const elementHeight = element.scrollHeight;
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        const scale = isMobile ? (elementHeight > 1500 ? 1.5 : 1.8) : 2.0;

        // Backup original styles to prevent mobile responsive wrapping during capture
        const originalWidth = element.style.width;
        const originalMaxWidth = element.style.maxWidth;
        const originalMinHeight = element.style.minHeight;
        const originalMaxHeight = element.style.maxHeight;
        const originalHeight = element.style.height;

        // Force exactly 794px width and 1123px height (perfect 1:1.414 A4 aspect ratio at 96 DPI)
        element.style.width = '794px';
        element.style.maxWidth = '794px';
        element.style.minHeight = '1123px';
        element.style.maxHeight = '1123px';
        element.style.height = '1123px';

        // High resolution configuration for crisp vector & image elements
        const options = {
          scale: scale,
          useCORS: true,
          allowTaint: false, // Must be false to allow canvas toDataURL export without security errors
          logging: false,
          backgroundColor: tStyles.bodyBg || '#FFFDF9',
          windowWidth: 794,
        };

        const canvas = await html2canvas(element, options);

        // Restore original styles immediately
        element.style.width = originalWidth;
        element.style.maxWidth = originalMaxWidth;
        element.style.minHeight = originalMinHeight;
        element.style.maxHeight = originalMaxHeight;
        element.style.height = originalHeight;

        const imgData = canvas.toDataURL('image/png', 1.0);

        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4',
        });

        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        let heightLeft = imgHeight;
        let position = 0;

        // Draw first page
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
        heightLeft -= pageHeight;

        // Add additional pages if needed
        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
          heightLeft -= pageHeight;
        }

        const rawName = currentBiodata.personal.fullName || 'Biodata';
        const fileName = `${rawName.trim().replace(/\s+/g, '_')}_Biodata.pdf`;
        pdf.save(fileName);
      } catch (err) {
        console.error('Error generating clean PDF, falling back to print:', err);
        window.print();
      } finally {
        setIsDownloadingPdf(false);
      }
    };

    if (triggerPayment) {
      triggerPayment(action);
    } else {
      await action();
    }
  };

  // Trigger vector browser printing cleanly
  const handlePrint = () => {
    if (triggerPayment) {
      triggerPayment(() => {
        window.print();
      });
    } else {
      window.print();
    }
  };

  // Create formatted WhatsApp shareable message
  const handleShareWhatsApp = () => {
    const action = () => {
      let text = `*${t.matrimonialBiodata} OF ${currentBiodata.personal.fullName.toUpperCase()}*\n\n`;
      text += `*${t.personalDetails}:*\n`;
      text += `• ${t.fullName}: ${currentBiodata.personal.fullName || '—'}\n`;
      text += `• ${t.dob}: ${currentBiodata.personal.dob ? new Date(currentBiodata.personal.dob).toLocaleDateString() : '—'}\n`;
      if (isMatrimonial) {
        text += `• ${t.tob}: ${currentBiodata.personal.tob || '—'}\n`;
        text += `• ${t.pob}: ${currentBiodata.personal.pob || '—'}\n`;
        text += `• ${t.height}: ${currentBiodata.personal.height || '—'}\n`;
      }
      text += `• ${t.motherTongue}: ${currentBiodata.personal.motherTongue || '—'}\n\n`;

      if (isMatrimonial && currentBiodata.astro) {
        text += `*${t.astroHoroscopeDetails}:*\n`;
        text += `• ${t.rashi}: ${currentBiodata.astro.rashi || '—'}\n`;
        text += `• ${t.nakshatra}: ${currentBiodata.astro.nakshatra || '—'}\n`;
        text += `• ${t.gotra}: ${currentBiodata.astro.gotra || '—'}\n`;
        text += `• ${t.manglikStatus}: ${currentBiodata.astro.manglik || '—'}\n\n`;
      }

      text += `*${t.educationProfessionalBackground}:*\n`;
      text += `• ${t.qualification}: ${currentBiodata.educationAndCareer.qualification || '—'}\n`;
      text += `• ${t.occupation}: ${currentBiodata.educationAndCareer.occupation || '—'}\n`;
      if (currentBiodata.educationAndCareer.companyName) {
        text += `• ${t.companyEmployer}: ${currentBiodata.educationAndCareer.companyName}\n`;
      }
      if (isMatrimonial && currentBiodata.educationAndCareer.annualIncome) {
        text += `• ${t.annualIncome}: ${currentBiodata.educationAndCareer.annualIncome}\n`;
      }
      text += `\n`;

      if (isMatrimonial && currentBiodata.family) {
        text += `*${t.familyDetails}:*\n`;
        text += `• ${t.fathersName}: ${currentBiodata.family.fathersName || '—'}\n`;
        if (currentBiodata.family.fathersOccupation) {
          text += `• Father's Occ: ${currentBiodata.family.fathersOccupation}\n`;
        }
        text += `• ${t.siblingDetails}: ${currentBiodata.family.brothersDetails || 'None'}\n`;
        text += `• ${t.nativePlace}: ${currentBiodata.family.familyNativePlace || '—'}\n\n`;
      }

      text += `*${t.contactInformation}:*\n`;
      text += `• ${t.mobilePhone}: ${currentBiodata.contact.phone || '—'}\n`;
      if (currentBiodata.contact.email) {
        text += `• ${t.emailAddress}: ${currentBiodata.contact.email}\n`;
      }
      text += `• Address: ${currentBiodata.contact.address || '—'}\n\n`;

      text += `Created via *${t.appName}*`;

      const encoded = encodeURIComponent(text);
      window.open(`https://wa.me/?text=${encoded}`, '_blank');
    };

    if (triggerPayment) {
      triggerPayment(action);
    } else {
      action();
    }
  };

  // Copy plain text formatted structure to clipboard
  const handleCopyText = () => {
    const action = () => {
      let text = `=== ${isMatrimonial ? t.matrimonialBiodata : t.curriculumVitae} OF ${currentBiodata.personal.fullName.toUpperCase()} ===\n\n`;
      text += `--- ${t.personalDetails} ---\n`;
      text += `${t.fullName}: ${currentBiodata.personal.fullName || '—'}\n`;
      text += `${t.dob}: ${currentBiodata.personal.dob ? new Date(currentBiodata.personal.dob).toLocaleDateString() : '—'}\n`;
      if (isMatrimonial) {
        text += `${t.tob}: ${currentBiodata.personal.tob || '—'}\n`;
        text += `${t.pob}: ${currentBiodata.personal.pob || '—'}\n`;
        text += `${t.height}: ${currentBiodata.personal.height || '—'}\n`;
        text += `${t.complexion}: ${currentBiodata.personal.complexion || '—'}\n`;
        text += `${t.bloodGroup}: ${currentBiodata.personal.bloodGroup || '—'}\n`;
      }
      text += `${t.motherTongue}: ${currentBiodata.personal.motherTongue || '—'}\n`;
      text += `${t.languagesSpoken}: ${(currentBiodata.personal.languages || []).join(', ') || '—'}\n`;
      text += `${t.hobbiesInterests}: ${(currentBiodata.personal.hobbies || []).join(', ') || '—'}\n\n`;

      if (isMatrimonial && currentBiodata.astro) {
        text += `--- ${t.astroHoroscopeDetails} ---\n`;
        text += `${t.rashi}: ${currentBiodata.astro.rashi || '—'}\n`;
        text += `${t.nakshatra}: ${currentBiodata.astro.nakshatra || '—'}\n`;
        text += `${t.gotra}: ${currentBiodata.astro.gotra || '—'}\n`;
        text += `${t.ganNadi}: ${currentBiodata.astro.gan || '—'} / ${currentBiodata.astro.nadi || '—'}\n`;
        text += `${t.manglikStatus}: ${currentBiodata.astro.manglik || '—'}\n\n`;
      }

      text += `--- ${t.educationProfessionalBackground} ---\n`;
      text += `${t.qualification}: ${currentBiodata.educationAndCareer.qualification || '—'}\n`;
      text += `${t.specialization}: ${currentBiodata.educationAndCareer.specialization || '—'}\n`;
      text += `${t.collegeUniversity}: ${currentBiodata.educationAndCareer.college || '—'}\n`;
      text += `${t.occupation}: ${currentBiodata.educationAndCareer.occupation || '—'}\n`;
      text += `${t.companyEmployer}: ${currentBiodata.educationAndCareer.companyName || '—'}\n`;
      if (isMatrimonial) {
        text += `${t.annualIncome}: ${currentBiodata.educationAndCareer.annualIncome || '—'}\n\n`;
      } else {
        text += `\n`;
      }

      if (isMatrimonial && currentBiodata.family) {
        text += `--- ${t.familyDetails} ---\n`;
        text += `${t.fathersName}: ${currentBiodata.family.fathersName || '—'}\n`;
        text += `Father's Occupation: ${currentBiodata.family.fathersOccupation || '—'}\n`;
        text += `${t.mothersName}: ${currentBiodata.family.mothersName || '—'}\n`;
        text += `Mother's Occupation: ${currentBiodata.family.mothersOccupation || '—'}\n`;
        text += `${t.sistersBrothers}: Sisters ${currentBiodata.family.sistersCount || 0} / Brothers ${currentBiodata.family.brothersCount || 0}\n`;
        text += `${t.siblingDetails}: ${currentBiodata.family.brothersDetails || '—'}\n`;
        text += `${t.nativePlace}: ${currentBiodata.family.familyNativePlace || '—'}\n`;
        text += `${t.familyTypeValues}: ${currentBiodata.family.familyType || '—'} / ${currentBiodata.family.familyValues || '—'}\n`;
        text += `${t.familyWealthStatus}: ${currentBiodata.family.familyWealthStatus || '—'}\n\n`;
      }

      text += `--- ${t.contactInformation} ---\n`;
      text += `${t.mobilePhone}: ${currentBiodata.contact.phone || '—'}\n`;
      text += `${t.altContactNo}: ${currentBiodata.contact.altPhone || '—'}\n`;
      text += `${t.emailAddress}: ${currentBiodata.contact.email || '—'}\n`;
      text += `${t.fullPostalAddress}: ${currentBiodata.contact.address || '—'}\n\n`;

      if (isMatrimonial && currentBiodata.expectations) {
        text += `--- ${t.partnerExpectationsAboutMe} ---\n`;
        text += `Partner Qualification: ${currentBiodata.expectations.partnerQualifications || '—'}\n`;
        text += `Partner Occupation: ${currentBiodata.expectations.partnerOccupation || '—'}\n`;
        text += `Expectations Text: ${currentBiodata.expectations.partnerExpectationsText || '—'}\n\n`;
      } else if (currentBiodata.resume) {
        text += `--- ${t.careerSummaryObjective} ---\n`;
        text += `${currentBiodata.resume.objective || '—'}\n\n`;
      }

      text += `Created with ${t.appName}.`;

      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    if (triggerPayment) {
      triggerPayment(action);
    } else {
      action();
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Shared Digital Profile Top Banner */}
      {isSharedOnlyMode && (
        <div className="bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-amber-500/10 border border-amber-200/50 p-4 rounded-3xl flex flex-col sm:flex-row justify-between items-center gap-4 max-w-4xl mx-auto print:hidden text-left shadow-sm animate-fade-in">
          <div className="flex items-center space-x-3">
            <Sparkles className="h-5 w-5 text-amber-600 shrink-0" />
            <div>
              <h4 className="font-bold text-slate-800 text-xs sm:text-sm">Viewing Shared Digital Biodata</h4>
              <p className="text-gray-500 text-xs leading-relaxed">
                You are viewing the digital live profile of <strong>{currentBiodata.personal.fullName || 'User'}</strong>. Save it to your own profiles to customize or edit it.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={onImportShared}
              className="px-4 py-2 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white font-bold text-xs rounded-xl hover:shadow-md cursor-pointer transition-all"
            >
              Save & Edit This Profile
            </button>
            <button
              onClick={onExitShared}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer transition-all"
            >
              Create My Own
            </button>
          </div>
        </div>
      )}

      {/* Top action header (Hidden on Print!) */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm print:hidden">
        <div className="flex items-center space-x-3 w-full sm:w-auto text-left">
          {isSharedOnlyMode ? (
            <button
              onClick={onExitShared}
              className="flex items-center space-x-1 px-3 py-2 hover:bg-rose-50 text-slate-600 hover:text-rose-600 rounded-xl transition-colors cursor-pointer text-sm font-semibold"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Close Shared Profile</span>
            </button>
          ) : (
            <button
              onClick={() => setView('edit')}
              className="flex items-center space-x-1 px-3 py-2 hover:bg-rose-50 text-slate-600 hover:text-rose-600 rounded-xl transition-colors cursor-pointer text-sm font-semibold"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{t.backToEditor}</span>
            </button>
          )}
          <div className="h-4 w-px bg-gray-200 hidden sm:block"></div>
          <p className="text-gray-400 text-xs hidden sm:block">
            Template: <span className="font-semibold text-slate-700">{matchedTemplate?.name || 'Standard'}</span>
          </p>
        </div>

        {/* Action items */}
        <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={handleCopyText}
            className="flex items-center space-x-1.5 px-3 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl font-bold text-xs cursor-pointer transition-all border border-slate-100"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" />
                <span className="text-emerald-600">{t.copiedText}</span>
              </>
            ) : (
              <>
                <Clipboard className="h-4 w-4" />
                <span>{t.copyPlainText}</span>
              </>
            )}
          </button>

          <button
            onClick={handleShareWhatsApp}
            className="flex items-center space-x-1.5 px-3.5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-xs cursor-pointer transition-all shadow-sm shadow-emerald-100"
          >
            <Share2 className="h-4 w-4" />
            <span>{t.whatsappShare}</span>
          </button>

          <button
            onClick={() => {
              if (triggerPayment) {
                triggerPayment(() => {
                  setShowQrModal(true);
                });
              } else {
                setShowQrModal(true);
              }
            }}
            className="flex items-center space-x-1.5 px-3 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl font-bold text-xs cursor-pointer transition-all border border-rose-100 shadow-sm"
          >
            <QrCode className="h-4 w-4 text-rose-600" />
            <span>Digital QR Code</span>
          </button>

          <button
            onClick={handleDownloadPdf}
            disabled={isDownloadingPdf}
            className={`flex items-center space-x-1.5 px-4.5 py-2.5 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white rounded-xl font-bold text-xs sm:text-sm cursor-pointer transition-all shadow-md shadow-rose-100 ${isDownloadingPdf ? 'opacity-75 cursor-not-allowed' : ''}`}
          >
            {isDownloadingPdf ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Downloading PDF...</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>{getDirectDownloadText()}</span>
              </>
            )}
          </button>

          <button
            onClick={() => setShowPrintGuideModal(true)}
            className="flex items-center space-x-1.5 px-3 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl font-bold text-xs sm:text-sm cursor-pointer transition-all shadow-sm"
          >
            <Printer className="h-4.5 w-4.5 text-rose-600" />
            <span>{getPrintWithGuideText()}</span>
          </button>
        </div>
      </div>

      {/* Directives banner for downloading (Hidden on Print!) */}
      <div className="bg-rose-50 border border-rose-100 p-4 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 max-w-4xl mx-auto print:hidden text-left shadow-sm">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-rose-900 text-xs sm:text-sm">{t.proTipsTitle}</h4>
            <p className="text-gray-500 text-xs leading-relaxed">
              {t.proTipsText}
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowPrintGuideModal(true)}
          className="shrink-0 w-full md:w-auto px-4 py-2 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white rounded-xl text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center space-x-1.5"
        >
          <QrCode className="h-3.5 w-3.5" />
          <span>{language === 'en' ? 'Show Guide (ऑप्शंस देखें)' : 'गाइड देखें (ऑप्शंस कहाँ हैं)'}</span>
        </button>
      </div>

      {/* QR Code Embedding Option (Hidden on Print!) */}
      <div className="max-w-4xl mx-auto flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl print:hidden text-left shadow-sm">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-rose-50 text-rose-600 rounded-xl">
            <QrCode className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xs sm:text-sm font-bold text-slate-800 block">Embed Digital QR Code in Card Footer</span>
            <span className="text-[10px] sm:text-xs text-gray-400 block leading-tight">Enables recipients to scan and instantly view your dynamic profile digitally.</span>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer select-none">
          <input 
            type="checkbox" 
            checked={includeQrInPrint} 
            onChange={(e) => setIncludeQrInPrint(e.target.checked)} 
            className="sr-only peer"
          />
          <div className="w-10 h-5.5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4.5 after:w-4.5 after:transition-all peer-checked:bg-rose-600"></div>
        </label>
      </div>

      {/* THE LIVE GRAPHICAL CARD VIEWPORT FOR PRINT AND GRAPHICS */}
      {/* Centered for beautiful desktop viewing, and expands full-page on browser Print */}
      <div className="flex justify-center py-6 px-2 bg-slate-50 rounded-3xl border border-gray-100 print:bg-white print:border-none print:shadow-none print:p-0 print:m-0 max-w-4xl mx-auto">
        <div 
          ref={printAreaRef}
          id="printable-biodata-area"
          className={`w-full max-w-[794px] min-h-[1123px] select-text relative flex flex-col justify-between print:shadow-none print:p-10 print:m-0 print:rounded-none print:max-w-none print:w-full print:min-h-0 overflow-hidden ${tStyles.containerClass} ${currentBiodata.design.fontFamily}`}
          style={tStyles.containerStyle}
        >
          {/* Inner dotted/dashed/solid border layer if specified */}
          <div 
            className={tStyles.innerBorderClass}
            style={tStyles.innerBorderStyle}
          >
            {/* Background Mandala Watermark if enabled */}
            {tStyles.hasMandala && (
              <MandalaWatermark color={currentBiodata.design.themeColor} />
            )}

            {/* Corner Ornaments */}
            {tStyles.cornerType === 'victorian' && (
              <>
                <RoyalCornerFlourish color={currentBiodata.design.secondaryColor || '#D4AF37'} position="tl" />
                <RoyalCornerFlourish color={currentBiodata.design.secondaryColor || '#D4AF37'} position="tr" />
                <RoyalCornerFlourish color={currentBiodata.design.secondaryColor || '#D4AF37'} position="bl" />
                <RoyalCornerFlourish color={currentBiodata.design.secondaryColor || '#D4AF37'} position="br" />
              </>
            )}

            {tStyles.cornerType === 'floral-peach' && (
              <>
                <PeachFloralCornerLeft />
                <PeachFloralCornerRight />
              </>
            )}

            {tStyles.cornerType === 'baroque' && (
              <>
                <RoyalCornerFlourish color={currentBiodata.design.themeColor} position="tl" />
                <RoyalCornerFlourish color={currentBiodata.design.themeColor} position="tr" />
                <RoyalCornerFlourish color={currentBiodata.design.themeColor} position="bl" />
                <RoyalCornerFlourish color={currentBiodata.design.themeColor} position="br" />
              </>
            )}

            {tStyles.cornerType === 'dots' && (
              <>
                <span className="absolute top-4 left-4 text-xl font-bold select-none" style={{ color: currentBiodata.design.themeColor }}>✦</span>
                <span className="absolute top-4 right-4 text-xl font-bold select-none" style={{ color: currentBiodata.design.themeColor }}>✦</span>
                <span className="absolute bottom-4 left-4 text-xl font-bold select-none" style={{ color: currentBiodata.design.themeColor }}>✦</span>
                <span className="absolute bottom-4 right-4 text-xl font-bold select-none" style={{ color: currentBiodata.design.themeColor }}>✦</span>
              </>
            )}

            {tStyles.cornerType === 'royal-ornament' && (
              <>
                <span className="absolute top-4 left-4 text-2xl print:text-xl font-bold select-none" style={{ color: currentBiodata.design.themeColor }}>❈</span>
                <span className="absolute top-4 right-4 text-2xl print:text-xl font-bold select-none" style={{ color: currentBiodata.design.themeColor }}>❈</span>
                <span className="absolute bottom-4 left-4 text-2xl print:text-xl font-bold select-none" style={{ color: currentBiodata.design.themeColor }}>❈</span>
                <span className="absolute bottom-4 right-4 text-2xl print:text-xl font-bold select-none" style={{ color: currentBiodata.design.themeColor }}>❈</span>
              </>
            )}

            {/* Central content container */}
            <div className="space-y-8 flex-grow z-10">
              
              {/* 1. Header (Auspicious Symbols) */}
              {isMatrimonial && (
                <div className="flex flex-col items-center space-y-2 mb-4">
                  <RenderSymbol symbol={currentBiodata.design.headerSymbol} color={currentBiodata.design.themeColor} size={56} />
                  {currentBiodata.design.headerText && (
                    <span className="text-sm sm:text-base font-bold tracking-widest uppercase print:text-sm" style={{ color: currentBiodata.design.themeColor }}>
                      {currentBiodata.design.headerText}
                    </span>
                  )}
                </div>
              )}

              {/* Title */}
              <div className="text-center pb-4 border-b-2" style={{ borderColor: currentBiodata.design.themeColor + '40' }}>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-wider uppercase print:text-xl" style={{ color: currentBiodata.design.themeColor }}>
                  {isMatrimonial ? t.matrimonialBiodata : t.curriculumVitae}
                </h1>
              </div>

              {/* Fields split groups */}
              <div className="space-y-8 text-slate-800 text-sm sm:text-base text-left">
                
                {/* SECTION A: PERSONAL INFO */}
                {(!currentBiodata.excludedFields?.includes('fullName') || 
                  !currentBiodata.excludedFields?.includes('dob') || 
                  !currentBiodata.excludedFields?.includes('tob') || 
                  !currentBiodata.excludedFields?.includes('pob') || 
                  !currentBiodata.excludedFields?.includes('height') || 
                  !currentBiodata.excludedFields?.includes('weight') || 
                  !currentBiodata.excludedFields?.includes('complexion') || 
                  !currentBiodata.excludedFields?.includes('bloodGroup') || 
                  !currentBiodata.excludedFields?.includes('motherTongue') || 
                  !currentBiodata.excludedFields?.includes('languages') || 
                  !currentBiodata.excludedFields?.includes('hobbies')) && (
                  <div className="space-y-3">
                    <h3 className="font-bold border-b-2 pb-1 text-xs sm:text-sm uppercase tracking-wider flex items-center space-x-2" style={{ color: currentBiodata.design.themeColor, borderColor: currentBiodata.design.themeColor + '30' }}>
                      <User className="h-4 w-4 shrink-0" />
                      <span>{currentBiodata.customLabels?.personalDetails || t.personalDetails}</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      <div className={currentBiodata.design.photoUrl ? "md:col-span-8 w-full" : "md:col-span-12 w-full"}>
                        <div className="grid grid-cols-12 gap-y-2.5 gap-x-4 text-xs sm:text-sm leading-relaxed">
                          {renderSectionFields('personal', personalFieldsDef)}
                        </div>
                      </div>

                      {currentBiodata.design.photoUrl && (
                        <div className="md:col-span-4 flex justify-center md:justify-end items-start mt-4 md:mt-0 print:mt-0">
                          <div className={tStyles.photoFrameClass} style={tStyles.photoFrameStyle}>
                            <img 
                              src={getProxiedImageUrl(currentBiodata.design.photoUrl)} 
                              alt="Candidate Portrait" 
                              className="w-28 h-28 sm:w-36 sm:h-36 object-cover rounded-md print:w-32 print:h-32"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* SECTION B: ASTRO DETAILS (MATRIMONIAL ONLY) */}
                {isMatrimonial && currentBiodata.astro && (
                  <div className="space-y-3">
                    <h3 className="font-bold border-b-2 pb-1 text-xs sm:text-sm uppercase tracking-wider flex items-center space-x-2" style={{ color: currentBiodata.design.themeColor, borderColor: currentBiodata.design.themeColor + '30' }}>
                      <Star className="h-4 w-4 shrink-0" />
                      <span>{currentBiodata.customLabels?.astroDetails || t.astroHoroscopeDetails}</span>
                    </h3>

                    <div className="grid grid-cols-12 gap-y-2.5 gap-x-4 text-xs sm:text-sm leading-relaxed">
                      {renderSectionFields('astro', astroFieldsDef)}
                    </div>
                  </div>
                )}

                {/* SECTION C: EDUCATION & PROFESSION */}
                <div className="space-y-3">
                  <h3 className="font-bold border-b-2 pb-1 text-xs sm:text-sm uppercase tracking-wider flex items-center space-x-2" style={{ color: currentBiodata.design.themeColor, borderColor: currentBiodata.design.themeColor + '30' }}>
                    <Briefcase className="h-4 w-4 shrink-0" />
                    <span>{currentBiodata.customLabels?.educationCareer || t.educationProfessionalBackground}</span>
                  </h3>

                  <div className="grid grid-cols-12 gap-y-2.5 gap-x-4 text-xs sm:text-sm leading-relaxed">
                    {renderSectionFields('career', careerFieldsDef)}
                  </div>
                </div>

                {/* SECTION D: FAMILY BACKGROUND (MATRIMONIAL ONLY) */}
                {isMatrimonial && currentBiodata.family && (
                  <div className="space-y-3">
                    <h3 className="font-bold border-b-2 pb-1 text-xs sm:text-sm uppercase tracking-wider flex items-center space-x-2" style={{ color: currentBiodata.design.themeColor, borderColor: currentBiodata.design.themeColor + '30' }}>
                      <Users className="h-4 w-4 shrink-0" />
                      <span>{currentBiodata.customLabels?.familyDetails || t.familyDetails}</span>
                    </h3>

                    <div className="grid grid-cols-12 gap-y-2.5 gap-x-4 text-xs sm:text-sm leading-relaxed">
                      {renderSectionFields('family', familyFieldsDef)}
                    </div>
                  </div>
                )}

                {/* SECTION E: CONTACT DETAILS */}
                <div className="space-y-3">
                  <h3 className="font-bold border-b-2 pb-1 text-xs sm:text-sm uppercase tracking-wider flex items-center space-x-2" style={{ color: currentBiodata.design.themeColor, borderColor: currentBiodata.design.themeColor + '30' }}>
                    <FileText className="h-4 w-4 shrink-0" />
                    <span>{currentBiodata.customLabels?.contactDetails || t.contactInformation}</span>
                  </h3>

                  <div className="grid grid-cols-12 gap-y-2.5 gap-x-4 text-xs sm:text-sm leading-relaxed">
                    {renderSectionFields('contact', contactFieldsDef)}
                  </div>
                </div>

                {/* SECTION F: EXPECTATIONS OR OBJECTIVE */}
                {(isMatrimonial && currentBiodata.expectations?.partnerExpectationsText) || (!isMatrimonial && currentBiodata.resume?.objective) ? (
                <div className="space-y-3">
                  <h3 className="font-bold border-b-2 pb-1 text-xs sm:text-sm uppercase tracking-wider flex items-center space-x-2" style={{ color: currentBiodata.design.themeColor, borderColor: currentBiodata.design.themeColor + '30' }}>
                    <Heart className="h-4 w-4 shrink-0" />
                    <span>{isMatrimonial ? t.partnerExpectationsAboutMe : t.careerSummaryObjective}</span>
                  </h3>

                  <div className="text-xs sm:text-sm leading-relaxed text-slate-700 italic space-y-2.5 bg-slate-50/50 p-4 rounded-xl border border-gray-100">
                    {isMatrimonial ? (
                      <>
                        {currentBiodata.expectations?.partnerQualifications && (
                          <p className="text-slate-800">
                            <strong>{t.qualificationsExpected}:</strong> {currentBiodata.expectations.partnerQualifications}
                          </p>
                        )}
                        {currentBiodata.expectations?.partnerOccupation && (
                          <p className="text-slate-800">
                            <strong>{t.professionExpected}:</strong> {currentBiodata.expectations.partnerOccupation}
                          </p>
                        )}
                        <p className="whitespace-pre-line text-slate-700 font-medium leading-relaxed">
                          "{currentBiodata.expectations?.partnerExpectationsText}"
                        </p>
                      </>
                    ) : (
                      <p className="whitespace-pre-line text-slate-700 leading-relaxed">
                        {currentBiodata.resume?.objective}
                      </p>
                    )}
                  </div>
                </div>
              ) : null}

            </div>
          </div>

          {/* Footer of the printed sheet */}
          <div className="pt-6 border-t-2 mt-8 flex justify-between items-center text-[10px] sm:text-xs text-gray-400 print:mt-10" style={{ borderColor: currentBiodata.design.themeColor + '20' }}>
            <div className="flex flex-col items-start space-y-0.5 text-left">
              <span className="font-semibold text-slate-500">{t.appName}</span>
              <span className="text-[9px] text-gray-400">freebiodatamaker.com</span>
            </div>
            
            {includeQrInPrint && printableQrCodeUrl && (
              <div className="flex items-center space-x-2 bg-slate-50 p-1.5 rounded-lg border border-gray-100 print:bg-transparent print:border-none">
                <img src={printableQrCodeUrl} className="w-10 h-10 object-contain shrink-0" alt="Biodata QR Code" />
                <div className="flex flex-col text-left">
                  <span className="text-[8px] font-bold text-slate-700 leading-tight">Digital Profile QR</span>
                  <span className="text-[7px] text-gray-400 leading-tight">Scan to view / save</span>
                </div>
              </div>
            )}

            <span>{t.thankYou}</span>
          </div>
          </div>
        </div>
      </div>

      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all animate-fade-in print:hidden">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-gray-100 text-center space-y-6 relative overflow-hidden transform transition-all duration-300 scale-100">
            {/* Background Decorative Accent */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600" />
            
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-lg text-slate-800 flex items-center space-x-2">
                <QrCode className="h-5 w-5 text-rose-600" />
                <span>Instant Digital Share QR</span>
              </h3>
              <button 
                onClick={() => setShowQrModal(false)}
                className="px-2.5 py-1 text-slate-400 hover:text-slate-600 text-xs font-bold bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>

            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed text-left">
              Scan this code with a smartphone camera to view or import this digital profile instantly. Perfect for sharing on WhatsApp, print outs, or during meetings!
            </p>

            {/* QR Code Container */}
            <div className="flex flex-col items-center justify-center bg-slate-50 p-6 rounded-2xl border border-slate-100 relative">
              {qrCodeUrl ? (
                <div className="space-y-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm inline-block border border-gray-100">
                    <img src={qrCodeUrl} className="w-48 h-48 sm:w-56 sm:h-56 object-contain" alt="Biodata Share QR" />
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                    Code: {shareId || 'FALLBACK'}
                  </div>
                </div>
              ) : (
                <div className="h-48 sm:h-56 flex flex-col items-center justify-center space-y-3">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-600" />
                  <span className="text-xs text-gray-500">Generating secure QR code...</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => {
                  const link = shareId 
                    ? `${window.location.origin}/?shareId=${shareId}` 
                    : `${window.location.origin}/?shareId=fallback&data=${btoa(unescape(encodeURIComponent(JSON.stringify(currentBiodata))))}`;
                  navigator.clipboard.writeText(link);
                  setCopiedShareLink(true);
                  setTimeout(() => setCopiedShareLink(false), 2000);
                }}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer transition-all flex items-center justify-center space-x-2 shadow-sm"
              >
                {copiedShareLink ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Copied Link Successfully!</span>
                  </>
                ) : (
                  <>
                    <Clipboard className="h-4 w-4" />
                    <span>Copy Digital Share Link</span>
                  </>
                )}
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    if (!qrCodeUrl) return;
                    const a = document.createElement('a');
                    a.href = qrCodeUrl;
                    a.download = `Biodata_QR_${currentBiodata.personal.fullName.replace(/\s+/g, '_')}.png`;
                    a.click();
                  }}
                  disabled={!qrCodeUrl}
                  className="flex-1 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-xl text-xs cursor-pointer transition-all border border-rose-100 disabled:opacity-50"
                >
                  Download QR PNG
                </button>
                <button
                  onClick={() => setShowQrModal(false)}
                  className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer transition-all"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Visual Step-by-Step Print Settings Guide Modal */}
      {showPrintGuideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-rose-50 overflow-hidden relative text-left flex flex-col max-h-[90vh]">
            {/* Decorative Top Accent */}
            <div className="h-2 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 shrink-0"></div>

            <div className="p-6 sm:p-8 flex-1 overflow-y-auto space-y-6">
              {/* Header */}
              <div className="text-center space-y-2">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-rose-50 border border-rose-100 rounded-full text-xs font-bold text-rose-700">
                  <AlertCircle className="h-3.5 w-3.5 text-rose-600" />
                  <span>How to Save as PDF / Options Guide (ऑप्शंस गाइड)</span>
                </span>
                <h3 className="font-serif font-bold text-2xl text-slate-800">
                  {language === 'en' ? 'Where are these Print Options?' : 'ये ऑप्शंस कहाँ मिलेंगे?'}
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm">
                  {language === 'en' 
                    ? 'These options appear in your system/browser print popup AFTER you click "Download PDF / Print".' 
                    : 'ये विकल्प वेबसाइट में नहीं हैं। जब आप "Download PDF / Print" दबाएंगे, तो आपके फ़ोन या कंप्यूटर की सेटिंग में ये ऑप्शंस दिखेंगे।'}
                </p>
              </div>

              {/* Step Mockups */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Desktop Guide Mockup */}
                <div className="border border-slate-150 rounded-2xl p-4 bg-slate-50/50 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="font-bold text-slate-800 text-xs sm:text-sm flex items-center gap-1.5">
                      💻 {language === 'en' ? 'Computer / Laptop Guide' : 'कंप्यूटर / लैपटॉप के लिए'}
                    </span>
                    <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md font-semibold font-mono">Chrome / Edge</span>
                  </div>

                  <div className="space-y-3.5">
                    {/* Mockup Setting 1 */}
                    <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm relative">
                      <span className="absolute -top-2.5 -left-2 bg-rose-600 text-white font-bold h-5 w-5 rounded-full flex items-center justify-center text-xs">1</span>
                      <label className="block text-[10px] font-bold text-rose-600 uppercase tracking-wider mb-1">
                        {language === 'en' ? 'Destination' : 'गंतव्य (Destination)'}
                      </label>
                      <div className="border-2 border-rose-500 bg-rose-50/30 p-2 rounded-lg text-xs font-bold text-rose-700 flex justify-between items-center animate-pulse">
                        <span>Save as PDF (पीडीएफ के रूप में सहेजें)</span>
                        <span>▼</span>
                      </div>
                      <span className="text-[10px] text-gray-400 block mt-1">
                        {language === 'en' ? 'Select "Save as PDF" instead of your physical printer.' : 'प्रिंटर की जगह "Save as PDF" चुनें।'}
                      </span>
                    </div>

                    {/* Mockup Setting 2 */}
                    <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm relative">
                      <span className="absolute -top-2.5 -left-2 bg-rose-600 text-white font-bold h-5 w-5 rounded-full flex items-center justify-center text-xs">2</span>
                      <label className="block text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1">
                        {language === 'en' ? 'Background Graphics' : 'बैकग्राउंड ग्राफिक्स (Background Graphics)'}
                      </label>
                      <div className="border-2 border-emerald-500 bg-emerald-50/30 p-2 rounded-lg text-xs font-bold text-emerald-800 flex items-center gap-2">
                        <span className="bg-emerald-600 text-white h-4 w-4 rounded flex items-center justify-center text-[10px]">✓</span>
                        <span>{language === 'en' ? 'Checked (चालू करें)' : 'टिक लगाएं [✓] (चालू करें)'}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 block mt-1">
                        {language === 'en' ? 'Enables borders, colors, and beautiful frames on your PDF.' : 'इसे चालू करने से आपके सुंदर फ्रेम और बैकग्राउंड रंग पीडीएफ में दिखेंगे।'}
                      </span>
                    </div>

                    {/* Mockup Setting 3 */}
                    <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm relative">
                      <span className="absolute -top-2.5 -left-2 bg-rose-600 text-white font-bold h-5 w-5 rounded-full flex items-center justify-center text-xs">3</span>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        {language === 'en' ? 'Headers & Footers' : 'हेडर और फुटर (Headers & Footers)'}
                      </label>
                      <div className="border-2 border-slate-400 bg-slate-100 p-2 rounded-lg text-xs font-bold text-slate-700 flex items-center gap-2">
                        <span className="bg-white border border-slate-400 h-4 w-4 rounded flex items-center justify-center text-[10px]"></span>
                        <span>{language === 'en' ? 'Unchecked (बंद करें)' : 'खाली छोड़ें [ ] (बंद करें)'}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 block mt-1">
                        {language === 'en' ? 'Hides ugly web addresses, URLs and page numbers.' : 'इसे बंद करने से वेब एड्रेस और ऊपर-नीचे के फालतू टेक्स्ट हट जाएंगे।'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mobile Guide Mockup */}
                <div className="border border-slate-150 rounded-2xl p-4 bg-slate-50/50 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="font-bold text-slate-800 text-xs sm:text-sm flex items-center gap-1.5">
                      📱 {language === 'en' ? 'Mobile / Phone Guide' : 'मोबाइल (फ़ोन) के लिए'}
                    </span>
                    <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md font-semibold">Android / iOS</span>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                      {language === 'en' 
                        ? '1. Click "Download PDF / Print".' 
                        : '1. "Download PDF / Print" बटन दबाएं।'}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                      {language === 'en'
                        ? '2. Tap the printer dropdown at the very top and select "Save as PDF".'
                        : '2. स्क्रीन के सबसे ऊपर प्रिंटर वाले नाम को दबाकर "Save as PDF" चुनें।'}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                      {language === 'en'
                        ? '3. Tap "More Settings" or "Options" icon, check "Background graphics" or "Print backgrounds", and save!'
                        : '3. प्रिंट सेटिंग में जाकर "Background graphics" या "Print backgrounds" को चालू करें और पीडीएफ सहेजें!'}
                    </p>
                    
                    <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-100 mt-2 text-[11px] text-amber-900 leading-normal">
                      <strong>💡 {language === 'en' ? 'Pro Tip:' : 'प्रो टिप:'}</strong>{' '}
                      {language === 'en'
                        ? 'If your phone does not support high-fidelity printing directly, we recommend saving from a Laptop or Desktop computer for perfect vector clarity!'
                        : 'अगर आपके फोन में सुंदर फ्रेम नहीं आ रहे, तो किसी लैपटॉप या कंप्यूटर से डाउनलोड करें, वहाँ बिल्कुल सटीक फ्रेम आते हैं!'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3 shrink-0">
              <button
                onClick={() => {
                  setShowPrintGuideModal(false);
                  handlePrint();
                }}
                className="px-5 py-2.5 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md cursor-pointer hover:scale-[1.02] transition-all"
              >
                {language === 'en' ? 'Got It, Let\'s Print' : 'समझ गया, अब प्रिंट करें'}
              </button>
              <button
                onClick={() => setShowPrintGuideModal(false)}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-all"
              >
                {language === 'en' ? 'Close' : 'बंद करें'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
