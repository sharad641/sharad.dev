import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Rocket, TrendingUp, Zap, Code,
    CheckCircle2, HelpCircle, Calendar, Hash, AlignLeft, Layers
} from 'lucide-react';
import { database } from '../firebase';
import { ref, push } from 'firebase/database';
import { useAuth } from './AuthContext';

interface ProjectRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ProjectRequestModal: React.FC<ProjectRequestModalProps> = ({ isOpen, onClose }) => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        projectType: 'MVP Development', // Default selection
        currentPhase: 'Discovery'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const projectTypes = [
        {
            id: 'MVP Development',
            title: 'MVP Build',
            icon: Rocket,
            color: 'indigo',
            desc: '0 to 1 Product'
        },
        {
            id: 'System Scaling',
            title: 'Scaling',
            icon: TrendingUp,
            color: 'emerald',
            desc: 'High-Load Arch'
        },
        {
            id: 'AI Integration',
            title: 'AI / RAG',
            icon: Zap,
            color: 'violet',
            desc: 'Intelligent Agents'
        },
        {
            id: 'Tech Audit',
            title: 'Audit',
            icon: Code,
            color: 'zinc',
            desc: 'Code Review'
        }
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setIsSubmitting(true);
        try {
            await push(ref(database, 'projects'), {
                name: formData.name,
                description: formData.description,
                projectType: formData.projectType,
                currentPhase: formData.currentPhase,
                userId: user.uid,
                status: 'Initializing',
                progress: 0,
                lastUpdate: new Date().toISOString(),
                paymentStatus: 'Pending',
                paymentAmount: 0
            });
            onClose();
            // Reset form
            setFormData({
                name: '',
                description: '',
                projectType: 'MVP Development',
                currentPhase: 'Discovery'
            });
        } catch (error) {
            console.error("Error creating project:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl">
                {/* Background ambient glow */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-4xl bg-[#09090b]/90 border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] backdrop-blur-3xl ring-1 ring-white/5"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between px-8 py-6 border-b border-white/5 bg-white/[0.02]">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
                                <Rocket className="w-6 h-6 text-indigo-400" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white tracking-tight">Initialize Mission</h2>
                                <p className="text-xs text-zinc-500 font-mono tracking-widest uppercase flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                    System Ready
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-full hover:bg-white/5 text-zinc-500 hover:text-white transition-all"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-10 relative">
                        <form id="request-form" onSubmit={handleSubmit} className="space-y-8">

                            {/* Project Identity Section */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                                        <Hash className="w-3 h-3" /> Project Codename
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-zinc-700 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all font-medium"
                                        placeholder="e.g. Project Helios"
                                        required
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                                        <Layers className="w-3 h-3" /> Initial Phase
                                    </label>
                                    <div className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-zinc-400 font-mono text-sm flex items-center justify-between cursor-not-allowed">
                                        <span>Discovery & Planning</span>
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500/50" />
                                    </div>
                                </div>
                            </div>

                            {/* Protocol Selection (Grid) */}
                            <div className="space-y-4">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                                    <Zap className="w-3 h-3" /> Engagement Protocol
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {projectTypes.map((type) => (
                                        <button
                                            key={type.id}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, projectType: type.id })}
                                            className={`relative p-4 rounded-xl border text-left transition-all duration-300 group overflow-hidden ${formData.projectType === type.id
                                                    ? `bg-${type.color}-500/10 border-${type.color}-500/50 shadow-[0_0_20px_rgba(var(--${type.color}-500),0.2)]`
                                                    : 'bg-black/40 border-white/5 hover:bg-white/5 hover:border-white/10'
                                                }`}
                                        >
                                            <div className={`mb-3 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${formData.projectType === type.id ? `bg-${type.color}-500 text-white` : 'bg-white/5 text-zinc-500 group-hover:text-white'
                                                }`}>
                                                <type.icon className="w-4 h-4" />
                                            </div>
                                            <div className={`text-sm font-bold mb-1 transition-colors ${formData.projectType === type.id ? 'text-white' : 'text-zinc-400 group-hover:text-white'}`}>
                                                {type.title}
                                            </div>
                                            <div className="text-[10px] text-zinc-600 font-medium leading-tight">
                                                {type.desc}
                                            </div>

                                            {/* Active Glow */}
                                            {formData.projectType === type.id && (
                                                <div className={`absolute inset-0 bg-${type.color}-500/5 animate-pulse rounded-xl pointer-events-none`}></div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Mission Brief */}
                            <div className="space-y-4">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                                    <AlignLeft className="w-3 h-3" /> Mission Brief
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl p-5 text-white placeholder-zinc-700 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all h-32 resize-none leading-relaxed custom-scrollbar"
                                    placeholder="Describe your objectives, requirements, and target timeline..."
                                    required
                                />
                            </div>

                        </form>
                    </div>

                    {/* Footer */}
                    <div className="p-6 md:px-10 md:py-8 bg-black/40 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 backdrop-blur-md">
                        <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono hidden md:flex">
                            <HelpCircle className="w-4 h-4" />
                            <span>Estimated Response: &lt; 24 Hours</span>
                        </div>
                        <div className="flex w-full md:w-auto gap-4">
                            <button
                                onClick={onClose}
                                className="flex-1 md:flex-none px-6 py-3 rounded-xl text-zinc-400 font-medium hover:text-white hover:bg-white/5 transition-all text-sm"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    const form = document.getElementById('request-form') as HTMLFormElement;
                                    if (form) form.requestSubmit();
                                }}
                                disabled={isSubmitting}
                                className="flex-1 md:flex-none px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 text-sm group disabled:opacity-70 disabled:hover:scale-100"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Initializing...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Launch Mission</span>
                                        <Rocket className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ProjectRequestModal;
