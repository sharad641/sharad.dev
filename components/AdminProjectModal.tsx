import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Save, Github, Globe, Percent, Activity,
    User, Folder, Calendar, DollarSign,
    CreditCard, Hash, AlignLeft, Shield,
    Rocket, TrendingUp, Zap, Code, ArrowLeft,
    CheckCircle2, HelpCircle
} from 'lucide-react';

interface Project {
    id?: string;
    userId: string;
    name: string;
    status: 'Initializing' | 'In Progress' | 'Review' | 'Deployed';
    progress: number;
    lastUpdate: string;
    repoUrl?: string;
    demoUrl?: string;
    description?: string;
    clientEmail?: string;
    currentPhase?: string;
    paymentAmount?: number;
    paymentStatus?: 'Pending' | 'Paid';
    projectType?: string; // New field for the type selection
}

interface AdminProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: Partial<Project> | null;
    onSave: (project: Partial<Project>) => Promise<void>;
    users: { [key: string]: any };
}

const AdminProjectModal: React.FC<AdminProjectModalProps> = ({ isOpen, onClose, project, onSave, users }) => {
    const [step, setStep] = useState<'selection' | 'details'>('selection');
    const [formData, setFormData] = useState<Partial<Project>>({
        name: '',
        status: 'Initializing',
        progress: 0,
        userId: '',
        repoUrl: '',
        demoUrl: '',
        description: '',
        currentPhase: 'Discovery',
        paymentAmount: 0,
        paymentStatus: 'Pending',
        projectType: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Reset state when modal opens/closes or project changes
    useEffect(() => {
        if (isOpen) {
            if (project?.id) {
                // If editing, skip selection and go straight to details
                setFormData({ ...project });
                setStep('details');
            } else {
                // If new, start at selection
                setStep('selection');
                setFormData({
                    name: '',
                    status: 'Initializing',
                    progress: 0,
                    userId: '',
                    repoUrl: '',
                    demoUrl: '',
                    description: '',
                    currentPhase: 'Discovery',
                    paymentAmount: 0,
                    paymentStatus: 'Pending',
                    projectType: ''
                });
            }
        }
    }, [project, isOpen]);

    const handleTypeSelect = (type: string, presetDescription: string) => {
        setFormData(prev => ({
            ...prev,
            projectType: type,
            // Only set description if empty
            description: prev.description || presetDescription,
            name: prev.name || `${type} Protocol`
        }));
        setStep('details');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await onSave(formData);
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    const projectTypes = [
        {
            id: 'MVP Development',
            title: 'MVP Development',
            subtitle: '0 to 1 Product Build',
            icon: Rocket,
            color: 'indigo',
            desc: 'Rapid development of Minimum Viable Product focusing on core value proposition.'
        },
        {
            id: 'System Scaling',
            title: 'System Scaling',
            subtitle: 'High-Load Architecture',
            icon: TrendingUp,
            color: 'emerald',
            desc: 'Optimization and architectural restructuring for high-traffic environments.'
        },
        {
            id: 'AI Integration',
            title: 'AI Integration',
            subtitle: 'Agents & RAG Systems',
            icon: Zap,
            color: 'violet',
            desc: 'Implementation of advanced AI agents and Retrieval-Augmented Generation flows.'
        },
        {
            id: 'Tech Audit',
            title: 'Tech Audit',
            subtitle: 'Codebase Review',
            icon: Code,
            color: 'zinc',
            desc: 'Comprehensive analysis of existing codebase, security, and performance.'
        }
    ];

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
                {/* Background ambient glow */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]"></div>
                </div>

                <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative w-full max-w-5xl bg-[#09090b] border border-white/5 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-8 border-b border-white/5">
                        <div className="flex items-center gap-4">
                            {step === 'details' && !project?.id && (
                                <button
                                    onClick={() => setStep('selection')}
                                    className="p-2 -ml-2 rounded-full hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                            )}
                            <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                                <Calendar className="w-6 h-6 text-indigo-400" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white tracking-tight">Strategy Session</h2>
                                <p className="text-sm text-zinc-500 font-mono tracking-widest uppercase">
                                    {step === 'selection' ? 'Select Protocol' : 'Configure Parameters'}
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
                    <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                        <AnimatePresence mode="wait">
                            {step === 'selection' ? (
                                <motion.div
                                    key="selection"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="p-8 md:p-12"
                                >
                                    <h3 className="text-xl text-zinc-300 font-light mb-8">Initialize Conversation Protocol:</h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {projectTypes.map((type) => (
                                            <motion.button
                                                key={type.id}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={() => handleTypeSelect(type.title, type.desc)}
                                                className={`group relative p-8 rounded-3xl border border-white/5 bg-zinc-900/50 hover:bg-zinc-900 text-left transition-all hover:border-${type.color}-500/50 overflow-hidden`}
                                            >
                                                <div className={`absolute top-0 right-0 p-32 bg-${type.color}-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-${type.color}-500/10 transition-colors`}></div>

                                                <div className="relative z-10 flex flex-col h-full">
                                                    <div className={`w-12 h-12 rounded-2xl bg-${type.color}-500/10 flex items-center justify-center mb-6 text-${type.color}-400 group-hover:scale-110 transition-transform duration-500`}>
                                                        <type.icon className="w-6 h-6" />
                                                    </div>

                                                    <h4 className="text-xl font-bold text-white mb-2 group-hover:text-${type.color}-400 transition-colors">
                                                        {type.title}
                                                    </h4>
                                                    <p className="text-sm text-zinc-500 font-medium mb-1">
                                                        {type.subtitle}
                                                    </p>
                                                </div>
                                            </motion.button>
                                        ))}
                                    </div>

                                    <div className="mt-8 flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 w-fit">
                                        <HelpCircle className="w-5 h-5 text-zinc-500" />
                                        <span className="text-sm text-zinc-400">Need a custom protocol? <button className="text-white underline decoration-zinc-700 hover:decoration-white underline-offset-4 transition-all" onClick={() => handleTypeSelect('Custom', '')}>Configure manually</button></span>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="details"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="p-8 md:p-12"
                                >
                                    <form id="details-form" onSubmit={handleSubmit} className="space-y-12 max-w-4xl mx-auto">

                                        {/* Core Info */}
                                        <section className="space-y-6">
                                            <div className="flex items-center gap-4 mb-8">
                                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white border border-white/10 font-mono">01</div>
                                                <h3 className="text-xl text-white font-medium">Core Configuration</h3>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div className="space-y-3">
                                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Targeted Client</label>
                                                    <select
                                                        value={formData.userId}
                                                        onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                                                        className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-lg"
                                                        required
                                                    >
                                                        <option value="" className="bg-zinc-900 text-zinc-500">Select Client...</option>
                                                        {Object.entries(users).map(([id, user]: [string, any]) => (
                                                            <option key={id} value={id} className="bg-zinc-900 text-white">
                                                                {user.displayName || user.email}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className="space-y-3">
                                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Project Codename</label>
                                                    <input
                                                        type="text"
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                        className="w-full bg-transparent border-b border-white/10 py-3 text-white placeholder-zinc-700 focus:outline-none focus:border-indigo-500 transition-colors text-lg"
                                                        placeholder="Enter designation..."
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Mission Brief</label>
                                                <textarea
                                                    value={formData.description}
                                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                                    className="w-full bg-white/[0.02] border border-white/5 rounded-xl p-4 text-white placeholder-zinc-700 focus:outline-none focus:border-indigo-500/50 transition-colors h-32 resize-none leading-relaxed"
                                                    placeholder="Enter detailed protocol description..."
                                                />
                                            </div>
                                        </section>

                                        {/* Status & Financials */}
                                        <section className="space-y-6">
                                            <div className="flex items-center gap-4 mb-8">
                                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white border border-white/10 font-mono">02</div>
                                                <h3 className="text-xl text-white font-medium">Operational & Financial</h3>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                {/* Status Column */}
                                                <div className="space-y-6">
                                                    <div className="space-y-3">
                                                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Current Phase</label>
                                                        <input
                                                            type="text"
                                                            value={formData.currentPhase}
                                                            onChange={(e) => setFormData({ ...formData, currentPhase: e.target.value })}
                                                            className="w-full bg-transparent border-b border-white/10 py-3 text-white placeholder-zinc-700 focus:outline-none focus:border-purple-500 transition-colors"
                                                            placeholder="e.g. Discovery"
                                                        />
                                                    </div>

                                                    <div className="space-y-3">
                                                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex justify-between">
                                                            <span>Progress</span>
                                                            <span className="text-white">{formData.progress}%</span>
                                                        </label>
                                                        <input
                                                            type="range"
                                                            min="0"
                                                            max="100"
                                                            value={formData.progress}
                                                            onChange={(e) => setFormData({ ...formData, progress: parseInt(e.target.value) })}
                                                            className="w-full h-1 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-indigo-500"
                                                        />
                                                    </div>
                                                </div>

                                                {/* Financial Column */}
                                                <div className="p-6 rounded-2xl bg-black/40 border border-white/5 space-y-6">
                                                    <div className="space-y-3">
                                                        <label className="text-xs font-bold text-emerald-500/80 uppercase tracking-wider">Transaction Value (INR)</label>
                                                        <div className="flex items-center gap-2 relative">
                                                            <DollarSign className="w-5 h-5 text-emerald-500 absolute left-0" />
                                                            <input
                                                                type="number"
                                                                value={formData.paymentAmount}
                                                                onChange={(e) => setFormData({ ...formData, paymentAmount: parseInt(e.target.value) })}
                                                                className="w-full bg-transparent border-b border-emerald-500/20 py-2 pl-8 text-white placeholder-emerald-900/30 focus:outline-none focus:border-emerald-500 transition-colors font-mono text-lg"
                                                                placeholder="0.00"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="space-y-3">
                                                        <label className="text-xs font-bold text-emerald-500/80 uppercase tracking-wider">Payment Status</label>
                                                        <div className="flex gap-2">
                                                            {['Pending', 'Paid'].map((st) => (
                                                                <button
                                                                    key={st}
                                                                    type="button"
                                                                    onClick={() => setFormData({ ...formData, paymentStatus: st as any })}
                                                                    className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all ${formData.paymentStatus === st
                                                                            ? 'bg-emerald-500 text-black border-emerald-500'
                                                                            : 'bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-700'
                                                                        }`}
                                                                >
                                                                    {st}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </section>

                                        {/* Links */}
                                        <section className="space-y-6">
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white border border-white/10 font-mono">03</div>
                                                <h3 className="text-xl text-white font-medium">Uplinks</h3>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div className="space-y-3">
                                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Repository</label>
                                                    <input
                                                        type="url"
                                                        value={formData.repoUrl}
                                                        onChange={(e) => setFormData({ ...formData, repoUrl: e.target.value })}
                                                        className="w-full bg-transparent border-b border-white/10 py-3 text-white placeholder-zinc-700 focus:outline-none focus:border-indigo-500 transition-colors font-mono text-sm"
                                                        placeholder="https://github.com/..."
                                                    />
                                                </div>
                                                <div className="space-y-3">
                                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Deployment</label>
                                                    <input
                                                        type="url"
                                                        value={formData.demoUrl}
                                                        onChange={(e) => setFormData({ ...formData, demoUrl: e.target.value })}
                                                        className="w-full bg-transparent border-b border-white/10 py-3 text-white placeholder-zinc-700 focus:outline-none focus:border-purple-500 transition-colors font-mono text-sm"
                                                        placeholder="https://..."
                                                    />
                                                </div>
                                            </div>
                                        </section>

                                    </form>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Footer */}
                    {step === 'details' && (
                        <div className="p-6 md:p-8 bg-black/40 border-t border-white/5 flex justify-between items-center backdrop-blur-md">
                            <div className="text-xs text-zinc-500 font-mono">
                                STEP 02/02 : CONFIGURATION
                            </div>
                            <div className="flex gap-4">
                                <button
                                    onClick={onClose}
                                    className="px-6 py-3 rounded-xl text-zinc-400 font-medium hover:text-white transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        const form = document.getElementById('details-form') as HTMLFormElement;
                                        if (form) form.requestSubmit();
                                    }}
                                    disabled={isSubmitting}
                                    className="px-8 py-3 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center gap-2"
                                >
                                    {isSubmitting ? 'Initializing...' : 'Confirm Protocol'}
                                    <CheckCircle2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default AdminProjectModal;
