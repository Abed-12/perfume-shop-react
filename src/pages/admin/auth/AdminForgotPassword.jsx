import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useAdminForgotPasswordMutation } from "../../../redux/api/adminApi";
import { selectIsAuthenticated } from "../../../redux/slices/authSlice";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import InputAdornment from "@mui/material/InputAdornment";
import CircularProgress from "@mui/material/CircularProgress";
import Avatar from "@mui/material/Avatar";
import LockOpenIcon from '@mui/icons-material/LockOpen';
import Link from "@mui/material/Link";
import Fade from "@mui/material/Fade";
import Slide from "@mui/material/Slide";
import EmailIcon from "@mui/icons-material/Email";
import { handleSuccess, handleError } from "../../../utils/toastHelper";

const AdminForgotPassword = () => {
    const { t, i18n } = useTranslation();
    const [forgotPassword, { isLoading }] = useAdminForgotPasswordMutation();
    const [email, setEmail] = useState("");
    const isRTL = i18n.language === "ar";

    const isAuthenticated = useSelector(selectIsAuthenticated);

    if (isAuthenticated) {
        return <Navigate to="/admin-panel/dashboard" replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await forgotPassword({ email }).unwrap();
            handleSuccess(response.message);
            setEmail("");
        } catch (error) {
            handleError(error?.data?.message);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, var(--brand-light-background) 0%, #F5F5F5 50%, #EFEFEF 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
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
        {/* ===== Forgot Password Container ===== */}
        <Container maxWidth="sm">
            <Fade in timeout={1000}>
                <Slide direction="up" in timeout={1000}>
                    <Paper
                        sx={{
                            p: { xs: 2, sm: 2 },
                            borderRadius: 4,
                            border: "2px solid var(--brand-primary)",
                            boxShadow: "0 8px 32px 0 rgba(var(--brand-primary-rgb), 0.3)",
                            background: "linear-gradient(135deg, var(--brand-background) 0%, var(--brand-surface) 100%)",
                        }}
                    >
                        {/* ===== Header (Logo + Title) ===== */}
                        <Box sx={{ textAlign: "center", mb: 3 }}>
                            <Slide direction="down" in timeout={1000}>
                                <Avatar
                                    sx={{
                                    width: { xs: 60, sm: 80 },
                                    height: { xs: 60, sm: 80 },
                                    margin: "0 auto 20px",
                                    background: "linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%)",
                                    boxShadow: "0 8px 24px rgba(var(--brand-primary-rgb), 0.4)",
                                    }}
                                >
                                    <LockOpenIcon sx={{ fontSize: { xs: 30, sm: 40 }, color: 'var(--brand-primary-contrast)' }} />
                                </Avatar>
                            </Slide>

                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: 700,
                                    color: "var(--brand-primary)",
                                    mb: 1,
                                    fontSize: { xs: "1.75rem", sm: "2.125rem" },
                                }}
                            >
                                {t("auth.forgotPassword.title")}
                            </Typography>

                            <Typography
                                variant="body1"
                                sx={{
                                    color: "var(--brand-text)",
                                    opacity: 0.9,
                                    fontSize: { xs: "0.9rem", sm: "1rem" },
                                }}
                            >
                                {t("auth.forgotPassword.subtitle")}
                            </Typography>
                        </Box>

                        {/* ===== Forgot Password Form ===== */}
                        <Box component="form" onSubmit={handleSubmit}>
                            {/* Email Label */}
                            <Typography
                                variant="body1"
                                sx={{
                                    color: "var(--brand-text)",
                                    fontWeight: 600,
                                    m: 1,
                                    fontSize: { xs: "0.9rem", sm: "1rem" },
                                }}
                            >
                                {t("auth.forgotPassword.email")}
                            </Typography>

                            {/* Email Input */}
                            <TextField
                                fullWidth
                                type="email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                sx={{
                                    mb: 2,
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: 2,
                                        backgroundColor: "rgba(255, 255, 255, 0.05)",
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
                                size="small"
                                InputProps={{
                                    startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailIcon
                                            sx={{
                                                mr: isRTL ? 2 : 0,
                                                color: "var(--brand-primary)",
                                            }}
                                        />
                                    </InputAdornment>
                                    ),
                                }}
                            />

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                disabled={isLoading}
                                sx={{
                                    py: 1.5,
                                    borderRadius: 2,
                                    fontSize: "1rem",
                                    fontWeight: 600,
                                    textTransform: "none",
                                    background: "linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%)",
                                    color: 'var(--brand-primary-contrast)',
                                    boxShadow: "0 4px 15px rgba(var(--brand-primary-rgb), 0.4)",
                                    transition: "all 0.3s ease",
                                    "&:hover": {
                                        background: "linear-gradient(135deg, var(--brand-secondary) 0%, var(--brand-primary) 100%)",
                                        boxShadow: "0 6px 20px rgba(var(--brand-primary-rgb), 0.5)",
                                        transform: "translateY(-2px)",
                                    },
                                    "&:active": {
                                        transform: "translateY(0)",
                                    },
                                    "&.Mui-disabled": {
                                        background: "rgba(var(--brand-primary-rgb), 0.3)",
                                        color: "rgba(0, 0, 0, 0.5)",
                                    },
                                }}
                            >
                                {isLoading ? (
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                        <CircularProgress size={20} sx={{ color: 'var(--brand-primary-contrast)' }} />
                                        <span>{t("auth.forgotPassword.sending")}</span>
                                    </Box>
                                ) : (
                                    <span>{t("auth.forgotPassword.sendCode")}</span>
                                )}
                            </Button>

                            {/* Login Redirect */}
                            <Typography
                                variant="body2"
                                sx={{ color: "var(--brand-text)", opacity: 0.8, mt: 2, textAlign: 'center' }}
                            >
                                {t("auth.forgotPassword.rememberPassword")}{" "}
                                <Link
                                    href="/admin-panel/login"
                                    underline="hover"
                                    sx={{
                                        color: "var(--brand-primary)",
                                        fontWeight: 700,
                                        "&:hover": {
                                            color: "var(--brand-secondary)",
                                        },
                                    }}
                                >
                                    {t("auth.forgotPassword.login")}
                                </Link>
                            </Typography>
                        </Box>
                    </Paper>
                </Slide>
            </Fade>
        </Container>
        </Box>
    );
};

export default AdminForgotPassword;