import { Box, Button, IconButton, Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = ({ isMobile, isDrawer }) => {
  const { i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  const currentLang = i18n.language === 'ar' ? 'ar' : 'en';

  if (isMobile) {
    return (
      <Tooltip title={currentLang === 'ar' ? 'English' : 'العربية'} arrow>
        <IconButton
          size="small"
          onClick={() => changeLanguage(currentLang === 'ar' ? 'en' : 'ar')}
          sx={{
            color: 'var(--brand-primary-contrast)',
            fontWeight: 700,
            fontSize: '0.8rem',
            borderRadius: '22px',
            px: 0.75,
            py: 0.6,
            transition: 'all 0.3s ease',
            background: 'linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%)',
            boxShadow: '0 4px 12px rgba(var(--brand-primary-rgb), 0.4)',
            '&:hover': {
              background: 'linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)',
              transform: 'translateY(-2px)',
              boxShadow: '0 6px 16px rgba(var(--brand-primary-rgb), 0.5)',
            },
          }}
        >
          {currentLang === 'ar' ? 'EN' : 'عربي'}
        </IconButton>
      </Tooltip>
    );
  }

  return (
    <Box sx={{ display: 'flex', gap: 0.5 }}>
      <Button
        size={isDrawer ? 'medium' : 'small'}
        onClick={() => changeLanguage('ar')}
        variant="outlined"
        sx={{
          borderRadius: '22px',
          minWidth: 'auto',
          px: isDrawer ? 3 : 1.25,
          py: isDrawer ? 1 : 0.6,
          fontSize: isDrawer ? '0.95rem' : '0.8rem',
          fontWeight: 600,
          textTransform: 'none',
          ...(currentLang === 'ar'
            ? {
                background: 'linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%)',
                color: 'var(--brand-primary-contrast)',
                border: 'none',
                boxShadow: '0 4px 12px rgba(var(--brand-primary-rgb), 0.4)',
                '&:hover': {
                  background: 'linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 16px rgba(var(--brand-primary-rgb), 0.5)',
                },
              }
            : {
                borderColor: 'rgba(var(--brand-primary-rgb), 0.5)',
                color: 'var(--brand-text)',
                backgroundColor: 'transparent',
                '&:hover': {
                  borderColor: 'var(--brand-primary)',
                  backgroundColor: 'rgba(var(--brand-primary-rgb), 0.1)',
                  color: 'var(--brand-primary)',
                },
              }),
          transition: 'all 0.3s ease',
        }}
      >
        عربي
      </Button>
      <Button
        size={isDrawer ? 'medium' : 'small'}
        onClick={() => changeLanguage('en')}
        variant="outlined"
        sx={{
          borderRadius: '22px',
          minWidth: 'auto',
          px: isDrawer ? 3 : 1.25,
          py: isDrawer ? 1 : 0.6,
          fontSize: isDrawer ? '0.95rem' : '0.8rem',
          fontWeight: 600,
          textTransform: 'none',
          ...(currentLang === 'en'
            ? {
                background: 'linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%)',
                color: 'var(--brand-primary-contrast)',
                border: 'none',
                boxShadow: '0 4px 12px rgba(var(--brand-primary-rgb), 0.4)',
                '&:hover': {
                  background: 'linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 16px rgba(var(--brand-primary-rgb), 0.5)',
                },
              }
            : {
                borderColor: 'rgba(var(--brand-primary-rgb), 0.5)',
                color: 'var(--brand-text)',
                backgroundColor: 'transparent',
                '&:hover': {
                  borderColor: 'var(--brand-primary)',
                  backgroundColor: 'rgba(var(--brand-primary-rgb), 0.1)',
                  color: 'var(--brand-primary)',
                },
              }),
          transition: 'all 0.3s ease',
        }}
      >
        English
      </Button>
    </Box>
  );
};

export default LanguageSwitcher;
