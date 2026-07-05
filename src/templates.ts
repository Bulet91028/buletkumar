import { BiodataTemplate } from './types';

export const templates: BiodataTemplate[] = [
  {
    id: 'shree-ganesha',
    name: 'Red Velvet',
    category: 'traditional',
    themeColor: '#800000', // Maroon
    secondaryColor: '#D4AF37', // Gold
    borderStyle: 'royal',
    description: 'A deeply auspicious crimson-red design featuring ornamental gold accents, perfect for traditional matrimonial listings.',
    previewImage: 'shree_ganesha_preview'
  },
  {
    id: 'maharaja-gold',
    name: 'Abstract Frame',
    category: 'royal',
    themeColor: '#4B2C04', // Antique brown gold
    secondaryColor: '#D4AF37', // Gold
    borderStyle: 'royal',
    description: 'An ultra-premium royal layout featuring rich antique walnut gold and pure golden borders for elite matrimonial presentations.',
    previewImage: 'maharaja_gold_preview'
  },
  {
    id: 'peacock-divine',
    name: 'Abstract Wood',
    category: 'royal',
    themeColor: '#0F2C59', // Rich peacock blue
    secondaryColor: '#3D8E9B', // Golden teal
    borderStyle: 'royal',
    description: 'A divine layout inspired by the elegant shades of peacock feathers and majestic temple arches, utilizing deep royal blue hues.',
    previewImage: 'peacock_divine_preview'
  },
  {
    id: 'royal-burgundy',
    name: 'Royal Golden Wine',
    category: 'royal',
    themeColor: '#4A0E17', // Rich wine
    secondaryColor: '#F3E5AB', // Soft gold / brass
    borderStyle: 'classic',
    description: 'An elegant, rich burgundy layout with elegant floral details and sophisticated typography.',
    previewImage: 'royal_wine_preview'
  },
  {
    id: 'saffron-marigold',
    name: 'Abstract Yellow',
    category: 'traditional',
    themeColor: '#E65C00', // Vibrant saffron/orange
    secondaryColor: '#B30000', // Deep red
    borderStyle: 'floral',
    description: 'Vibrant saffron with rich marigold-red accents, capturing the essence of festive and holy bonds.',
    previewImage: 'saffron_divine_preview'
  },
  {
    id: 'emerald-majesty',
    name: 'Emerald Green & Gold',
    category: 'royal',
    themeColor: '#097969', // Hunter green
    secondaryColor: '#C5A059', // Antique gold
    borderStyle: 'royal',
    description: 'A premium, regal hunter green layout framed with delicate gold borders, carrying an air of high-status elegance.',
    previewImage: 'emerald_majesty_preview'
  },
  {
    id: 'pastel-peach-floral',
    name: 'Abstract Orange',
    category: 'modern',
    themeColor: '#D27D6E', // Peach rose
    secondaryColor: '#E8D3C9', // Soft peach
    borderStyle: 'floral',
    description: 'A soft, charming pastel floral design ideal for a graceful, modern, and lighthearted biodata representation.',
    previewImage: 'peach_blossom_preview'
  },
  {
    id: 'teal-sophistication',
    name: 'Teal Modern Minimalist',
    category: 'modern',
    themeColor: '#005F73', // Deep teal
    secondaryColor: '#94D2BD', // Sage teal
    borderStyle: 'modern',
    description: 'A contemporary layout pairing dark teal and soft sage, presenting a polished, clean, and modern personality.',
    previewImage: 'teal_sophistication_preview'
  },
  {
    id: 'minimal-slate',
    name: 'Classic Charcoal Slate',
    category: 'minimal',
    themeColor: '#1A202C', // Dark Slate
    secondaryColor: '#4A5568', // Medium Slate
    borderStyle: 'minimal',
    description: 'Ultra-clean, crisp, high-contrast black-and-white style. Excellent for both modern matrimony and resume-style profiles.',
    previewImage: 'slate_minimal_preview'
  },
  {
    id: 'navy-professional',
    name: 'Classic Corporate Navy',
    category: 'minimal',
    themeColor: '#1E3A8A', // Corporate Navy
    secondaryColor: '#60A5FA', // Sky blue
    borderStyle: 'classic',
    description: 'A solid professional design utilizing navy blue and silver linings. Perfect for professional resumes and resumes-style biodatas.',
    previewImage: 'navy_professional_preview'
  }
];

export const themeColors = [
  { name: 'Traditional Crimson', themeColor: '#800000', secondaryColor: '#D4AF37' },
  { name: 'Royal Burgundy', themeColor: '#4A0E17', secondaryColor: '#F3E5AB' },
  { name: 'Vibrant Saffron', themeColor: '#E65C00', secondaryColor: '#B30000' },
  { name: 'Emerald Majesty', themeColor: '#097969', secondaryColor: '#C5A059' },
  { name: 'Peachy Floral', themeColor: '#D27D6E', secondaryColor: '#E8D3C9' },
  { name: 'Deep Teal', themeColor: '#005F73', secondaryColor: '#94D2BD' },
  { name: 'Slate Gray', themeColor: '#1A202C', secondaryColor: '#718096' },
  { name: 'Navy Corporate', themeColor: '#1E3A8A', secondaryColor: '#60A5FA' },
  { name: 'Aura Purple', themeColor: '#581C87', secondaryColor: '#E9D5FF' }
];

export const fonts = [
  { name: 'Inter Sans', value: 'font-sans' },
  { name: 'JetBrains Technical', value: 'font-mono' },
  { name: 'Playfair Editorial (Serif)', value: 'font-serif' }
];
