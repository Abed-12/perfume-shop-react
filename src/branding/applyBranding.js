import { defaultBranding } from './defaultBranding';

/**
 * Applies runtime branding to the document (CSS variables, metadata, manifest).
 *
 * All colours used by the UI are consumed as `var(--brand-*)`, so changing
 * branding.yml changes the whole app without a rebuild.
 */

const FALLBACK = defaultBranding.colors;

let manifestUrl = null;

const clamp = (value) => Math.max(0, Math.min(255, Math.round(value)));

export const normalizeHex = (value) => {
    if (typeof value !== 'string') return null;
    const hex = value.trim();
    if (!/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(hex)) return null;
    if (hex.length === 4) {
        return `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`.toUpperCase();
    }
    return hex.toUpperCase();
};

export const hexToRgb = (value) => {
    const hex = normalizeHex(value);
    if (!hex) return null;
    return {
        r: parseInt(hex.slice(1, 3), 16),
        g: parseInt(hex.slice(3, 5), 16),
        b: parseInt(hex.slice(5, 7), 16),
    };
};

export const withAlpha = (value, alpha) => {
    const rgb = hexToRgb(value);
    if (!rgb) return value;
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
};

const mixWithWhite = (value, ratio) => {
    const rgb = hexToRgb(value);
    if (!rgb) return value;
    const mix = (channel) => clamp(channel + (255 - channel) * ratio);
    const toHex = (channel) => channel.toString(16).padStart(2, '0');
    return `#${toHex(mix(rgb.r))}${toHex(mix(rgb.g))}${toHex(mix(rgb.b))}`.toUpperCase();
};

const readableOn = (hex) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return '#1A1A1A';
    const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
    return luminance > 0.6 ? '#1A1A1A' : '#FFFFFF';
};

const setMeta = (name, content) => {
    if (!content) return;
    let tag = document.querySelector(`meta[name="${name}"]`);
    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
};

const setProperty = (property, content) => {
    if (!content) return;
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
};

const setLink = (rel, href) => {
    if (!href) return;
    let link = document.querySelector(`link[rel="${rel}"]`);
    if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        document.head.appendChild(link);
    }
    link.setAttribute('href', href);
};

const applyManifest = (branding, iconUrl, themeColor, backgroundColor) => {
    const manifest = {
        short_name: branding.name,
        name: branding.seo?.title || branding.name,
        description: branding.seo?.description || branding.tagline || '',
        icons: iconUrl
            ? [{ src: iconUrl, type: 'image/png', sizes: '512x512', purpose: 'any' }]
            : [],
        start_url: '/',
        display: 'standalone',
        theme_color: themeColor,
        background_color: backgroundColor,
    };

    const blob = new Blob([JSON.stringify(manifest)], { type: 'application/json' });
    const nextUrl = URL.createObjectURL(blob);
    setLink('manifest', nextUrl);
    if (manifestUrl) {
        URL.revokeObjectURL(manifestUrl);
    }
    manifestUrl = nextUrl;
};

export const applyBranding = (branding) => {
    if (typeof document === 'undefined' || !branding) return;

    const colors = { ...FALLBACK, ...(branding.colors || {}) };
    const primary = normalizeHex(colors.primary) || FALLBACK.primary;
    const secondary = normalizeHex(colors.secondary) || FALLBACK.secondary;
    const background = normalizeHex(colors.background) || FALLBACK.background;
    const surface = normalizeHex(colors.surface) || FALLBACK.surface;
    const text = normalizeHex(colors.text) || FALLBACK.text;
    const primaryDark = normalizeHex(colors.primaryDark) || FALLBACK.primaryDark;
    const lightBackground = normalizeHex(colors.lightBackground) || FALLBACK.lightBackground;
    const onLight = readableOn(lightBackground);

    const primaryRgb = hexToRgb(primary) || hexToRgb(FALLBACK.primary);
    const secondaryRgb = hexToRgb(secondary) || hexToRgb(FALLBACK.secondary);

    const root = document.documentElement;
    root.style.setProperty('--brand-primary', primary);
    root.style.setProperty('--brand-primary-rgb', `${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}`);
    root.style.setProperty('--brand-primary-contrast', normalizeHex(colors.primaryContrast) || FALLBACK.primaryContrast);
    root.style.setProperty('--brand-primary-dark', primaryDark);
    root.style.setProperty('--brand-secondary', secondary);
    root.style.setProperty('--brand-secondary-rgb', `${secondaryRgb.r}, ${secondaryRgb.g}, ${secondaryRgb.b}`);
    root.style.setProperty('--brand-accent', normalizeHex(colors.accent) || secondary);
    root.style.setProperty('--brand-background', background);
    root.style.setProperty('--brand-surface', surface);
    root.style.setProperty('--brand-surface-light', mixWithWhite(surface, 0.08));
    root.style.setProperty('--brand-text', text);
    root.style.setProperty('--brand-light-background', lightBackground);
    root.style.setProperty('--brand-on-light', onLight);
    root.style.setProperty('--brand-on-light-muted', onLight === '#FFFFFF' ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.62)');
    root.style.setProperty('--brand-text-muted', colors.textMuted || FALLBACK.textMuted);
    root.style.setProperty('--brand-border', colors.border || FALLBACK.border);
    root.style.setProperty('--brand-primary-shadow', `rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.45)`);

    const iconUrl = branding.faviconUrl || branding.logoUrl || '/images/favicon.png';
    const title = branding.seo?.title || branding.name;
    const description = branding.seo?.description || branding.tagline || '';

    if (title) document.title = title;
    setMeta('description', description);
    setMeta('theme-color', background);
    setMeta('apple-mobile-web-app-title', branding.name);
    setProperty('og:site_name', branding.name);
    setProperty('og:title', title);
    setProperty('og:description', description);
    setProperty('og:image', branding.seo?.ogImage || branding.logoUrl);
    setMeta('twitter:card', branding.seo?.ogImage || branding.logoUrl ? 'summary_large_image' : 'summary');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', branding.seo?.ogImage || branding.logoUrl);
    setLink('icon', iconUrl);
    setLink('apple-touch-icon', iconUrl);
    applyManifest(branding, iconUrl, background, background);
};

export default applyBranding;
