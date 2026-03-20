import React, { useState, useEffect } from 'react';
import { Mail, MapPin, CheckCircle2, ArrowRight, X, Calendar, Clock, ChevronRight, Zap, Code, TrendingUp, ChevronLeft, Check, HelpCircle, MessageCircle } from 'lucide-react';
import MagicBorder from './MagicBorder';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from './MagneticButton';
import { database } from '../firebase';
import { ref, push, onValue } from 'firebase/database';

import { useAuth } from './AuthContext';

const Contact: React.FC = () => {
    const { user, signInWithGoogle } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [step, setStep] = useState(1);
    const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [formData, setFormData] = useState({ name: '', email: '', company: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Auto-fill from Auth
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.displayName || '',
                email: user.email || ''
            }));
        }
    }, [user]);

    // Live Availability State
    const [availability, setAvailability] = useState("Systems Online: Accepting New Projects");

    useEffect(() => {
        const availabilityRef = ref(database, 'system/availability');
        const unsubscribe = onValue(availabilityRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                setAvailability(data);
            }
        });
        return () => unsubscribe();
    }, []);

    const topics = [
        { id: 'mvp', label: 'MVP Development', icon: RocketIcon, desc: '0 to 1 Product Build' },
        { id: 'scale', label: 'System Scaling', icon: TrendingUp, desc: 'High-Load Architecture' },
        { id: 'ai', label: 'AI Integration', icon: Zap, desc: 'Agents & RAG Systems' },
        { id: 'audit', label: 'Tech Audit', icon: Code, desc: 'Codebase Review' },
        { id: 'other', label: 'Other', icon: HelpCircle, desc: 'Custom Request / Partnership' },
    ];

    const timeSlots = ['10:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'];

    // Generate next 3 days
    const dates = Array.from({ length: 3 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i + 1);
        return {
            day: d.toLocaleDateString('en-US', { weekday: 'short' }),
            date: d.getDate(),
            full: d.toISOString().split('T')[0]
        };
    });

    const handleNext = () => {
        if (step < 3) setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await push(ref(database, 'bookings'), {
                topic: selectedTopic,
                date: selectedDate,
                time: selectedTime,
                name: formData.name,
                email: formData.email,
                company: formData.company,
                timestamp: new Date().toISOString(),
                userId: user?.uid || null,
                photoURL: user?.photoURL || null,
                status: 'Pending'
            });

            setStep(4); // Success state
            setTimeout(() => {
                setIsModalOpen(false);
                setStep(1);
                setSelectedTopic(null);
                setSelectedDate(null);
                setSelectedTime(null);
                setFormData({ name: '', email: '', company: '' });
            }, 3000);
        } catch (e: any) {
            console.error("Error adding document: ", e);
            alert(`Failed to submit: ${e.message}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Reset flow when modal closes
    useEffect(() => {
        if (!isModalOpen) {
            const timer = setTimeout(() => {
                setStep(1);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [isModalOpen]);

    return (
        <section id="contact" className="py-32 bg-black relative overflow-hidden bg-grid-white/[0.02]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                {/* Left Column: Copy & Actions */}
                <div className="relative z-10">

                    {/* Live Availability Badge */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 text-xs font-mono mb-8 backdrop-blur-sm"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                        {availability}
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-heading text-6xl md:text-8xl font-bold text-white mb-8 leading-[0.9] tracking-tighter"
                    >
                        Ready to <br />
                        <span className="text-zinc-500">Initialize?</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-zinc-400 text-lg md:text-xl mb-12 leading-relaxed max-w-xl font-light"
                    >
                        Whether you're a startup or scaling enterprise, I architect digital solutions that define industries. Global standards, zero compromise.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap gap-3 mb-12"
                    >
                        {[
                            "Full-Stack Architecture",
                            "Hyper-Responsive UI",
                            "Enterprise Security",
                            "24/7 System Ops"
                        ].map((item, i) => (
                            <div key={i} className="px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-zinc-300 text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all cursor-default flex items-center gap-2">
                                <Check className="w-3.5 h-3.5 text-indigo-400" />
                                {item}
                            </div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-5"
                    >
                        <MagneticButton>
                            <a
                                href="https://wa.me/6364060716"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-modern px-8 py-4 text-lg font-bold rounded-full transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] flex items-center justify-center gap-2 bg-white text-black hover:bg-zinc-200"
                            >
                                Start Project Inquiry
                                <ArrowRight className="w-5 h-5" />
                            </a>
                        </MagneticButton>
                        <MagneticButton>
                            <a
                                href="mailto:sharadpatil02003@gmail.com"
                                className="px-8 py-4 bg-transparent border border-white/20 text-white text-lg font-medium rounded-full hover:bg-white/5 transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
                            >
                                <Mail className="w-5 h-5" /> Transmission
                            </a>
                        </MagneticButton>
                        <MagneticButton>
                            <a
                                href="https://wa.me/6364060716"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-transparent border border-white/20 text-white text-lg font-medium rounded-full hover:bg-green-500/10 hover:border-green-500/50 transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
                            >
                                <MessageCircle className="w-5 h-5 text-green-400" /> WhatsApp
                            </a>
                        </MagneticButton>
                    </motion.div>
                </div>

                {/* Right Column: HUD Metrics (Floating) - Now Visible on Mobile */}
                <div className="relative z-10 lg:pl-10 mt-12 lg:mt-0">
                    {/* Decorative Elements - Scanning Background */}
                    <div className="absolute -inset-10 bg-[linear-gradient(transparent_1px,#fff_1px)] bg-[size:100%_20px] [mask-image:linear-gradient(to_bottom,transparent,black_40%,transparent)] opacity-5 animate-scan pointer-events-none"></div>
                    <div className="absolute -top-20 -right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-2 gap-4"
                    >
                        {/* Metric Cards */}
                        <div className="p-6 bg-zinc-900/50 border border-white/10 rounded-3xl backdrop-blur-xl hover:border-white/20 transition-all group">
                            <div className="w-10 h-10 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Zap className="w-5 h-5 text-yellow-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1 font-mono">&lt;2h</div>
                            <div className="text-zinc-500 text-xs uppercase tracking-widest">Response Latency</div>
                        </div>

                        <div className="p-6 bg-zinc-900/50 border border-white/10 rounded-3xl backdrop-blur-xl hover:border-white/20 transition-all group">
                            <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <TrendingUp className="w-5 h-5 text-green-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1 font-mono">100%</div>
                            <div className="text-zinc-500 text-xs uppercase tracking-widest">Deployment Rate</div>
                        </div>

                        <div className="p-6 bg-zinc-900/50 border border-white/10 rounded-3xl backdrop-blur-xl hover:border-white/20 transition-all group">
                            <div className="w-10 h-10 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <MapPin className="w-5 h-5 text-rose-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1 font-mono">Global</div>
                            <div className="text-zinc-500 text-xs uppercase tracking-widest">Active Region</div>
                        </div>

                        <div className="p-6 bg-zinc-900/50 border border-white/10 rounded-3xl backdrop-blur-xl hover:border-white/20 transition-all group">
                            <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Code className="w-5 h-5 text-indigo-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1 font-mono">Clean</div>
                            <div className="text-zinc-500 text-xs uppercase tracking-widest">Code Architecture</div>
                        </div>

                    </motion.div>
                </div>
            </div>

            {/* Modern Multi-Step Booking Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl"
                        onClick={() => setIsModalOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="bg-zinc-900/80 border border-white/10 w-full max-w-2xl rounded-3xl p-0 relative shadow-2xl overflow-hidden flex flex-col max-h-[90vh] backdrop-blur-2xl ring-1 ring-white/5"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
                                        {step === 4 ? <Check className="w-5 h-5 text-green-500" /> : <Calendar className="w-5 h-5 text-indigo-400" />}
                                    </div>
                                    <div>
                                        <div className="text-white font-bold text-lg tracking-tight">Strategy Session</div>
                                        <div className="text-zinc-500 text-xs uppercase tracking-widest font-mono">
                                            {step === 1 && "Select Topic"}
                                            {step === 2 && "Sync Time"}
                                            {step === 3 && "Briefing"}
                                            {step === 4 && "Protocol Initialized"}
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="text-zinc-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Progress Bar */}
                            {step < 4 && (
                                <div className="flex h-[1px] w-full bg-white/5 relative">
                                    <motion.div
                                        className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-indigo-500 to-purple-500"
                                        initial={{ width: '0%' }}
                                        animate={{ width: `${(step / 3) * 100}%` }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    />
                                    <div className="absolute inset-0 bg-indigo-500/20 blur-[2px]" style={{ width: `${(step / 3) * 100}%` }}></div>
                                </div>
                            )}

                            {/* Modal Body (Scrollable) */}
                            <div className="p-8 overflow-y-auto custom-scrollbar flex-grow bg-gradient-to-b from-transparent to-black/20">
                                <AnimatePresence mode="wait">
                                    {/* STEP 1: TOPIC SELECTION */}
                                    {step === 1 && (
                                        <motion.div
                                            key="step1"
                                            initial={{ opacity: 0, x: 10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -10 }}
                                            className="space-y-6"
                                        >
                                            <h3 className="text-xl text-white font-light mb-6">Initialize Conversation Protocol:</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {topics.map((topic) => (
                                                    <button
                                                        key={topic.id}
                                                        onClick={() => setSelectedTopic(topic.id)}
                                                        className={`p-5 rounded-2xl border text-left transition-all duration-300 group relative overflow-hidden ${selectedTopic === topic.id ? 'bg-white/[0.08] border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.1)]' : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/10'}`}
                                                    >
                                                        {selectedTopic === topic.id && (
                                                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent pointer-events-none"></div>
                                                        )}
                                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 transition-colors relative z-10 ${selectedTopic === topic.id ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 text-zinc-400 group-hover:bg-white/10 group-hover:text-white'}`}>
                                                            <topic.icon className="w-5 h-5" />
                                                        </div>
                                                        <div className={`font-medium mb-1 relative z-10 ${selectedTopic === topic.id ? 'text-white' : 'text-zinc-300'}`}>{topic.label}</div>
                                                        <div className="text-xs text-zinc-500 relative z-10">{topic.desc}</div>
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* STEP 2: DATE & TIME */}
                                    {step === 2 && (
                                        <motion.div
                                            key="step2"
                                            initial={{ opacity: 0, x: 10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -10 }}
                                            className="space-y-8"
                                        >
                                            <div>
                                                <h3 className="text-white font-medium mb-5 flex items-center gap-2">
                                                    <Calendar className="w-4 h-4 text-indigo-400" /> Select Date
                                                </h3>
                                                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x">
                                                    {dates.map((d) => (
                                                        <button
                                                            key={d.full}
                                                            onClick={() => setSelectedDate(d.full)}
                                                            className={`flex-shrink-0 w-24 p-4 rounded-2xl border text-center transition-all snap-start ${selectedDate === d.full ? 'bg-white/[0.08] border-indigo-500/50 text-white shadow-[0_0_20px_rgba(99,102,241,0.15)]' : 'bg-white/[0.02] border-white/5 text-zinc-400 hover:bg-white/[0.05]'}`}
                                                        >
                                                            <div className="text-xs uppercase tracking-wider opacity-60 mb-2 font-mono h-[30px]">{d.day}</div>
                                                            <div className="text-2xl font-bold">{d.date}</div>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <h3 className="text-white font-medium mb-5 flex items-center gap-2">
                                                    <Clock className="w-4 h-4 text-indigo-400" /> Availability (IST)
                                                </h3>
                                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                                    {timeSlots.map((time) => (
                                                        <button
                                                            key={time}
                                                            onClick={() => setSelectedTime(time)}
                                                            className={`p-3 rounded-xl border text-sm font-mono transition-all ${selectedTime === time ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/30' : 'bg-white/[0.02] border-white/5 text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200'}`}
                                                        >
                                                            {time}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* STEP 3: DETAILS FORM */}
                                    {step === 3 && (
                                        <motion.div
                                            key="step3"
                                            initial={{ opacity: 0, x: 10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -10 }}
                                            className="space-y-4"
                                        >
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-xs text-zinc-500 uppercase tracking-widest ml-1 font-mono">Your Name</label>
                                                    <input
                                                        type="text"
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all placeholder:text-zinc-800"
                                                        placeholder="John Doe"
                                                        autoFocus
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs text-zinc-500 uppercase tracking-widest ml-1 font-mono">Company</label>
                                                    <input
                                                        type="text"
                                                        value={formData.company}
                                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all placeholder:text-zinc-800"
                                                        placeholder="Acme Inc."
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs text-zinc-500 uppercase tracking-widest ml-1 font-mono">Email Address</label>
                                                <input
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all placeholder:text-zinc-800"
                                                    placeholder="john@example.com"
                                                />
                                            </div>

                                            <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5 mt-6 flex items-start gap-4">
                                                <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                                                    <Zap className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Session Summary</div>
                                                    <div className="text-sm text-white font-medium">
                                                        {topics.find(t => t.id === selectedTopic)?.label} • {selectedDate?.split('T')[0]} @ {selectedTime}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* STEP 4: SUCCESS */}
                                    {step === 4 && (
                                        <motion.div
                                            key="step4"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="flex flex-col items-center justify-center py-10 text-center"
                                        >
                                            <div className="w-24 h-24 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center mb-8 border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.2)] animate-pulse">
                                                <Check className="w-10 h-10 text-green-400" />
                                            </div>
                                            <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">System Sync Complete</h3>
                                            <p className="text-zinc-400 max-w-xs mx-auto leading-relaxed">
                                                Protocol initialized. I'll analyze your inputs and transmit a calendar uplink shortly.
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Model Footer (Navigation) */}
                            {step < 4 && (
                                <div className="p-6 border-t border-white/5 bg-black/40 backdrop-blur-md flex justify-between z-20">
                                    {step > 1 ? (
                                        <button
                                            onClick={handleBack}
                                            className="px-6 py-3 rounded-xl hover:bg-white/5 text-zinc-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium"
                                        >
                                            <ChevronLeft className="w-4 h-4" /> Back
                                        </button>
                                    ) : (
                                        <div></div>
                                    )}

                                    <button
                                        onClick={step === 3 ? handleSubmit : handleNext}
                                        disabled={(step === 1 && !selectedTopic) || (step === 2 && (!selectedDate || !selectedTime)) || isSubmitting}
                                        className={`px-8 py-3 rounded-xl flex items-center gap-2 text-sm font-bold transition-all shadow-lg ${((step === 1 && !selectedTopic) || (step === 2 && (!selectedDate || !selectedTime)) || isSubmitting)
                                            ? 'bg-white/5 text-zinc-500 cursor-not-allowed shadow-none'
                                            : 'bg-white text-black hover:bg-zinc-200 shadow-white/10 hover:shadow-white/20'
                                            }`}
                                    >
                                        {isSubmitting ? 'Syncing...' : (step === 3 ? 'Initialize' : 'Continue')}
                                        {!isSubmitting && step < 3 && <ChevronRight className="w-4 h-4" />}
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

// Simple Icon wrapper to fix the RocketIcon reference issue without modifying constants
const RocketIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>
);

export default Contact;
