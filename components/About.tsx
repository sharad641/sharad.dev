
import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_CONTENT } from '../constants';
import { Quote, Code2, Heart, Users } from 'lucide-react';

const About: React.FC = () => {
    return (
        <section id="about" className="py-32 bg-black relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Left Column: Image/Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative group"
                    >
                        <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 aspect-[4/5]">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10"></div>

                            {/* Scanning Grid Overlay */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_4px,6px_100%] pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

                            {/* Placeholder for Profile Image */}
                            <img
                                src="https://images.unsplash.com/photo-1556155092-490a1ba16284?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                                alt="Sharad Patil"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                            />

                            <div className="absolute bottom-8 left-8 right-8 z-20">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-mono mb-4 shadow-lg">
                                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                                    <span>Founder & Lead Developer</span>
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">Sharad Patil</h3>
                                <p className="text-zinc-400 text-sm font-mono border-l-2 border-indigo-500 pl-3">Empowering Education via Tech</p>
                            </div>
                        </div>

                        {/* Decorative Elements (HUD) */}
                        <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-indigo-500/30 rounded-tl-3xl opacity-50 group-hover:opacity-100 transition-all duration-500 group-hover:-top-6 group-hover:-left-6" />
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-indigo-500/30 rounded-br-3xl opacity-50 group-hover:opacity-100 transition-all duration-500 group-hover:-bottom-6 group-hover:-right-6" />

                        {/* Floating Tech Chips */}
                        <div className="absolute top-10 -right-10 px-4 py-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-xl text-xs font-mono text-zinc-400 hidden lg:block hover:border-indigo-500/50 transition-colors">
                            <span className="text-indigo-400">git</span> commit -m "init"
                        </div>
                    </motion.div>

                    {/* Right Column: Content */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <h2 className="text-zinc-500 font-bold tracking-wider uppercase text-sm mb-2">The Mission</h2>
                            <h3 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
                                {ABOUT_CONTENT.title} <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                                    {ABOUT_CONTENT.highlight}
                                </span>
                            </h3>
                        </motion.div>

                        <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
                            {ABOUT_CONTENT.bio.map((paragraph, index) => (
                                <motion.p
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                                >
                                    {paragraph}
                                </motion.p>
                            ))}
                        </div>

                        {/* Stats / Impact Grid */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10"
                        >
                            {ABOUT_CONTENT.stats.map((stat, index) => (
                                <div key={index}>
                                    <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-wide">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>

                        {/* Quote Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 1 }}
                            className="relative mt-8 p-6 bg-white/5 rounded-2xl border border-white/5"
                        >
                            <Quote className="absolute top-6 left-6 w-8 h-8 text-white/10" />
                            <p className="relative z-10 text-zinc-300 italic pl-8 border-l-2 border-indigo-500">
                                "Technology's true purpose isn't just to build systems, but to remove barriers. Every line of code I write is aimed at creating practical solutions that make education accessible to all."
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
