import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Check, Smartphone, Globe, Layout, Database, Zap, Shield, ArrowRight, X } from 'lucide-react';
import MagneticButton from './MagneticButton';

const PLATFORMS = [
    { id: 'web', label: 'Web App', icon: Globe, basePrice: 3000 },
    { id: 'mobile', label: 'Mobile App', icon: Smartphone, basePrice: 4000 },
    { id: 'landing', label: 'Landing Page', icon: Layout, basePrice: 1500 },
];

const FEATURES = [
    { id: 'auth', label: 'User Login / Auth', price: 500, icon: Shield },
    { id: 'db', label: 'Database / CMS', price: 800, icon: Database },
    { id: 'payments', label: 'Payments (Stripe)', price: 600, icon: Zap },
    { id: 'ai', label: 'AI Integration', price: 1200, icon: Zap },
    { id: 'chat', label: 'Live Chat', price: 700, icon: Zap },
];

const CostEstimator: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

    const toggleFeature = (id: string) => {
        setSelectedFeatures(prev =>
            prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
        );
    };

    const calculateTotal = () => {
        let total = 0;
        if (selectedPlatform) {
            total += PLATFORMS.find(p => p.id === selectedPlatform)?.basePrice || 0;
        }
        selectedFeatures.forEach(f => {
            total += FEATURES.find(feat => feat.id === f)?.price || 0;
        });
        return total;
    };

    const total = calculateTotal();

    return (
        <>
            {/* Floating Trigger Button */}
            <motion.button
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 left-6 z-40 px-6 py-3 bg-white text-black font-bold rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform flex items-center gap-2 group hidden lg:flex"
            >
                <Calculator className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Estimate Project</span>
            </motion.button>

            {/* Modal Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
                        onClick={(e) => {
                            if (e.target === e.currentTarget) setIsOpen(false);
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-zinc-900 border border-white/10 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
                        >
                            {/* Left: Interactive Configurator */}
                            <div className="flex-1 p-8 overflow-y-auto">
                                <div className="flex justify-between items-center mb-8">
                                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                        <Calculator className="w-6 h-6 text-indigo-400" />
                                        Scope-o-matic
                                    </h2>
                                    <button onClick={() => setIsOpen(false)} className="md:hidden text-zinc-400 hover:text-white">
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                {/* Step 1: Platform */}
                                <div className="mb-8">
                                    <label className="text-sm font-mono text-zinc-500 uppercase tracking-wider mb-4 block">01 / Select Platform</label>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        {PLATFORMS.map((p) => (
                                            <button
                                                key={p.id}
                                                onClick={() => setSelectedPlatform(p.id)}
                                                className={`p-4 rounded-xl border flex flex-col items-center gap-3 transition-all ${selectedPlatform === p.id
                                                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                                                        : 'bg-zinc-800/50 border-white/5 text-zinc-400 hover:bg-zinc-800 hover:border-white/20'
                                                    }`}
                                            >
                                                <p.icon className={`w-8 h-8 ${selectedPlatform === p.id ? 'text-indigo-400' : 'text-zinc-500'}`} />
                                                <span className="font-medium text-sm">{p.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Step 2: Features */}
                                <div className="mb-8">
                                    <label className="text-sm font-mono text-zinc-500 uppercase tracking-wider mb-4 block">02 / Add Features</label>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {FEATURES.map((f) => (
                                            <button
                                                key={f.id}
                                                onClick={() => toggleFeature(f.id)}
                                                className={`p-3 rounded-xl border flex items-center justify-between transition-all ${selectedFeatures.includes(f.id)
                                                        ? 'bg-indigo-600/10 border-indigo-500/50 text-white'
                                                        : 'bg-zinc-800/30 border-white/5 text-zinc-400 hover:bg-zinc-800'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`p-2 rounded-lg ${selectedFeatures.includes(f.id) ? 'bg-indigo-500/20 text-indigo-400' : 'bg-zinc-800 text-zinc-600'}`}>
                                                        <f.icon className="w-4 h-4" />
                                                    </div>
                                                    <span className="text-sm font-medium">{f.label}</span>
                                                </div>
                                                {selectedFeatures.includes(f.id) && <Check className="w-4 h-4 text-emerald-400" />}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Right: Summary & Total */}
                            <div className="w-full md:w-80 bg-black/50 border-l border-white/10 p-8 flex flex-col justify-between backdrop-blur-xl relative">
                                <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-zinc-500 hover:text-white hidden md:block">
                                    <X className="w-5 h-5" />
                                </button>

                                <div>
                                    <h3 className="text-lg font-bold text-white mb-6">Estimate Summary</h3>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-zinc-400">Base Platform</span>
                                            <span className="text-white font-mono">{selectedPlatform ? `$${PLATFORMS.find(p => p.id === selectedPlatform)?.basePrice}` : '$0'}</span>
                                        </div>
                                        {selectedFeatures.map(fid => {
                                            const feat = FEATURES.find(f => f.id === fid);
                                            return (
                                                <div key={fid} className="flex justify-between text-sm">
                                                    <span className="text-zinc-500">+ {feat?.label}</span>
                                                    <span className="text-zinc-300 font-mono">${feat?.price}</span>
                                                </div>
                                            );
                                        })}
                                        <div className="h-px bg-white/10 my-4" />
                                        <div className="flex justify-between items-end">
                                            <span className="text-zinc-400 font-medium">Est. Total</span>
                                            <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">
                                                ${total.toLocaleString()}
                                            </span>
                                        </div>
                                        <p className="text-xs text-zinc-600 mt-2">*Rough estimate only. Final quote may vary.</p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <MagneticButton>
                                        <a
                                            href="#contact"
                                            onClick={() => setIsOpen(false)}
                                            className="w-full py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors"
                                        >
                                            Book Call to Confirm <ArrowRight className="w-4 h-4" />
                                        </a>
                                    </MagneticButton>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="w-full py-3 text-zinc-500 hover:text-white text-sm font-medium transition-colors"
                                    >
                                        Keep Exploring
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default CostEstimator;
