import React, { useState, useEffect, useRef } from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, ArrowUpRight, Github, Globe, Layers, Cpu, Code2, Database, Zap, Target, BrainCircuit, BarChart3 } from 'lucide-react';
import TiltCard from './TiltCard';
import SpotlightCard from './SpotlightCard';
import { motion, useInView, useSpring, useMotionValue, useTransform } from 'framer-motion';

const CountUp = ({ value, className }: { value: string, className?: string }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { duration: 3000 });

    // Extract number from string (e.g. "40%" -> 40, "100+" -> 100)
    const numericValue = parseInt(value.replace(/[^0-9]/g, '') || '0');
    const suffix = value.replace(/[0-9]/g, '');

    useEffect(() => {
        if (isInView) {
            motionValue.set(numericValue);
        }
    }, [isInView, numericValue, motionValue]);

    const displayValue = useTransform(springValue, (latest) => Math.round(latest) + suffix);

    return <motion.span ref={ref} className={className}>{displayValue}</motion.span>;
};

const Portfolio: React.FC = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section id="portfolio" className="py-32 bg-black relative overflow-hidden">
            {/* Background Grid - Subtle */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                            <h2 className="text-indigo-400 font-mono text-xs tracking-widest uppercase">Deployment Log</h2>
                        </div>
                        <h3 className="font-heading text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight">
                            Proven Results & <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-600 drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                                Case Studies
                            </span>
                        </h3>
                    </motion.div>
                    <motion.a
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        href="https://github.com/sharad641"
                        target="_blank"
                        className="group inline-flex items-center font-semibold text-zinc-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-8 py-4 rounded-full border border-white/10 backdrop-blur-sm"
                    >
                        <Github className="mr-2 h-5 w-5" />
                        View Github Library
                    </motion.a>
                </div>

                <div className="space-y-40">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className={`relative group flex flex-col lg:flex-row gap-16 lg:gap-24 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            {/* Connector Line (Decorative) - Now visible on mobile layout as a left trace */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[120%] bg-gradient-to-b from-transparent via-white/10 to-transparent -z-10 hidden lg:block"></div>
                            {/* Mobile Trace Line */}
                            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent lg:hidden"></div>

                            {/* Content Side */}
                            <div className="w-full lg:w-[55%] flex flex-col justify-center order-2 lg:order-1 relative pl-0 lg:pl-0">
                                <div className="mb-0 lg:mb-8">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-mono tracking-widest uppercase mb-6">
                                        <Zap className="w-3 h-3" />
                                        {project.category}
                                    </div>

                                    <div className="flex flex-col gap-1 mb-6">
                                        <h3 className="text-4xl sm:text-5xl font-heading font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-zinc-200 group-hover:to-zinc-500 transition-all duration-500">
                                            {project.title}
                                        </h3>
                                        <a href={`/projects/${project.id}`} className="text-sm text-indigo-400 font-mono hover:text-indigo-300 w-fit flex items-center gap-1 group/link">
                                            Read Case Study <ArrowUpRight className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                                        </a>
                                    </div>

                                    <p className="text-slate-400 text-lg leading-relaxed mb-8 font-light text-justify">
                                        {project.description}
                                    </p>

                                    {/* Tech Stack Chips */}
                                    <div className="flex flex-wrap gap-2 mb-10">
                                        {project.techStack.map((tech, tIndex) => (
                                            <span key={tIndex} className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[10px] uppercase tracking-wider text-zinc-400 font-mono hover:text-white hover:border-white/30 transition-colors cursor-default">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* HUD Stats Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-3 border border-white/10 rounded-xl overflow-hidden bg-white/[0.02] backdrop-blur-sm mb-10">
                                        {project.stats.map((stat, i) => (
                                            <div key={i} className="p-4 border-b sm:border-b-0 sm:border-r border-white/10 last:border-0 hover:bg-white/5 transition-colors group/stat flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-center gap-2">
                                                <div className="text-xl sm:text-2xl font-bold text-white font-mono group-hover/stat:text-indigo-400 transition-colors">
                                                    <CountUp value={stat.value} />
                                                </div>
                                                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">{stat.label}</div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Case Study Details - Conditional Rendering */}
                                    {(project.problem || project.solution || project.outcomes) && (
                                        <div className="mb-10 space-y-6 bg-white/[0.02] border border-white/5 p-6 rounded-xl backdrop-blur-sm">
                                            {project.problem && (
                                                <div>
                                                    <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                                        <Target className="w-3 h-3" /> Challenge
                                                    </h4>
                                                    <p className="text-zinc-400 text-sm leading-relaxed">{project.problem}</p>
                                                </div>
                                            )}
                                            {project.solution && (
                                                <div>
                                                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                                        <BrainCircuit className="w-3 h-3" /> Technical Strategy
                                                    </h4>
                                                    <p className="text-zinc-400 text-sm leading-relaxed">{project.solution}</p>
                                                </div>
                                            )}
                                            {project.outcomes && (
                                                <div>
                                                    <h4 className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                                        <BarChart3 className="w-3 h-3" /> Business Impact
                                                    </h4>
                                                    <ul className="space-y-2">
                                                        {project.outcomes.map((outcome, oIndex) => (
                                                            <li key={oIndex} className="flex items-start gap-2 text-zinc-300 text-sm">
                                                                <span className="w-1 h-1 rounded-full bg-purple-500 mt-2 shrink-0"></span>
                                                                {outcome}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Buttons */}
                                    <div className="flex gap-4">
                                        {project.link && project.link !== '#' && (
                                            <a
                                                href={project.link}
                                                className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-zinc-200 transition-colors inline-flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                                            >
                                                <Globe className="w-4 h-4" /> Live Demo
                                            </a>
                                        )}
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                className="px-8 py-3 bg-white/5 text-white border border-white/10 rounded-full font-medium hover:bg-white/10 transition-colors inline-flex items-center gap-2"
                                            >
                                                <Code2 className="w-4 h-4" /> Code
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Visual Side - Glass Panel Case Study */}
                            <div className="w-full lg:w-[35%] relative order-1 lg:order-2">
                                <TiltCard className="perspective-1000">
                                    <SpotlightCard className="h-auto rounded-2xl border-white/10 bg-black/40 flex flex-col overflow-hidden group/card shadow-2xl">

                                        {/* Browser Header */}
                                        <div className="h-10 bg-zinc-900/80 backdrop-blur-md border-b border-white/5 flex items-center px-4 justify-between shrink-0">
                                            <div className="flex gap-2">
                                                <div className="w-3 h-3 rounded-full bg-red-500/20 group-hover/card:bg-red-500 transition-colors duration-300"></div>
                                                <div className="w-3 h-3 rounded-full bg-yellow-500/20 group-hover/card:bg-yellow-500 transition-colors duration-300 delay-75"></div>
                                                <div className="w-3 h-3 rounded-full bg-green-500/20 group-hover/card:bg-green-500 transition-colors duration-300 delay-150"></div>
                                            </div>
                                            <div className="text-[10px] text-zinc-600 font-mono">localhost:3000</div>
                                        </div>

                                        {/* Project Image */}
                                        <div className="relative aspect-video lg:aspect-[4/5] overflow-hidden border-b border-white/5 group-hover/card:border-white/10 transition-colors">
                                            <div className="absolute inset-0 bg-indigo-500/10 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
                                            />
                                        </div>

                                        {/* Desktop Only Data Panel (Removed in this smaller layout to make it cleaner, users can read details on left or click through) */}
                                        {/* Logic: If we make the image column smaller (35%), the text panel inside it might be too cramped. 
                                            Let's show a minimal 'View Detail' overlay instead or just keep the image clean. 
                                            The user asked to make it "right side some what samll". 
                                            I will REMOVE the inner text panel from the visual side completely for a cleaner look, 
                                            since the text is already on the left side. */}

                                    </SpotlightCard>
                                </TiltCard>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
