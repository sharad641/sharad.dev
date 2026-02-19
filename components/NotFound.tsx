import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, ArrowLeft, Mail, FileQuestion } from 'lucide-react';

const NotFound: React.FC = () => {
    const navigate = useNavigate();
    const [countdown, setCountdown] = useState(10);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    navigate('/');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [navigate]);

    const popularPages = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Dashboard', path: '/dashboard', icon: FileQuestion },
        { name: 'Contact', path: '/#contact', icon: Mail },
    ];

    return (
        <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center p-4">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-orange-500/5 to-pink-500/5"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>

            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

            <div className="relative z-10 max-w-2xl w-full text-center">
                {/* 404 Glitch Effect */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring' }}
                    className="mb-8"
                >
                    <div className="relative inline-block">
                        <h1 className="text-[12rem] md:text-[16rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-pink-500 leading-none select-none">
                            404
                        </h1>
                        {/* Glitch layers */}
                        <h1 className="absolute top-0 left-0 text-[12rem] md:text-[16rem] font-black text-red-500 opacity-20 blur-sm animate-pulse leading-none select-none">
                            404
                        </h1>
                    </div>
                </motion.div>

                {/* Error Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-8"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Page Not Found
                    </h2>
                    <p className="text-lg text-zinc-400 mb-2">
                        Looks like you've ventured into uncharted territory.
                    </p>
                    <p className="text-sm text-zinc-500">
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                </motion.div>

                {/* Auto-redirect counter */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mb-8 p-4 bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl inline-block"
                >
                    <p className="text-zinc-400 text-sm">
                        Redirecting to home in{' '}
                        <span className="text-white font-bold text-lg">{countdown}</span> seconds
                    </p>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
                >
                    <button
                        onClick={() => navigate('/')}
                        className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/50"
                    >
                        <Home className="w-5 h-5" />
                        Back to Home
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Go Back
                    </button>
                </motion.div>

                {/* Popular Pages */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="bg-zinc-900/30 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                >
                    <h3 className="text-white font-bold text-lg mb-4 flex items-center justify-center gap-2">
                        <Search className="w-5 h-5 text-indigo-400" />
                        Try These Instead
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {popularPages.map((page, index) => {
                            const Icon = page.icon;
                            return (
                                <motion.button
                                    key={page.path}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.9 + index * 0.1 }}
                                    onClick={() => navigate(page.path)}
                                    className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/50 rounded-xl transition-all group"
                                >
                                    <Icon className="w-6 h-6 text-zinc-400 group-hover:text-indigo-400 mx-auto mb-2 transition-colors" />
                                    <p className="text-white font-medium text-sm">{page.name}</p>
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Support Message */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="text-zinc-600 text-sm mt-8"
                >
                    Still lost? <a href="/#contact" className="text-indigo-400 hover:text-indigo-300 transition-colors">Contact support</a>
                </motion.p>
            </div>
        </div>
    );
};

export default NotFound;
