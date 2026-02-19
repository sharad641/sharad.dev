import React from 'react';
import { SERVICES } from '../constants';
import { ArrowUpRight } from 'lucide-react';
import TiltCard from './TiltCard';
import SpotlightCard from './SpotlightCard';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
    return (
        <section id="services" className="py-32 bg-black relative overflow-hidden">
            {/* Background blobs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-white/5 rounded-full blur-[120px] pointer-events-none"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-zinc-500 font-bold tracking-wider uppercase text-sm mb-4"
                    >
                        Engagement Models
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-heading text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
                    >
                        Flexible Engineering for <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">Every Stage</span>
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 max-w-2xl mx-auto text-xl leading-relaxed font-light"
                    >
                        Whether you need a rapid MVP, a scalable system overhaul, or fractional leadership, I deliver commercial value, not just code.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
                    {SERVICES.map((service, index) => {
                        const Icon = service.icon;
                        const isLarge = index === 0 || index === 3;

                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`group relative ${isLarge ? 'md:col-span-2' : 'md:col-span-1'}`}
                            >
                                <TiltCard>
                                    <SpotlightCard className="h-full bg-black/40 border-white/10 hover:border-white/20 transition-colors">
                                        <div className="p-8 h-full flex flex-col relative z-10">
                                            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
                                                <ArrowUpRight className="h-6 w-6 text-white" />
                                            </div>

                                            <div className="flex justify-between items-start mb-6">
                                                <div className="inline-flex p-3 rounded-2xl bg-white/5 text-white group-hover:text-black group-hover:bg-white transition-all duration-300">
                                                    <Icon className="h-8 w-8" />
                                                </div>
                                                {service.bestFor && (
                                                    <span className="text-xs font-mono px-2 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 backdrop-blur-md">
                                                        {service.bestFor}
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                                            <p className="text-slate-400 mb-6 leading-relaxed max-w-sm">{service.description}</p>

                                            <div className="flex flex-wrap gap-2 mb-8">
                                                {service.features.map((feature, fIndex) => (
                                                    <span key={fIndex} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/5">
                                                        {feature}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="mt-auto pt-6 border-t border-white/5 flex justify-between items-center text-sm">
                                                <div>
                                                    <span className="block text-xs uppercase tracking-wider text-zinc-600 mb-1 font-bold">Timeline</span>
                                                    <span className="text-zinc-300 font-mono">{service.timeline}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </TiltCard>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;
