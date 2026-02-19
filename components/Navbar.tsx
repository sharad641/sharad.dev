import React, { useState, useEffect } from 'react';
import { Menu, X, Handshake, LayoutDashboard, LogIn } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { useAuth } from './AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from './MagneticButton';

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            setIsMenuOpen(false);
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const { user, signInWithGoogle } = useAuth();

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? 'py-4'
                : 'py-6'
                }`}
        >
            <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-500 ${isScrolled ? 'max-w-5xl' : ''}`}>
                <div className={`flex items-center justify-between rounded-full transition-all duration-500 ${isScrolled
                    ? 'bg-black/60 backdrop-blur-xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] px-6 py-3'
                    : 'bg-transparent px-0 py-0'
                    }`}>

                    {/* Logo */}
                    <a href="/" className="relative group z-50">
                        <span className="text-xl font-bold text-white tracking-tighter flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                                <span className="font-mono text-xs">SP</span>
                            </div>
                            <span className={`${isScrolled ? 'hidden sm:inline' : 'inline'}`}>Sharad<span className="text-zinc-500">.dev</span></span>
                        </span>
                    </a>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-1">
                        {NAV_ITEMS.map((item) => (
                            <MagneticButton key={item.label}>
                                <a
                                    href={item.href}
                                    onClick={(e) => scrollToSection(e, item.href)}
                                    className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors relative group rounded-full hover:bg-white/5"
                                >
                                    {item.label}
                                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-indigo-500 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:w-full group-hover:bg-indigo-500/50 group-hover:blur-sm h-full -z-10 bottom-0"></span>
                                </a>
                            </MagneticButton>
                        ))}
                    </div>

                    {/* Action Button (Desktop) */}
                    <div className="hidden md:flex items-center gap-4">
                        <MagneticButton>
                            <a
                                href="#contact"
                                onClick={(e) => scrollToSection(e, '#contact')}
                                className="px-6 py-2.5 text-sm font-bold text-black bg-white rounded-full hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] flex items-center gap-2 group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                                <Handshake className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                <span className="relative z-10">Hire Me</span>
                            </a>
                        </MagneticButton>

                        {user ? (
                            <a
                                href="/dashboard"
                                className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white hover:border-indigo-500/50 hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all"
                                title="Dashboard"
                            >
                                <LayoutDashboard className="w-4 h-4" />
                            </a>
                        ) : (
                            <button
                                onClick={signInWithGoogle}
                                className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white hover:border-white/30 transition-all"
                                title="Login"
                            >
                                <LogIn className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white transition-all z-50"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: '100vh' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="md:hidden fixed inset-0 bg-black/95 backdrop-blur-2xl z-40 flex flex-col pt-24 px-6"
                    >
                        <div className="space-y-2">
                            {NAV_ITEMS.map((item, index) => (
                                <motion.a
                                    key={item.label}
                                    href={item.href}
                                    onClick={(e) => scrollToSection(e, item.href)}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="block text-4xl font-bold text-zinc-500 hover:text-white transition-colors py-2 tracking-tight"
                                >
                                    {item.label}
                                </motion.a>
                            ))}
                        </div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="mt-auto mb-10 space-y-4"
                        >
                            <a
                                href="#contact"
                                onClick={(e) => scrollToSection(e, '#contact')}
                                className="w-full py-4 text-center font-bold text-black bg-white rounded-2xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 text-lg shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                            >
                                <Handshake className="w-5 h-5" /> Hire Me
                            </a>
                            {user ? (
                                <a
                                    href="/dashboard"
                                    className="w-full py-4 text-center font-bold text-white bg-zinc-900 border border-white/10 rounded-2xl hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                                >
                                    <LayoutDashboard className="w-5 h-5" /> Dashboard
                                </a>
                            ) : (
                                <button
                                    onClick={() => {
                                        signInWithGoogle();
                                        setIsMenuOpen(false);
                                    }}
                                    className="w-full py-3 text-center font-medium text-zinc-400 bg-zinc-900 rounded-xl hover:text-white transition-colors flex items-center justify-center gap-2"
                                >
                                    <LogIn className="w-4 h-4" /> Login
                                </button>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
