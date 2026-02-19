import React from 'react';
import { WHY_CHOOSE_ME_ITEMS } from '../constants';
import SpotlightCard from './SpotlightCard';
import { motion } from 'framer-motion';

const WhyChooseMe: React.FC = () => {
    return (
        <section id="about" className="py-32 bg-black relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-zinc-900/40 via-black to-black pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">

                    {/* Left Column: Heading */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-1 lg:sticky lg:top-32"
                    >
                        <h2 className="text-zinc-500 font-bold tracking-wider uppercase text-sm mb-6">About The Architect</h2>
                        <h3 className="font-heading text-5xl md:text-6xl font-bold text-white mb-8 leading-[0.9] tracking-tighter">
                            Why <br />Visionaries <br /> Choose <br /><span className="text-zinc-600">Sharad.dev</span>
                        </h3>
                        <div className="h-1 w-24 bg-gradient-to-r from-white to-zinc-800 rounded-full mb-8"></div>
                        <p className="text-zinc-400 text-lg leading-relaxed font-light border-l border-zinc-800 pl-6">
                            Standard developers write code. I engineer outcomes. My approach is rooted in business logic, speed, and uncompromised quality.
                        </p>
                    </motion.div>

                    {/* Right Column: Cards */}
                    <div className="lg:col-span-2 grid grid-cols-1 gap-6">
                        {WHY_CHOOSE_ME_ITEMS.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <SpotlightCard className="bg-zinc-900/30 border-white/10 p-8 md:p-10 rounded-3xl hover:border-white/20 transition-all duration-500 group">
                                        <div className="flex flex-col md:flex-row gap-6 md:items-start">
                                            <div className="flex-shrink-0">
                                                <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                                                    <Icon className="h-7 w-7 text-zinc-400 group-hover:text-black transition-colors duration-500" />
                                                </div>
                                            </div>
                                            <div>
                                                <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">{item.title}</h4>
                                                <p className="text-zinc-400 leading-relaxed text-base">{item.description}</p>
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseMe;
