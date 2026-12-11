/**
 * Fallbacks used when the backend branding endpoint is unreachable.
 * They must mirror the backend defaults so a failed fetch never breaks the UI.
 */
export const defaultBranding = {
    name: 'Perfume Shop',
    translatedName: {
        ar: 'متجر العطور',
        en: 'Perfume Shop',
    },
    tagline: 'Luxury perfumes with lasting scents',
    translatedTagline: {
        ar: 'عطور فاخرة بثبات طويل',
        en: 'Luxury perfumes with lasting scents',
    },
    logoUrl: null,
    faviconUrl: null,
    colors: {
        primary: '#D4AF37',
        primaryContrast: '#000000',
        secondary: '#F4D03F',
        accent: '#F4D03F',
        background: '#000000',
        surface: '#1A1A1A',
        text: '#FFFFFF',
        textMuted: 'rgba(255,255,255,0.65)',
        border: 'rgba(212,175,55,0.35)',
        primaryDark: '#8B6F47',
        lightBackground: '#FFFFFF',
    },
    // Empty until the backend branding endpoint answers, so a failed request
    // can never leak another shop's contact details.
    contact: {
        email: null,
        phone: null,
        address: null,
        translatedAddress: {},
    },
    social: {
        facebook: null,
        instagram: null,
        whatsapp: null,
    },
    seo: {
        title: null,
        translatedTitle: {},
        description: null,
        translatedDescription: {},
        ogImage: null,
    },
};

export default defaultBranding;
