import { useState, useEffect } from 'react';
import { AppBar, Toolbar, Box, Button, Container, Typography, IconButton } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const navLinks = [
    { title: 'Social', href: '#social' },
    { title: 'Redes Sociales', href: '#redes' },
    { title: 'Rangos', href: '#rangos' },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu when location changes
    useEffect(() => {
        setMobileOpen(false);
    }, [location]);

    const handleNavClick = (href: string) => {
        setMobileOpen(false);
        if (location.pathname !== '/') {
            navigate('/', { state: { target: href } });
        } else {
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <>
            <AppBar
                position="fixed"
                sx={{
                    background: isScrolled
                        ? 'linear-gradient(90deg, rgba(139, 30, 30, 0.95) 0%, rgba(184, 134, 11, 0.95) 100%)'
                        : 'transparent',
                    boxShadow: isScrolled ? '0 4px 30px rgba(0, 0, 0, 0.5)' : 'none',
                    backdropFilter: isScrolled ? 'blur(10px)' : 'none',
                    transition: 'all 0.5s ease-in-out',
                    borderBottom: isScrolled ? '1px solid rgba(244, 196, 26, 0.3)' : 'none',
                    zIndex: 1301, // Above mobile menu
                }}
            >
                <Container maxWidth="xl">
                    <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', height: { xs: 70, md: 80 } }}>
                        {/* LOGO LEFT */}
                        <Box
                            sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1 }}
                            onClick={() => navigate('/')}
                        >
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Typography
                                    variant="h5"
                                    sx={{
                                        fontWeight: 900,
                                        letterSpacing: 2,
                                        color: isScrolled ? 'white' : '#F4C41A',
                                        textShadow: isScrolled ? 'none' : '0 0 10px rgba(244,196,26,0.5)',
                                        fontSize: { xs: '1.2rem', md: '1.5rem' }
                                    }}
                                >
                                    MINE<span style={{ color: isScrolled ? '#333' : 'white' }}>JP</span>
                                </Typography>
                            </motion.div>
                        </Box>

                        {/* LINKS MIDDLE (Desktop) */}
                        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4 }}>
                            {navLinks.map((link) => (
                                <motion.div
                                    key={link.title}
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Button
                                        onClick={() => handleNavClick(link.href)}
                                        sx={{
                                            color: 'white',
                                            fontWeight: 600,
                                            fontSize: '0.9rem',
                                            letterSpacing: 1,
                                            position: 'relative',
                                            '&::after': {
                                                content: '""',
                                                position: 'absolute',
                                                bottom: 5,
                                                left: '10%',
                                                width: 0,
                                                height: '2px',
                                                background: isScrolled ? 'white' : '#F4C41A',
                                                transition: 'width 0.3s ease',
                                            },
                                            '&:hover::after': {
                                                width: '80%',
                                            },
                                        }}
                                    >
                                        {link.title}
                                    </Button>
                                </motion.div>
                            ))}
                        </Box>

                        {/* AUTH RIGHT (Desktop) */}
                        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    onClick={() => navigate('/login')}
                                    sx={{
                                        color: 'white',
                                        fontWeight: 700,
                                        border: '1px solid rgba(255,255,255,0.3)',
                                        borderRadius: '4px',
                                        px: 2,
                                        '&:hover': {
                                            borderColor: 'white',
                                            background: 'rgba(255,255,255,0.1)',
                                        }
                                    }}
                                >
                                    Iniciar Sesión
                                </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    onClick={() => navigate('/register')}
                                    variant="contained"
                                    sx={{
                                        bgcolor: isScrolled ? '#333' : '#F4C41A',
                                        color: 'white',
                                        fontWeight: 700,
                                        px: 3,
                                        '&:hover': {
                                            bgcolor: isScrolled ? '#111' : '#F4C41A',
                                            opacity: 0.9
                                        }
                                    }}
                                >
                                    Registrarse
                                </Button>
                            </motion.div>
                        </Box>

                        {/* HAMBURGER (Mobile) */}
                        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                            <IconButton
                                onClick={() => setMobileOpen(!mobileOpen)}
                                sx={{ color: 'white' }}
                            >
                                {mobileOpen ? <CloseIcon sx={{ fontSize: 32 }} /> : <MenuIcon sx={{ fontSize: 32 }} />}
                            </IconButton>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>

            {/* FULL SCREEN MOBILE MENU */}
            <AnimatePresence mode="wait">
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            width: '100vw',
                            height: '100vh',
                            background: 'rgba(5, 5, 5, 0.98)',
                            backdropFilter: 'blur(20px)',
                            zIndex: 1300,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '2.5rem',
                            padding: '2rem'
                        }}
                    >
                        {/* NAV LINKS */}
                        {navLinks.map((link, idx) => (
                            <motion.div
                                key={link.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + idx * 0.1, duration: 0.5 }}
                            >
                                <Typography
                                    variant="h3"
                                    onClick={() => handleNavClick(link.href)}
                                    sx={{
                                        color: 'white',
                                        fontWeight: 900,
                                        letterSpacing: 6,
                                        cursor: 'pointer',
                                        textAlign: 'center',
                                        fontSize: { xs: '2rem', sm: '3rem' },
                                        textTransform: 'uppercase',
                                        fontFamily: "'Cinzel', serif",
                                        '&:hover': {
                                            color: '#F4C41A',
                                            textShadow: '0 0 30px rgba(244,196,26,0.6)'
                                        }
                                    }}
                                >
                                    {link.title}
                                </Typography>
                            </motion.div>
                        ))}

                        <Box sx={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, transparent, #8B1E1E, transparent)', my: 1 }} />

                        {/* AUTH BUTTONS */}
                        <Box sx={{ width: '100%', maxWidth: '320px', display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Button
                                    fullWidth
                                    onClick={() => navigate('/login')}
                                    sx={{
                                        color: 'white',
                                        fontSize: '1.2rem',
                                        fontWeight: 700,
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        borderRadius: '4px',
                                        py: 2,
                                        '&:hover': {
                                            background: 'rgba(255,255,255,0.05)',
                                            borderColor: 'white'
                                        }
                                    }}
                                >
                                    Iniciar Sesión
                                </Button>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                            >
                                <Button
                                    fullWidth
                                    variant="contained"
                                    onClick={() => navigate('/register')}
                                    sx={{
                                        bgcolor: '#8B1E1E',
                                        color: 'white',
                                        fontSize: '1.2rem',
                                        fontWeight: 800,
                                        borderRadius: '4px',
                                        py: 2,
                                        boxShadow: '0 0 20px rgba(139,30,30,0.4)',
                                        '&:hover': {
                                            bgcolor: '#A52A2A',
                                            boxShadow: '0 0 30px rgba(139,30,30,0.6)'
                                        }
                                    }}
                                >
                                    Registrarse
                                </Button>
                            </motion.div>
                        </Box>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
