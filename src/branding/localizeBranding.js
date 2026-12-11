/**
 * Picks the active language from the branding payload.
 *
 * The public branding endpoint returns both locales (`translatedName`,
 * `translatedTagline`, `translatedAddress`, `seo.translatedTitle`,
 * `seo.translatedDescription`), so switching language is instant and never
 * triggers another request.
 */

const localeKey = (language) => (
    String(language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en'
);

const pick = (translations, key, fallback = null) => {
    const value = translations?.[key];
    if (typeof value === 'string' && value.trim()) return value;
    return fallback ?? null;
};

export const localizeBranding = (branding, language) => {
    if (!branding) return branding;
    const key = localeKey(language);
    const name = pick(branding.translatedName, key, branding.name);
    const tagline = pick(branding.translatedTagline, key, branding.tagline);
    const contact = branding.contact || {};
    const seo = branding.seo || {};

    return {
        ...branding,
        name,
        tagline,
        contact: {
            ...contact,
            address: pick(contact.translatedAddress, key, contact.address),
        },
        seo: {
            ...seo,
            title: pick(seo.translatedTitle, key, seo.title) || name,
            description: pick(seo.translatedDescription, key, seo.description) || tagline,
        },
    };
};

export default localizeBranding;
