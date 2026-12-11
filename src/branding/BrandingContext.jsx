import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import i18n from '../i18n/i18n';
import { useGetBrandingQuery } from '../redux/api/brandingApi';
import { defaultBranding } from './defaultBranding';
import { localizeBranding } from './localizeBranding';
import { applyBranding } from './applyBranding';

const BrandingContext = createContext({
    branding: defaultBranding,
    refresh: () => {},
});

export const BrandingProvider = ({ children }) => {
    const [language, setLanguage] = useState(i18n.language || 'en');
    const { data, refetch } = useGetBrandingQuery();

    useEffect(() => {
        const handleLanguage = (lng) => setLanguage(lng);
        i18n.on('languageChanged', handleLanguage);
        return () => i18n.off('languageChanged', handleLanguage);
    }, []);

    // Both locales arrive in one response, so switching language never re-fetches.
    const branding = useMemo(
        () => localizeBranding(data?.data || defaultBranding, language),
        [data, language]
    );

    // Runtime side effects: CSS variables, document metadata and manifest.
    useEffect(() => {
        applyBranding(branding);
    }, [branding]);

    const refresh = useCallback(() => {
        refetch();
    }, [refetch]);

    const value = useMemo(() => ({ branding, refresh }), [branding, refresh]);

    return <BrandingContext.Provider value={value}>{children}</BrandingContext.Provider>;
};

export const useBranding = () => useContext(BrandingContext);

export default BrandingContext;
