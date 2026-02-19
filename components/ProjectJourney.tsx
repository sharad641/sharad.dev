import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle, Circle, Clock, Zap, ChevronRight, Calendar,
    LayoutDashboard, Flag, FileText, DollarSign, Paperclip,
    MoreVertical, ChevronLeft, Download, Shield
} from 'lucide-react';

// ... (Interfaces same as before, ensuring we keep them)
export interface Milestone {
    name: string;
    completed: boolean;
    date?: string;
    progress?: number;
}

export interface Phase {
    id: string;
    name: string;
    icon: React.ReactNode;
    status: 'completed' | 'in-progress' | 'pending';
    startDate?: string;
    endDate?: string;
    estimatedEnd?: string;
    milestones: Milestone[];
}

export interface ProjectTimeline {
    discovery: Phase;
    planning: Phase;
    development: Phase;
    testing: Phase;
    deployment: Phase;
    delivery: Phase;
    payment: Phase;
}

interface ProjectJourneyProps {
    projectName: string;
    currentPhase: string;
    progress: number;
    timeline: Partial<ProjectTimeline>;
    isAdmin?: boolean;
    onClose?: () => void;
    onPayment?: () => void;
}

const ProjectJourney: React.FC<ProjectJourneyProps> = ({
    projectName,
    currentPhase,
    progress,
    timeline,
    isAdmin = false,
    onClose,
    onPayment
}) => {
    const [activeTab, setActiveTab] = useState<'timeline' | 'financials' | 'files' | 'overview'>('timeline');
    const [selectedPhaseKey, setSelectedPhaseKey] = useState<string>(currentPhase || 'discovery');

    // ... (Phases config same as before)
    const phases: Array<{ key: keyof ProjectTimeline; label: string; emoji: string }> = [
        { key: 'discovery', label: 'Discovery', emoji: '🔍' },
        { key: 'planning', label: 'Planning', emoji: '📋' },
        { key: 'development', label: 'Development', emoji: '💻' },
        { key: 'testing', label: 'Testing', emoji: '🧪' },
        { key: 'deployment', label: 'Deployment', emoji: '🚀' },
        { key: 'delivery', label: 'Delivery', emoji: '✅' },
        { key: 'payment', label: 'Payment', emoji: '💳' }
    ];

    const getPhaseStatus = (phaseKey: string) => {
        const phase = timeline[phaseKey as keyof ProjectTimeline];
        return phase?.status || 'pending';
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'TBD';
        return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const selectedPhaseData = timeline[selectedPhaseKey as keyof ProjectTimeline];

    // Tab Content Component
    const renderContent = () => {
        const renderFinancials = () => {
            const isPaymentPending = timeline.payment?.status !== 'completed';

            return (
                <div className="h-full overflow-y-auto custom-scrollbar pr-2 space-y-6">
                    {/* Financial Overview Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Card 1: Total Value */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-500"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[50px] pointer-events-none group-hover:bg-emerald-500/20 transition-all" />
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-zinc-800/80 rounded-2xl text-emerald-400 group-hover:scale-110 transition-transform duration-500">
                                    <DollarSign className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Total Value</div>
                                    <div className="text-sm text-zinc-400">Project Budget</div>
                                </div>
                            </div>
                            <div className="text-3xl font-bold text-white tracking-tight">
                                {isPaymentPending ? '$--.--' : 'Paid'}
                            </div>
                        </motion.div>

                        {/* Card 2: Invoices */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 relative overflow-hidden group hover:border-indigo-500/30 transition-all duration-500"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[50px] pointer-events-none group-hover:bg-indigo-500/20 transition-all" />
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-zinc-800/80 rounded-2xl text-indigo-400 group-hover:scale-110 transition-transform duration-500">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Invoices</div>
                                    <div className="text-sm text-zinc-400">Billing History</div>
                                </div>
                            </div>
                            <div className="text-3xl font-bold text-white tracking-tight">
                                {isPaymentPending ? '1 Pending' : 'All Paid'}
                            </div>
                        </motion.div>

                        {/* Card 3: Status */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 relative overflow-hidden group hover:border-purple-500/30 transition-all duration-500"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[50px] pointer-events-none group-hover:bg-purple-500/20 transition-all" />
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-zinc-800/80 rounded-2xl text-purple-400 group-hover:scale-110 transition-transform duration-500">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Status</div>
                                    <div className="text-sm text-zinc-400">Payment Security</div>
                                </div>
                            </div>
                            <div className={`text-2xl font-bold tracking-tight ${isPaymentPending ? 'text-amber-400' : 'text-emerald-400'}`}>
                                {isPaymentPending ? 'Payment Due' : 'Secure'}
                            </div>
                        </motion.div>
                    </div>

                    {/* Invoice List / Payment Action */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="bg-black/20 border border-white/5 rounded-[2rem] p-8 backdrop-blur-sm relative overflow-hidden"
                    >
                        {/* Tech Corners */}
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/10 rounded-tl-xl" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/10 rounded-br-xl" />

                        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-800 border border-white/10">
                                <DollarSign className="w-4 h-4 text-zinc-400" />
                            </span>
                            Outstanding Invoices
                        </h3>

                        {isPaymentPending ? (
                            <div className="relative overflow-hidden p-1 rounded-2xl bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-indigo-500/20">
                                <div className="flex flex-col md:flex-row items-center justify-between p-6 bg-[#09090b] rounded-xl relative overflow-hidden group">

                                    {/* Background Anime */}
                                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                                    <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700"></div>

                                    <div className="relative z-10 mb-6 md:mb-0 flex items-center gap-6">
                                        <div className="hidden md:flex flex-col items-center justify-center w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 shadow-xl">
                                            <span className="text-xs text-zinc-500 font-mono">Invoice</span>
                                            <span className="text-xl font-bold text-white">01</span>
                                        </div>
                                        <div>
                                            <div className="text-xl font-bold text-white mb-1">Milestone Payment: {currentPhase}</div>
                                            <div className="flex flex-wrap items-center gap-3 text-sm">
                                                <span className="text-zinc-400 font-mono">#INV-{new Date().getFullYear()}-001</span>
                                                <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                                                <span className="text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider">Due Immediately</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
                                        <div className="text-center md:text-right">
                                            <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Amount Due</div>
                                            <div className="text-3xl font-bold text-white tracking-tight">$ TBD</div>
                                        </div>
                                        <button
                                            onClick={onPayment}
                                            className="w-full md:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 group/btn"
                                        >
                                            <Zap className="w-5 h-5 group-hover/btn:fill-white transition-colors" />
                                            <span>Pay Now</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="py-16 flex flex-col items-center justify-center text-zinc-500 border-2 border-dashed border-zinc-800 rounded-2xl bg-white/[0.02]">
                                <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mb-6 ring-1 ring-emerald-500/20">
                                    <CheckCircle className="w-10 h-10 text-emerald-500" />
                                </div>
                                <h4 className="text-white font-bold text-lg mb-2">All Caught Up!</h4>
                                <p className="text-zinc-500 text-sm max-w-xs text-center">No pending invoices. Your project is significantly funded and progressing actively.</p>
                            </div>
                        )}
                    </motion.div>
                </div>
            );
        };

        switch (activeTab) {
            case 'timeline':
                return (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
                        {/* Timeline Rail (Left) */}
                        <div className="lg:col-span-4 h-full overflow-y-auto custom-scrollbar pr-4 relative">
                            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
                            {/* Animated Scanner Effect on Rail */}
                            <div className="absolute left-6 top-0 w-0.5 h-32 bg-gradient-to-b from-transparent via-indigo-500 to-transparent animate-[scan_3s_ease-in-out_infinite]" />

                            <div className="space-y-8 relative pl-2">
                                {phases.map((phase, index) => {
                                    const status = getPhaseStatus(phase.key);
                                    const isSelected = phase.key === selectedPhaseKey;

                                    return (
                                        <div key={phase.key} className="relative pl-12 group">
                                            {/* Node */}
                                            <button
                                                onClick={() => setSelectedPhaseKey(phase.key)}
                                                className={`absolute left-0 top-0 w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all z-10 ${isSelected
                                                    ? 'bg-zinc-900 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.6)] scale-110'
                                                    : status === 'completed'
                                                        ? 'bg-zinc-900 border-emerald-500/50 text-emerald-500 opacity-60 group-hover:opacity-100'
                                                        : status === 'in-progress'
                                                            ? 'bg-zinc-900 border-indigo-500/50 text-indigo-400 animate-pulse'
                                                            : 'bg-zinc-900 border-zinc-800 text-zinc-700'
                                                    }`}
                                            >
                                                {status === 'completed' ? <CheckCircle className="w-4 h-4" /> :
                                                    status === 'in-progress' ? <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping" /> :
                                                        <span className="text-xs opacity-50">{index + 1}</span>}
                                            </button>

                                            {/* Connector Line Highlight for Active */}
                                            {isSelected && (
                                                <div className="absolute left-[19px] top-10 w-0.5 h-8 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)] z-0" />
                                            )}

                                            {/* Card */}
                                            <div
                                                onClick={() => setSelectedPhaseKey(phase.key)}
                                                className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden backdrop-blur-sm ${isSelected
                                                    ? 'bg-white/[0.03] border-indigo-500/30 shadow-lg shadow-indigo-500/5 translate-x-2'
                                                    : 'bg-transparent border-transparent hover:bg-white/[0.02]'
                                                    }`}>
                                                {/* Active Indicator Bar */}
                                                {isSelected && <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />}

                                                <h4 className={`text-sm font-bold tracking-wide flex items-center gap-2 ${isSelected ? 'text-white' : 'text-zinc-500'}`}>
                                                    <span className="opacity-70">{phase.emoji}</span> {phase.label}
                                                </h4>
                                                <div className="text-[10px] text-zinc-600 font-mono mt-1 capitalize flex items-center gap-2">
                                                    <span className={`w-1.5 h-1.5 rounded-full ${status === 'completed' ? 'bg-emerald-500' :
                                                            status === 'in-progress' ? 'bg-indigo-500 animate-pulse' :
                                                                'bg-zinc-700'
                                                        }`} />
                                                    {status.replace('-', ' ')}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Details Panel (Right - The "HUD") */}
                        <div className="lg:col-span-8 h-full overflow-y-auto custom-scrollbar pb-20">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedPhaseKey}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="bg-zinc-900/40 border border-white/10 rounded-[2rem] p-8 relative overflow-hidden h-full min-h-[400px] flex flex-col"
                                >
                                    {/* Tech HUD Corners */}
                                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-indigo-500/30 rounded-tl-2xl" />
                                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-indigo-500/30 rounded-tr-2xl" />
                                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-indigo-500/30 rounded-bl-2xl" />
                                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-indigo-500/30 rounded-br-2xl" />

                                    {/* Scanline Background */}
                                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 bg-[length:100%_4px,6px_100%] pointer-events-none opacity-20" />

                                    {/* Gradients */}
                                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

                                    <div className="relative z-10">
                                        <div className="flex items-start justify-between mb-8">
                                            <div>
                                                <div className="text-xs font-mono text-indigo-400 mb-2 uppercase tracking-widest flex items-center gap-2">
                                                    <Zap className="w-3 h-3" /> Sector {phases.findIndex(p => p.key === selectedPhaseKey) + 1}
                                                </div>
                                                <h2 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
                                                    {phases.find(p => p.key === selectedPhaseKey)?.label}
                                                </h2>
                                            </div>
                                            <div className="hidden md:block">
                                                <div className="w-24 h-24 rounded-full border-4 border-white/5 flex items-center justify-center relative">
                                                    <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
                                                    <span className="text-xl font-bold text-white font-mono">
                                                        {selectedPhaseData?.status === 'completed' ? '100' : selectedPhaseData?.status === 'in-progress' ? 'ACTIVE' : '0'}%
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Milestones List - Cards */}
                                        <div className="grid grid-cols-1 gap-4">
                                            {selectedPhaseData?.milestones?.map((milestone, idx) => (
                                                <div key={idx} className="group flex items-center gap-4 p-5 rounded-xl bg-black/40 border border-white/5 hover:border-indigo-500/30 transition-all hover:bg-white/[0.02]">
                                                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${milestone.completed
                                                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                                                        : 'border-zinc-800 bg-zinc-900 text-zinc-700'
                                                        }`}>
                                                        {milestone.completed ? <CheckCircle className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-center mb-1">
                                                            <span className={`font-medium ${milestone.completed ? 'text-zinc-200' : 'text-zinc-500'}`}>{milestone.name}</span>
                                                            <span className="text-xs text-zinc-600 font-mono bg-white/5 px-2 py-0.5 rounded text-[10px] uppercase">
                                                                {milestone.date ? formatDate(milestone.date) : 'Pending'}
                                                            </span>
                                                        </div>
                                                        {milestone.progress && !milestone.completed && (
                                                            <div className="mt-2 h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                                                                <div className="h-full bg-indigo-500 relative" style={{ width: `${milestone.progress}%` }}>
                                                                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                            {!selectedPhaseData?.milestones && (
                                                <div className="text-zinc-500 italic text-center py-20 border border-dashed border-white/5 rounded-2xl bg-white/[0.01]">
                                                    <div className="mb-2">Scanning...</div>
                                                    No milestones defined for this sector.
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                );
            case 'files':
                return (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="aspect-square bg-zinc-900/50 border border-white/5 rounded-2xl flex flex-col items-center justify-center hover:bg-white/5 transition-colors cursor-pointer group relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <FileText className="w-10 h-10 text-zinc-600 group-hover:text-indigo-400 mb-4 transition-colors group-hover:scale-110 duration-300" />
                                <span className="text-zinc-400 text-sm font-mono group-hover:text-white relative z-10">Design_v{i}.fig</span>
                            </div>
                        ))}
                        <div className="aspect-square border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center hover:bg-white/5 transition-colors cursor-pointer text-zinc-600 hover:text-white group">
                            <Download className="w-8 h-8 mb-2 group-hover:animate-bounce" />
                            <span className="text-xs uppercase tracking-widest">Upload</span>
                        </div>
                    </div>
                );
            case 'financials':
                return renderFinancials();
            case 'overview':
                return (
                    <div className="flex flex-col items-center justify-center h-64 text-zinc-500">
                        <Shield className="w-16 h-16 mb-4 opacity-20 animate-pulse" />
                        <p className="font-mono text-xs uppercase tracking-widest text-red-500/50">Restricted Access // Demo Only</p>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#050505] text-white font-sans selection:bg-indigo-500/30">
            {/* Navigation Bar - Floating Pill Design */}
            <div className="flex justify-center mb-8">
                <div className="flex items-center gap-1 p-1 bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl">
                    <button onClick={onClose} className="md:hidden p-2 text-zinc-400 hover:text-white rounded-full hover:bg-white/10 mr-1">
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    {['timeline', 'financials', 'files', 'overview'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all relative ${activeTab === tab ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                                }`}
                        >
                            <span className="relative z-10">{tab}</span>
                            {activeTab === tab && (
                                <motion.div
                                    layoutId="activeTabPill"
                                    className="absolute inset-0 bg-indigo-600 rounded-full shadow-[0_0_15px_rgba(79,70,229,0.4)]"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 min-h-0 relative z-10">
                {renderContent()}
            </div>
        </div>
    );
};

export default ProjectJourney;
