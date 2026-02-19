import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, MessageSquare, ShieldCheck, Users, Briefcase } from 'lucide-react';
import TiltCard from './TiltCard';

const ADVANTAGES = [
    {
        icon: Zap,
        title: "Velocity",
        desc: "No bureaucratic layers. Ideas go from concept to code in hours, not weeks.",
        color: "text-amber-400",
        bg: "bg-amber-400/10",
        border: "border-amber-400/20"
    },
    {
        icon: MessageSquare,
        title: "Direct Access",
        desc: "You speak to the architect, not an account manager. Zero translation loss.",
        color: "text-indigo-400",
        bg: "bg-indigo-400/10",
        border: "border-indigo-400/20"
    },
    {
        icon: ShieldCheck,
        title: "Elite Quality",
        desc: "Enterprise-grade security and scalability baked in from day one.",
        color: "text-emerald-400",
        bg: "bg-emerald-400/10",
        border: "border-emerald-400/20"
    }
];

const Advantage: React.FC = () => {
    return (
        <section className="py-32 bg-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">

                    {/* Left: Pitch */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-zinc-500 font-bold tracking-wider uppercase text-sm mb-4">The Strategic Edge</h2>
                        <h3 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Agency Quality. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Startup Speed.</span>
                        </h3>
                        <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                            Most agencies burden you with overhead, junior developers, and slow communication loops. I operate as a high-precision surgical team of one (scaled with AI), delivering senior-level results at a fraction of the time.
                        </p>

                        <div className="space-y-6">
                            {ADVANTAGES.map((adv, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (i * 0.1) }}
                                    className="flex items-start gap-4"
                                >
                                    <div className={`p-3 rounded-xl ${adv.bg} ${adv.border} border shrink-0`}>
                                        <adv.icon className={`w-6 h-6 ${adv.color}`} />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-lg mb-1">{adv.title}</h4>
                                        <p className="text-zinc-500 leading-relaxed">{adv.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Comparison Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <TiltCard>
                            <div className="relative bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 overflow-hidden group">
                                {/* Decor */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none"></div>

                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Briefcase className="w-5 h-5 text-zinc-400" /> Model Comparison
                                </h3>

                                <div className="space-y-4">
                                    {/* Desktop Header Row (Hidden on Mobile) */}
                                    <div className="hidden md:grid grid-cols-3 gap-4 pb-4 border-b border-white/5 text-xs uppercase tracking-widest text-zinc-500 font-mono">
                                        <div className="font-bold">Metric</div>
                                        <div className="text-center">Agency</div>
                                        <div className="text-center text-indigo-400 font-bold">Sharad</div>
                                    </div>

                                    {/* Rows */}
                                    {[
                                        { metric: "Time to Market", agency: "3-6 Months", me: "4-8 Weeks" },
                                        { metric: "Communication", agency: "Via Manager", me: "Direct" },
                                        { metric: "Code Quality", agency: "Variable", me: "Senior-Level" },
                                        { metric: "Cost Efficiency", agency: "Low (Overhead)", me: "High (Value)" },
                                        { metric: "Post-Launch", agency: "Expensive Retainer", me: "Flexible Support" }
                                    ].map((row, i) => (
                                        <React.Fragment key={i}>
                                            {/* Desktop View */}
                                            <div className="hidden md:grid grid-cols-3 gap-4 items-center py-2 text-sm border-b border-white/5 last:border-0">
                                                <div className="text-zinc-400 font-medium">{row.metric}</div>
                                                <div className="text-center text-zinc-500">{row.agency}</div>
                                                <div className="text-center font-bold text-white bg-white/5 rounded-lg py-1 border border-white/5 shadow-inner">
                                                    {row.me}
                                                </div>
                                            </div>

                                            {/* Mobile View (Card Style) */}
                                            <div className="md:hidden py-4 border-b border-white/5 last:border-0 flex flex-col gap-2">
                                                <div className="text-sm font-bold text-zinc-300 mb-1">{row.metric}</div>
                                                <div className="grid grid-cols-2 gap-3 text-xs">
                                                    <div className="bg-white/[0.02] p-2 rounded-lg text-center">
                                                        <span className="block text-zinc-600 mb-1 uppercase tracking-wider text-[10px]">Agency</span>
                                                        <span className="text-zinc-500">{row.agency}</span>
                                                    </div>
                                                    <div className="bg-indigo-500/10 border border-indigo-500/20 p-2 rounded-lg text-center">
                                                        <span className="block text-indigo-400/60 mb-1 uppercase tracking-wider text-[10px]">Sharad</span>
                                                        <span className="text-white font-bold">{row.me}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </React.Fragment>
                                    ))}
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/5 text-center">
                                    <p className="text-zinc-400 text-sm mb-4">Ready to upgrade your development experience?</p>
                                    <button
                                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                        className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors shadow-lg shadow-white/5"
                                    >
                                        Schedule Discovery Call
                                    </button>
                                </div>
                            </div>
                        </TiltCard>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Advantage;
