import { createTheme } from '@mui/material/styles';
import { defaultBranding } from './defaultBranding';

/**
 * Builds the MUI theme from the deployment branding. Components that use
 * `theme.palette.*` or the CSS variables follow the vendor's colours.
 */
export const createAppTheme = (branding = defaultBranding) => {
    const colors = { ...defaultBranding.colors, ...(branding.colors || {}) };

    return createTheme({
        palette: {
            primary: {
                main: colors.primary,
                light: colors.secondary,
                dark: colors.primaryDark,
                contrastText: colors.primaryContrast,
            },
            secondary: {
                main: colors.secondary,
                contrastText: colors.primaryContrast,
            },
        },
        typography: {
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        },
        components: {
            MuiCssBaseline: {
                styleOverrides: {
                    body: {
                        backgroundColor: colors.lightBackground,
                        color: 'rgba(0, 0, 0, 0.87)',
                    },
                },
            },
        },
    });
};

export default createAppTheme;
