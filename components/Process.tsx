import React, { useRef } from 'react';
import { PROCESS_STEPS } from '../constants';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useAuth } from './AuthContext';

const Process: React.FC = () => {
    const { user, signInWithGoogle } = useAuth();
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section id="process" ref={containerRef} className="py-32 bg-black relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(76,29,149,0.1),transparent_50%)] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-24 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-xs font-mono mb-6 uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                            Execution Protocol
                        </h2>
                        <h3 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
                            Precision <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-indigo-500">
                                Engineering
                            </span>
                        </h3>
                        <p className="text-zinc-400 text-lg leading-relaxed">
                            A systematic approach to building scalable, high-performance software.
                        </p>
                    </motion.div>
                </div>

                {/* Timeline Container */}
                <div className="relative">

                    {/* Central Spinal Line (Desktop) & Left Line (Mobile) */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-zinc-800 md:-translate-x-1/2"></div>

                    {/* Glowing Progress Line */}
                    <motion.div
                        style={{ scaleY, originY: 0 }}
                        className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-emerald-500 md:-translate-x-1/2 shadow-[0_0_20px_rgba(99,102,241,0.5)]"
                    />

                    <div className="space-y-12 md:space-y-32">
                        {PROCESS_STEPS.map((step, index) => {
                            const isEven = index % 2 === 0;

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.7, delay: index * 0.1 }}
                                    className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''
                                        }`}
                                >
                                    {/* Content Card Side */}
                                    <div className="flex-1 w-full pl-16 md:pl-0 md:w-auto md:px-12">
                                        <motion.div
                                            whileHover={{ scale: 1.02, backgroundColor: "rgba(24, 24, 27, 0.8)" }}
                                            className={`group relative p-8 rounded-3xl bg-zinc-900/40 border border-white/10 backdrop-blur-xl transition-all duration-500 hover:shadow-[0_0_50px_-12px_rgba(99,102,241,0.25)] hover:border-indigo-500/30 cursor-crosshair ${isEven ? 'text-left' : 'text-left md:text-right'}`}
                                        >
                                            {/* Holographic scanner effect on hover */}
                                            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                                                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-hover:via-indigo-500/5 transition-all duration-500" />
                                            </div>

                                            {/* Step Number Background */}
                                            <div className={`absolute -top-6 text-8xl font-black text-white/[0.02] group-hover:text-white/[0.05] transition-colors select-none font-heading ${isEven ? 'right-8' : 'right-8 md:right-auto md:left-8'}`}>
                                                {step.number}
                                            </div>

                                            <div className={`relative z-10 flex flex-col gap-4 ${isEven ? 'items-start' : 'items-start md:items-end'}`}>
                                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zinc-800 to-black border border-white/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all duration-500">
                                                    <step.icon className="w-6 h-6" />
                                                </div>

                                                <div>
                                                    <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-200 transition-colors">
                                                        {step.title}
                                                    </h4>
                                                    <p className="text-zinc-400 leading-relaxed max-w-md">
                                                        {step.description}
                                                    </p>

                                                    {/* Interactive Reveal Hint */}
                                                    <div className={`mt-6 flex items-center gap-2 text-xs font-mono text-indigo-400 uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity ${isEven ? '' : 'md:flex-row-reverse'}`}>
                                                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                                                        <span>View Artifact</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Center Node (The "Synapse") */}
                                    <div className="absolute left-[20px] md:left-1/2 top-8 md:top-1/2 -ml-[5px] md:-ml-[6px] md:-mt-[6px] z-20">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true }}
                                            className="w-[10px] h-[10px] md:w-[12px] md:h-[12px] rounded-full bg-black border-2 border-indigo-500 relative group"
                                        >
                                            <span className="absolute inset-0 rounded-full bg-indigo-500 animate-ping opacity-75"></span>
                                        </motion.div>
                                    </div>

                                    {/* Empty Space for alignment */}
                                    <div className="hidden md:block flex-1"></div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Final Call to Action */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-32 text-center"
                >
                    <button
                        onClick={() => {
                            if (user) {
                                window.location.href = '/dashboard';
                            } else {
                                signInWithGoogle();
                            }
                        }}
                        className="group relative inline-flex items-center gap-2 px-8 py-4 bg-zinc-900 border border-white/10 rounded-full overflow-hidden hover:border-indigo-500/50 transition-all duration-300"
                    >
                        <div className="absolute inset-0 bg-indigo-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        <span className="relative z-10 font-bold text-white">Start Your Journey</span>
                        <ArrowRight className="relative z-10 w-5 h-5 text-indigo-400 group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Process;
