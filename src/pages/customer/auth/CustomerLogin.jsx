import { useState } from 'react';
import { useNavigate, Navigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useCustomerLoginMutation } from '../../../redux/api/customerApi';
import { setCredentials, selectIsAuthenticated } from '../../../redux/slices/authSlice';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import Avatar from '@mui/material/Avatar';
import Link from '@mui/material/Link';
import Fade from '@mui/material/Fade';
import Slide from '@mui/material/Slide';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { handleError } from '../../../utils/toastHelper';

const CustomerLogin = () => {
  const { t, i18n } = useTranslation();
  const [login, { isLoading }] = useCustomerLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isRTL = i18n.language === 'ar';

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const isAuthenticated = useSelector(selectIsAuthenticated);
  const from = location.state?.from;
  const redirectTo = from
    ? `${from.pathname || '/perfumes'}${from.search || ''}${from.hash || ''}`
    : '/perfumes';

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await login(formData).unwrap();
      dispatch(
        setCredentials({
          token: result.data.token,
        })
      );

      setFormData({
        email: '',
        password: ''
      });

      navigate(redirectTo, { replace: true });
    } catch (error) {
      handleError(error?.data?.message);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, var(--brand-light-background) 0%, #F5F5F5 50%, #EFEFEF 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        py: 4,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(var(--brand-primary-rgb), 0.15) 0%, transparent 50%)',
          pointerEvents: 'none'
        }
      }}
    >
      {/* Login Container */}
      <Container maxWidth="sm">
        <Fade in timeout={1000}>
          <Slide direction="up" in timeout={1000}>

            <Paper
              sx={{
                p: { xs: 2, sm: 2 },
                borderRadius: 4,
                border: '2px solid var(--brand-primary)',
                boxShadow: '0 8px 32px 0 rgba(var(--brand-primary-rgb), 0.3)',
                background: 'linear-gradient(135deg, var(--brand-background) 0%, var(--brand-surface) 100%)',
              }}
            >
              {/* Logo and Title */}
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Slide direction="down" in timeout={1000}>
                  <Avatar
                    sx={{
                      width: { xs: 60, sm: 80 },
                      height: { xs: 60, sm: 80 },
                      margin: '0 auto 20px',
                      background: 'linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%)',
                      boxShadow: '0 8px 24px rgba(var(--brand-primary-rgb), 0.4)'
                    }}
                  >
                  </Avatar>
                </Slide>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: 'var(--brand-primary)',
                    mb: 1,
                    fontSize: { xs: '1.75rem', sm: '2.125rem' },
                  }}
                >
                  {t('auth.login.welcome')}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: 'var(--brand-text)',
                    opacity: 0.9,
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                  }}
                >
                  {t('customer.login.subtitle')}
                </Typography>
              </Box>

              {/* Login Form */}
              <Box component="form" onSubmit={handleSubmit}>
                {/* Email Field */}
                <Typography
                  variant="body1"
                  sx={{
                    color: 'var(--brand-text)',
                    m: 1,
                    fontWeight: 600,
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                  }}
                >
                  {t('auth.login.emailPlaceholder')}
                </Typography>

                <TextField
                  fullWidth
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  sx={{
                    mb: 2,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      '& input': {
                        color: 'var(--brand-text)',
                      },
                      '& fieldset': {
                        borderColor: 'rgba(var(--brand-primary-rgb), 0.3)',
                      },
                      '&:hover fieldset': {
                        borderColor: 'var(--brand-primary)',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: 'var(--brand-primary)',
                      }
                    }
                  }}
                  size='small'
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start" >
                        <EmailIcon sx={{ mr: isRTL ? 2 : 0, color: 'var(--brand-primary)' }} />
                      </InputAdornment>
                    )
                  }}
                />

                {/* Password Field */}
                <Typography
                  variant="body1"
                  sx={{
                    color: 'var(--brand-text)',
                    m: 1,
                    fontWeight: 600,
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                  }}
                >
                  {t('auth.login.passwordPlaceholder')}
                </Typography>

                <TextField
                  fullWidth
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  sx={{
                    mb: 1,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      '& input': {
                        color: 'var(--brand-text)',
                      },
                      '& fieldset': {
                        borderColor: 'rgba(var(--brand-primary-rgb), 0.3)',
                      },
                      '&:hover fieldset': {
                        borderColor: 'var(--brand-primary)',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: 'var(--brand-primary)',
                      }
                    },
                  }}
                  size='small'
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon sx={{ ml: isRTL ? 2 : 0, color: 'var(--brand-primary)' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={togglePasswordVisibility}
                          sx={{ color: 'var(--brand-primary)' }}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />

                {/* Forgot Password */}
                <Box sx={{ mb: 2, mr: 1 }}>
                  <Link
                    href="/forgot-password"
                    underline="hover"
                    sx={{
                      color: 'var(--brand-primary)',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      m: 1,
                      '&:hover': {
                        color: 'var(--brand-primary-dark)'
                      }
                    }}
                  >
                    {t('auth.login.forgotPassword')}
                  </Link>
                </Box>

                {/* Login Button */}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isLoading}
                  sx={{
                    py: 1.5,
                    borderRadius: 2,
                    fontSize: '1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    background: 'linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%)',
                    color: 'var(--brand-primary-contrast)',
                    boxShadow: '0 4px 15px rgba(var(--brand-primary-rgb), 0.4)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: 'linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)',
                      boxShadow: '0 6px 20px rgba(var(--brand-primary-rgb), 0.5)',
                      transform: 'translateY(-2px)',
                    },
                    '&:active': {
                      transform: 'translateY(0)',
                    },
                    '&.Mui-disabled': {
                      background: 'rgba(var(--brand-primary-rgb), 0.3)',
                      color: 'rgba(0, 0, 0, 0.5)',
                    },
                  }}
                >
                  {isLoading ? (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CircularProgress size={20} sx={{ color: 'var(--brand-primary-contrast)' }} />
                      <span>{t('auth.login.loggingIn')}</span>
                    </Box>
                  ) : (
                    t('auth.login.loginButton')
                  )}
                </Button>

                {/* Register link */}
                <Box sx={{ textAlign: "center", mt: 2.5 }}>
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255,255,255,0.5)", display: "inline" }}
                  >
                    {t("customer.login.noAccount")}{" "}
                  </Typography>
                  <Link
                    href="/register"
                    underline="hover"
                    sx={{
                      color: "var(--brand-primary)",
                      fontWeight: 600,
                      "&:hover": { color: "var(--brand-primary-dark)" },
                    }}
                  >
                    {t("customer.login.registerButton")}
                  </Link>
                </Box>
              </Box>
            </Paper>

          </Slide>
        </Fade>
      </Container>
    </Box>
  );
};

export default CustomerLogin;
