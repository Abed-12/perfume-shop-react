import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import { useBranding } from '../branding/BrandingContext';

const DRAW_MS = 2000;
const HOLD_MS = 900;
const FADE_MS = 750;

/* iPhone-style hello intro: thin script draws itself over a blurred
   colorful wallpaper, then fades into the site */
const IntroSplash = ({ onDone }) => {
    const { branding } = useBranding();
    const [leaving, setLeaving] = useState(false);
    const brandName = branding.name || '';
    const isArabic = /[\u0600-\u06FF]/.test(brandName);
    const introText = isArabic ? brandName : brandName.toLowerCase();

    useEffect(() => {
        if (leaving) return undefined;
        const id = window.setTimeout(() => setLeaving(true), DRAW_MS + HOLD_MS);
        return () => window.clearTimeout(id);
    }, [leaving]);

    useEffect(() => {
        if (!leaving) return undefined;
        const id = window.setTimeout(onDone, FADE_MS);
        return () => window.clearTimeout(id);
    }, [leaving, onDone]);

    return (
        <Box
            onClick={() => setLeaving(true)}
            sx={{
                position: 'fixed',
                inset: 0,
                zIndex: 9999,
                bgcolor: 'var(--brand-background)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                overflow: 'hidden',
                opacity: leaving ? 0 : 1,
                transition: `opacity ${FADE_MS}ms ease`,
            }}
        >
            <style>{`
                @keyframes introReveal { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
            `}</style>

            {/* Dark luxury ambience matching the site */}
            <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0 }}>
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '95vmin',
                        height: '95vmin',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(var(--brand-primary-rgb), 0.38) 0%, rgba(146, 64, 14, 0.16) 45%, transparent 70%)',
                        filter: 'blur(40px)',
                    }}
                />
                <Box
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0, 0, 0, 0.6) 100%)',
                    }}
                />
            </Box>

            {/* Filled script revealed like handwriting, start to end */}
            <Box
                sx={{
                    position: 'relative',
                    transform: 'rotate(-2deg)',
                    userSelect: 'none',
                    width: 'min(94vw, 880px)',
                    clipPath: 'inset(0 100% 0 0)',
                    animation: `introReveal ${DRAW_MS}ms ease-in-out 0.15s forwards`,
                }}
            >
                <svg
                    viewBox="0 0 900 260"
                    style={{ width: '100%', height: 'auto', overflow: 'visible', display: 'block', filter: 'drop-shadow(0 4px 30px rgba(0,0,0,0.45))' }}
                    role="img"
                    aria-label={branding.name}
                >
                    <text
                        x="50%"
                        y={isArabic ? '52%' : '52%'}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontFamily={isArabic ? "'Gulzar', serif" : "'Alex Brush', 'Segoe Script', cursive"}
                        fontSize={isArabic ? '90' : '165'}
                        textLength={isArabic ? '630' : '760'}
                        lengthAdjust="spacingAndGlyphs"
                        style={{ fill: 'var(--brand-text)', stroke: 'var(--brand-text)' }}
                        strokeWidth="2"
                        paintOrder="stroke"
                    >
                        {introText}
                    </text>
                </svg>
            </Box>
        </Box>
    );
};

export default IntroSplash;
