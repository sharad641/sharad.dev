import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Code2, Rocket, Globe, Cpu, Layers, Handshake, ChevronRight, Terminal } from 'lucide-react';
import { HERO_CONTENT } from '../constants';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import MagneticButton from './MagneticButton';
import Globe3D from './Globe';
import GridBackground from './GridBackground';
import MatrixRain from './MatrixRain';

const Hero: React.FC = () => {
    // Spotlight Effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        mouseX.set(clientX);
        mouseY.set(clientY);
    };

    // Clock
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date: Date, timeZone: string) => {
        return date.toLocaleTimeString('en-US', {
            timeZone,
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            id="hero"
            onMouseMove={handleMouseMove}
            className="relative pt-32 pb-0 lg:pt-48 lg:pb-0 overflow-hidden min-h-screen flex flex-col justify-center bg-black"
        >
            {/* Backgrounds */}
            <div className="absolute inset-0 z-0">
                <MatrixRain />
            </div>
            <GridBackground />

            {/* Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] pointer-events-none z-0" />

            {/* Spotlight Overlay */}
            <motion.div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-0"
                style={{
                    opacity: 1,
                    background: useTransform(
                        [mouseX, mouseY],
                        ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(99,102,241,0.06), transparent 40%)`
                    ),
                }}
            />

            {/* Floating Globe */}
            <div className="absolute right-[-10%] top-[15%] w-[800px] h-[800px] opacity-30 mix-blend-screen pointer-events-none lg:pointer-events-auto z-0 scale-75 lg:scale-100 grayscale hover:grayscale-0 transition-all duration-1000">
                <Globe3D />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        {/* Status Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-white/10 text-zinc-400 text-sm font-mono mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.3)] relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-indigo-500/10 -translate-x-full group-hover:animate-[scan_1.5s_ease-in-out_infinite]" />
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="relative z-10 tracking-widest text-xs uppercase font-bold">{HERO_CONTENT.badge}</span>
                            <span className="mx-2 text-white/10 relative z-10">||</span>
                            <span className="text-xs text-indigo-400 font-mono relative z-10">{formatTime(currentTime, 'Asia/Kolkata')} IST</span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-8"
                        >
                            Building <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-white animate-text-shimmer bg-[200%_auto]">Premium Digital</span> <br />
                            <span className="text-white">Experiences.</span>
                        </motion.h1>

                        {/* Subheadline */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-lg sm:text-xl text-zinc-400 max-w-xl mb-10 leading-relaxed border-l-2 border-indigo-500/30 pl-6"
                        >
                            {HERO_CONTENT.subheadline}
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-4 sm:gap-6"
                        >
                            <MagneticButton>
                                <a
                                    href="#contact"
                                    onClick={(e) => scrollToSection(e, '#contact')}
                                    className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] group relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                                    <Handshake className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                    <span className="relative z-10">{HERO_CONTENT.ctaPrimary}</span>
                                </a>
                            </MagneticButton>

                            <MagneticButton>
                                <a
                                    href="#portfolio"
                                    onClick={(e) => scrollToSection(e, '#portfolio')}
                                    className="px-8 py-4 bg-white/5 text-white font-medium rounded-full hover:bg-white/10 border border-white/10 transition-all flex items-center justify-center gap-2 backdrop-blur-sm group"
                                >
                                    {HERO_CONTENT.ctaSecondary}
                                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </a>
                            </MagneticButton>
                        </motion.div>

                        {/* Trust Metrics / Tech Stack Pills */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6, duration: 1 }}
                            className="mt-12 flex flex-wrap gap-3"
                        >
                            {['React', 'Next.js', 'Node.js', 'Firebase', 'AWS'].map((tech) => (
                                <span key={tech} className="px-3 py-1 rounded-full bg-zinc-900 border border-white/5 text-xs text-zinc-500 hover:text-indigo-400 hover:border-indigo-500/20 transition-all cursor-default flex items-center gap-2">
                                    <Terminal className="w-3 h-3 opacity-50" />
                                    {tech}
                                </span>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
